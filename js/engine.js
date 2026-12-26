// Rules, turns, events and the killer's behaviour. No drawing in here, so it can be tested on its own.
const Engine = {
  create(opt) {
    setTheme(MAPS[opt.map].theme); const M = buildMap(opt.map), C = makeCase(opt, M), L = levelOf(opt.diff, opt.v), rng = makeRng(opt.seed ^ 0x5bd1e995);
    const tw = k => C.twists.includes(k);
    const S = {
      ver: 1, opt, C, turn: 0, max: (C.v >= 2 ? L.turns2 : L.turns) - (tw('short') ? 5 : 0), steps: 0, acts: 0, pos: M.start.slice(), face: 'u',
      npcs: {}, ev: [], asked: {}, freeAsk: {}, freeSearch: {}, searched: {}, bodies: [{ id: C.victim, x: M.body[0], y: M.body[1], room: 'hub', found: 1, exam: 0, first: 1 }],
      marks: {}, cleared: {}, tools: {}, coffee: 0, blackout: 0, nextDark: 4 + rng.int(4), phone: null, nextPhone: 5 + rng.int(4), locked: {}, pass: {},
      acc: L.acc, wrong: [], feed: [], over: null, seenAt: {}, kills: 0, nextKill: L.grace + rng.int(4) - (tw('serial') ? 3 : 0), moved: 0, burned: 0, attacked: 0, note: 0, prints: [], rs: 0
    };
    if (C.sealed) S.locked[C.sealed] = 999;
    if (perkOf(opt.me) === 'trap') for (const p of C.passages) for (const r of p) S.pass[r] = 1;
    const G = { S, M, C, L, rng, v2: C.v >= 2, v3: C.v >= 3, v4: C.v >= 4, flow: !!opt.flow, routes: {}, vis: null };
    if (G.v3) Engine.setup3(G);
    const taken = new Set([M.at(...S.pos), M.at(...M.body)]);
    for (const id of [...C.suspects, ...C.witnesses]) {
      const room = rng.chance(0.3) ? 'hub' : rng.pick(M.roomIds.filter(r => r !== C.sealed));
      const spot = Engine.freeTile(G, room, taken); taken.add(M.at(...spot));
      S.npcs[id] = { x: spot[0], y: spot[1], alive: 1, wait: rng.int(4), goal: null, face: rng.pick(['d', 'l', 'r']) };
    }
    if (G.v2) Object.assign(S, { nextPlot: 2 + rng.int(3), plot: null, plotWait: 0, cuts: 0, fresh: null, tips: {}, signs: {} });
    Engine.refill(G); Engine.look(G);
    return G;
  },
  save(G) { G.S.rs = G.rng.state(); return JSON.stringify(G.S); },
  load(str) {
    const S = typeof str === 'string' ? JSON.parse(str) : str; if (!S || S.ver !== 1) throw new Error('old save');
    setTheme(MAPS[S.opt.map].theme); const M = buildMap(S.opt.map), rng = makeRng(1); rng.set(S.rs);
    const G = { S, M, C: S.C, L: levelOf(S.opt.diff, S.opt.v), rng, v2: S.C.v >= 2, v3: S.C.v >= 3, v4: S.C.v >= 4, flow: !!S.opt.flow, routes: {}, vis: null }; Engine.look(G); return G;
  },
  tw: (G, k) => G.C.twists.includes(k),
  refill(G) { const S = G.S; if (G.flow) { S.steps = S.acts = 99; return; } const far = perkOf(S.opt.me) === 'stride'; S.steps = G.v4 ? far ? TUNE.stride : TUNE.steps : far ? 20 : 15; S.acts = 3 + (S.coffee > 0 ? 1 : 0); S.freeAskUsed = 0; },
  // An action costs one of the turn's actions, or a little time when time moves with the player.
  pay(G, n) { if (G.flow) G.S.due += n * (G.S.coffee > 0 ? 12 : G.v4 ? TUNE.act : 24); else G.S.acts -= n; },
  roomAt(G, x, y) { const M = G.M, r = M.region[M.at(x, y)]; if (r !== 'door') return r; const d = M.doors.find(d => d.x === x && d.y === y); return d.rooms[0] || d.sides[0]; },
  here: G => Engine.roomAt(G, G.S.pos[0], G.S.pos[1]),
  roomName: (G, r) => r === 'out' ? (G.M.D.outName || 'Outside') : r === 'corr' ? 'Corridor' : G.M.rooms[r].name,
  npcAt(G, x, y, not) { for (const id in G.S.npcs) { const n = G.S.npcs[id]; if (id !== not && n.alive && n.x === x && n.y === y) return id; } return null; },
  bodyAt: (G, x, y) => G.S.bodies.find(b => b.x === x && b.y === y),
  isLocked(G, x, y) { const M = G.M; if (M.t[M.at(x, y)] !== T_DOOR) return false; const d = M.doors.find(d => d.x === x && d.y === y); return d.sides.some(s => G.S.locked[s] > G.S.turn); },
  freeTile(G, room, taken) {
    const M = G.M, L = G.rng.shuffle(M.free[room]);
    for (const [x, y] of L) if (!taken.has(M.at(x, y)) && !(x === M.body[0] && y === M.body[1])) return [x, y];
    return L[0];
  },
  // Breadth-first path. Returns the tiles to walk, or null.
  path(G, from, goal, o = {}) {
    const M = G.M, { W } = M, s = M.at(...from), isGoal = typeof goal === 'function' ? goal : (x, y) => x === goal[0] && y === goal[1];
    if (isGoal(from[0], from[1])) return [];
    const prev = new Int32Array(M.W * M.H).fill(-1), q = [s]; prev[s] = s;
    for (let h = 0; h < q.length; h++) {
      const i = q[h], x = i % W, y = (i / W) | 0;
      for (const [a, b] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
        const nx = x + a, ny = y + b, j = ny * W + nx;
        if (!M.ok(nx, ny) || prev[j] >= 0 || !M.walk(j)) continue;
        if (Engine.isLocked(G, nx, ny) && !(o.key && G.S.tools.key)) continue;
        if (Engine.bodyAt(G, nx, ny)) continue;
        if (o.player && Engine.npcAt(G, nx, ny) && Engine.canSee(G, nx, ny)) continue;
        prev[j] = i;
        if (isGoal(nx, ny)) { const out = []; let k = j; while (k !== s) { out.unshift([k % W, (k / W) | 0]); k = prev[k]; } return out; }
        q.push(j);
      }
    }
    return null;
  },
  // Line of sight from the player's tile.
  look(G) {
    const { M, S } = G, { W, H } = M, vis = new Uint8Array(W * H), [px, py] = S.pos, pi = M.at(px, py);
    const dark = S.blackout > 0; let R = M.out[pi] ? M.D.outR : 13; const dim = Engine.tw(G, 'gloom'); if (dim) R = Math.min(R, S.tools.lantern ? 9 : 6); if (dark) R = S.tools.lantern ? 6 : 2;
    const opaque = (x, y) => { const i = M.at(x, y); if (M.t[i] === T_FLOOR) return false; if (M.t[i] === T_DOOR) return Math.abs(x - px) + Math.abs(y - py) > 1; return true; };
    vis[pi] = 1;
    for (let y = Math.max(0, py - R); y <= Math.min(H - 1, py + R); y++) for (let x = Math.max(0, px - R); x <= Math.min(W - 1, px + R); x++) {
      const dx = x - px, dy = y - py; if (dx * dx + dy * dy > R * R + 1 || M.t[M.at(x, y)] === T_WALL || M.t[M.at(x, y)] === T_VOID) continue;
      const n = Math.max(Math.abs(dx), Math.abs(dy)); let clear = true;
      for (let k = 1; k < n && clear; k++) if (opaque(Math.round(px + dx * k / n), Math.round(py + dy * k / n))) clear = false;
      if (clear) vis[M.at(x, y)] = 1;
    }
    // a lit room is seen whole
    if (!dark && !dim) { const r = M.region[pi]; if (r && r !== 'out' && r !== 'corr' && r !== 'door' && !M.rooms[r].open) for (let i = 0; i < W * H; i++) if (M.region[i] === r) vis[i] = 1; }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!vis[M.at(x, y)] && (M.t[M.at(x, y)] === T_WALL || M.t[M.at(x, y)] === T_DOOR))
      for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) if (M.ok(x + a, y + b) && vis[M.at(x + a, y + b)] === 1 && M.t[M.at(x + a, y + b)] !== T_WALL) vis[M.at(x, y)] = 2;
    G.vis = vis;
    for (const id in S.npcs) { const n = S.npcs[id]; if (n.alive && Engine.canSee(G, n.x, n.y)) S.seenAt[id] = { room: Engine.roomAt(G, n.x, n.y), turn: S.turn }; }
    if (S.cams && S.cams.length) for (const id in S.npcs) { const n = S.npcs[id], r = Engine.roomAt(G, n.x, n.y); if (n.alive && S.cams.includes(r)) { if (S.seenAt[id] && S.seenAt[id].room !== r) n.was = S.seenAt[id]; S.seenAt[id] = { room: r, turn: S.turn }; } }
    for (const b of S.bodies) if (!b.found && Engine.canSee(G, b.x, b.y)) b.found = 1;
    return S.bodies.filter(b => b.found && !b.first && !b.logged);   // seen, but not yet announced
  },
  canSee: (G, x, y) => G.vis && G.vis[G.M.at(x, y)] === 1,
  visible: G => Object.keys(G.S.npcs).filter(id => { const n = G.S.npcs[id]; return n.alive && Engine.canSee(G, n.x, n.y); }),
  clock(t) { const m = t * 10; return THEME.tx.clock(Math.floor(m / 60), String(m % 60).padStart(2, '0')); },
  add(G, e) { e.id = G.S.ev.length + 1; e.turn = G.S.turn; if (!e.room) e.room = Engine.here(G); G.S.ev.push(e); return e; },
  mark(G, key, v) { if (G.L.auto && !G.S.marks[key]) G.S.marks[key] = v; },
  exclude(G, key, why) { G.S.cleared[key] = why; Engine.mark(G, key, 'no'); },

  // ---- player moves ----
  step(G, x, y) {
    const S = G.S, d = [x - S.pos[0], y - S.pos[1]]; if (S.steps <= 0) return null;
    if (Engine.isLocked(G, x, y)) { if (!S.tools.key) return null; const dr = G.M.doors.find(d => d.x === x && d.y === y); for (const s of dr.sides) delete S.locked[s]; }
    S.face = d[0] > 0 ? 'r' : d[0] < 0 ? 'l' : d[1] > 0 ? 'd' : 'u'; const at = S.pos; S.pos = [x, y]; if (G.flow) { S.due += perkOf(S.opt.me) === 'stride' ? G.v4 ? TUNE.flowStride : 4 : G.v4 ? TUNE.flowStep : 6; Engine.swap(G, at); } else S.steps--;
    if (G.M.D.prints && G.M.out[G.M.at(x, y)]) S.prints.push([x, y, S.turn, 'me', S.face]);
    return Engine.look(G);
  },
  searchCost(G, spot) { return perkOf(G.S.opt.me) === 'hands' && !G.S.freeSearch[spot.room] ? 0 : 1; },
  spotOf: (G, id) => G.M.spots[id.split(':')[0]].find(s => s.id === id),
  search(G, id) {
    const { S, C } = G, spot = Engine.spotOf(G, id), it = C.spots[id], where = Engine.roomName(G, spot.room);
    Engine.pay(G, Engine.searchCost(G, spot)); S.freeSearch[spot.room] = 1; S.searched[id] = 1;
    let e = null; const V = PEOPLE[C.victim].short;
    if (it) switch (it.k) {
      case 'scene': e = { type: 'scene', icon: 'blood', solid: 1, title: 'Signs of a struggle', text: `${THEME.tx.scene} ${V} died here, in the ${where}.` }; Engine.mark(G, 'r:' + spot.room, 'yes'); break;
      case 'scuff': case 'token': { // one sign is only a hint, both in one room is proof
        const S2 = S.signs[spot.room] || (S.signs[spot.room] = {}), was = S2.scuff || S2.token; S2[it.k] = 1; const both = S2.scuff && S2.token;
        e = { type: 'sign', sign: it.k, icon: it.k === 'scuff' ? 'blood' : 'button', solid: 1, title: both ? 'Two signs, one room' : it.k === 'scuff' ? 'Signs of a scuffle' : 'A torn button',
          text: (it.k === 'scuff' ? `Scrapes on the floor and a hurried clean-up.` : `It matches the coat ${V} was wearing.`) + (both && was ? ` Together with the ${it.k === 'scuff' ? 'torn button' : 'scuffle'}, that settles it. ${V} died here, in the ${where}.` : it.k === 'scuff' ? ` It could be the murder. It could be a clumsy guest. Ask around, or find a second sign here.` : ` ${V} was in this room tonight, but maybe not at the end. Ask around, or find a second sign here.`) };
        if (both) { S.sceneKnown = spot.room; Engine.mark(G, 'r:' + spot.room, 'yes'); } break;
      }
      case 'used': e = { type: 'used', icon: it.w, w: it.w, solid: 1, title: 'The ' + WEAPONS[it.w].name, text: `Wiped clean, but not well enough. This is the murder weapon.` }; Engine.mark(G, 'w:' + it.w, 'yes'); break;
      case 'weapon': e = { type: 'weapon', icon: it.w, w: it.w, solid: 1, title: WEAPONS[it.w].name, text: `Dusty and unused. It is not the murder weapon.` }; Engine.exclude(G, 'w:' + it.w, 'clean'); break;
      case 'trace': e = { type: 'trace', icon: it.kind, kind: it.kind, val: it.val, planted: it.planted, solid: 1, title: 'Trace: ' + TRAITS[it.kind].show(it.val), text: TRAITS[it.kind].trace(it.val) + (it.planted ? ' Odd. It sits dead centre, as if set out for you.' : '') }; break;
      case 'motive': e = { type: 'motive', icon: 'doc', who: it.who, solid: 1, title: MOTIVES[it.m].label + ': ' + P(it.who), text: MOTIVES[it.m].doc(P(it.who), V) }; break;
      case 'secret': { const l = C.liars[it.who]; S.cleared['s:' + it.who] = 'secret'; Engine.mark(G, 's:' + it.who, 'no'); e = { type: 'secret', icon: 'bag', who: it.who, solid: 1, title: l.secret.item, text: `It has ${P(it.who)} written all over it. ${P(it.who)} was here at ${SLOT_WORDS[C.T]}, ${l.secret.did}. A liar, but not the killer.` }; break; }
      case 'bribe': e = { type: 'bribe', icon: 'cash', who: it.who, solid: 1, title: 'Envelope of cash', text: `Addressed to ${P(it.who)}. The note says: "You saw me. Remember that."` }; break;
      case 'tool': S.tools[it.tool] = 1; if (it.tool === 'coffee') { S.coffee = 5; S.acts++; } e = { type: 'tool', icon: it.tool, title: TOOLS[it.tool].name, text: TOOLS[it.tool].text }; break;
      case 'ash': e = { type: 'ash', icon: 'ash', solid: 1, title: 'Burnt evidence', text: `Warm ash. Someone destroyed a clue here at about ${Engine.clock(it.turn)}.` }; break;
      case 'moved': e = { type: 'moved', icon: 'ash', solid: 1, title: 'Something was moved', text: `A clean outline in the dust. The weapon lay here until about ${Engine.clock(it.turn)}.` }; break;
    }
    if (e) { e.room = spot.room; Engine.add(G, e); }
    let pass = null;
    if (C.passSpot[spot.room] === id && !S.pass[spot.room]) { pass = Engine.passageTo(G, spot.room); S.pass[spot.room] = S.pass[pass] = 1; }
    const left = S.tools.glass ? G.M.spots[spot.room].filter(s => C.spots[s.id] && !S.searched[s.id]).length : null;
    return { e, pass, left, spot };
  },
  passageTo(G, r) { const p = G.C.passages.find(p => p.includes(r)); return p ? p[0] === r ? p[1] : p[0] : null; },
  usePassage(G) {
    const S = G.S, to = Engine.passageTo(G, Engine.here(G)); if (perkOf(S.opt.me) !== 'trap') Engine.pay(G, 1);
    let h = G.M.rooms[to].hatch; if (Engine.npcAt(G, ...h)) h = Engine.freeTile(G, to, new Set(Object.values(S.npcs).map(n => G.M.at(n.x, n.y))));
    S.pos = h.slice(); return { to, found: Engine.look(G) };
  },
  examFacts(G, b) {
    const { C, M } = G, V = PEOPLE[b.id].short;
    if (!b.first) return [{ type: 'trace', icon: b.kind, kind: b.kind, val: b.val, solid: 1, title: 'Trace: ' + TRAITS[b.kind].show(b.val), text: `Found on ${V}. ` + TRAITS[b.kind].trace(b.val) }];
    const w = WEAPONS[C.weapon].group, res = M.rooms[C.scene].res, rr = M.roomIds.filter(r => M.rooms[r].res === res).map(r => M.rooms[r].name);
    return [
      { type: 'wound', icon: 'wound', solid: 1, group: w, title: 'Cause: ' + GROUPS[w].label.toLowerCase(), text: GROUPS[w].text + ' That fits: ' + Object.values(WEAPONS).filter(x => x.group === w).map(x => x.name).join(', ') + '.' },
      { type: 'time', icon: 'watch', solid: 1, slot: C.T, title: 'Time of death: ' + SLOTS[C.T], text: `${THEME.tx.watch} ${V} died at ${SLOT_WORDS[C.T]}. Check who has an alibi for that hour.` },
      { type: 'residue', icon: 'dust', solid: 1, res, title: 'On the shoes: ' + M.D.residue[res], text: `The body was moved here. The dust fits only: ${rr.join(', ')}.` }
    ];
  },
  examine(G, bi) {
    const S = G.S, b = S.bodies[bi], F = Engine.examFacts(G, b), n = perkOf(S.opt.me) === 'autopsy' ? F.length - b.exam : 1, got = [];
    Engine.pay(G, 1);
    for (let i = 0; i < n && b.exam < F.length; i++) {
      const e = Engine.add(G, { ...F[b.exam++], room: b.room }); got.push(e);
      if (e.type === 'wound') for (const w in WEAPONS) if (WEAPONS[w].group !== e.group) Engine.exclude(G, 'w:' + w, 'wound');
      if (e.type === 'residue') for (const r of G.M.roomIds) if (G.M.rooms[r].res !== e.res) Engine.exclude(G, 'r:' + r, 'residue');
    }
    return got;
  },
  askCost(G, id) { return perkOf(G.S.opt.me) === 'charm' && !G.S.freeAsk[id] ? 0 : 1; },
  ask(G, id, q) {
    const { S, C } = G; if (!(q === 's' && S.tips[id].grief)) Engine.pay(G, Engine.askCost(G, id)); S.freeAsk[id] = 1; (S.asked[id] || (S.asked[id] = {}))[q] = 1;
    if (G.v3) { const e = Engine.ask3(G, id, q); if (e) return e; }
    if (q === 's') { const t = S.tips[id]; delete S.tips[id]; delete S.asked[id].s; return Engine.add(G, { type: 'sight', icon: 'eye', who: id, pair: t.pair, at: t.turn, title: `${P(id)} saw someone`, text: t.text, room: t.room }); }
    if (q === 'o') return Engine.add(G, { type: 'odd', icon: 'eye', who: id, fact: C.odd[id].k, title: P(id) + ' noticed something', text: C.odd[id].text });
    if (q === 'g') return Engine.add(G, { type: 'gossip', icon: 'talk', who: id, about: C.gossip[id].who, ...(G.v2 ? { m: C.gossip[id].m } : {}), title: `${P(id)} on ${P(C.gossip[id].who)}`, text: C.gossip[id].text });
    return null;
  },
  // A suspect can be confronted once you hold a statement that clashes with theirs.
  clashes(G, id) { if (!G.C.suspects.includes(id)) return []; return [0, 1, 2].filter(t => { const a = checkAlibi(G.C, G.S.asked, id, t); return a && a.state === 'clash'; }); },
  canConfront(G, id) { return Engine.clashes(G, id).length > 0 && !(G.S.asked[id] && G.S.asked[id].c); },
  confront(G, id) {
    const { S, C } = G, l = C.liars[id]; Engine.pay(G, 1); S.asked[id].c = 1;
    if (l && (G.S.cleared['s:' + id] || G.rng.chance(0.55))) {
      S.cleared['s:' + id] = 'confessed'; Engine.mark(G, 's:' + id, 'no');
      return Engine.add(G, { type: 'confess', icon: 'talk', who: id, solid: 1, title: P(id) + ' cracks', text: (G.v2 ? factText('confess', { r: G.M.rooms[l.room].name, did: l.secret.did }, G.rng) : `"Fine! I was in the ${G.M.rooms[l.room].name}, ${l.secret.did}. That is all, I swear."`) + ' The details check out.' });
    }
    const bluff = ['"Then somebody else is lying. Not me."', '"I have nothing to add."', '"Clocks were wrong all night. Ask anyone."', '"Prove it."'];
    const no = Engine.add(G, { type: 'refuse', icon: 'talk', who: id, title: P(id) + ' will not budge', text: G.rng.pick(G.v2 ? VOICES[VOICE[id]].bluff : bluff) + ' The killer would say that. So would someone with a secret.' });
    return G.v3 && Engine.strain(G, id) || no;
  },
  answerPhone(G) {
    const { S, C } = G; S.phone = null;
    const inn = C.suspects.filter(s => s !== C.killer && !S.cleared['s:' + s]), wrongW = Object.keys(WEAPONS).filter(w => w !== C.weapon && WEAPONS[w].group === WEAPONS[C.weapon].group && !S.cleared['w:' + w]);
    if (inn.length > 2 || (inn.length && !wrongW.length)) {
      const s = G.rng.pick(inn); Engine.exclude(G, 's:' + s, 'phone');
      return Engine.add(G, { type: 'phone', icon: 'phone', who: s, solid: 1, title: THEME.tx.call + ': ' + P(s) + ' is cleared', text: THEME.tx.callClear(P(s), SLOT_WORDS[C.T]) });
    }
    if (wrongW.length) { const w = G.rng.pick(wrongW); Engine.exclude(G, 'w:' + w, 'phone'); return Engine.add(G, { type: 'phone', icon: 'phone', w, solid: 1, title: THEME.tx.call + ': not the ' + WEAPONS[w].name, text: THEME.tx.callWeapon(WEAPONS[w].name) }); }
    if (G.flow) S.clk = Math.max(0, S.clk - 24); else S.acts++; return Engine.add(G, { type: 'phone', icon: 'phone', title: THEME.tx.call + ': keep going', text: THEME.tx.callNone });
  },
  accuse(G, who, w, r, why) {
    const { S, C } = G, reason = G.v2 ? why === C.motives[C.killer] : true, right = who === C.killer && w === C.weapon && r === C.scene && reason, hits = (who === C.killer) + (w === C.weapon) + (r === C.scene) + (G.v2 && reason ? 1 : 0);
    if (right) { S.over = { win: 1, why: 'solved' }; S.over.score = Engine.score(G); return { right, hits }; }
    S.acc--; S.wrong.push([who, w, r, hits]);
    if (S.acc <= 0) S.over = { win: 0, why: 'wrong', score: 0 };
    return { right, hits };
  },
  // Everything said or found about why a suspect might have done it: { motive: { by: [names], proof } }.
  motiveClaims(G, id) {
    const out = {}, at = m => out[m] || (out[m] = { by: [], proof: 0 });
    for (const e of G.S.ev) { if (['motive', 'admit'].includes(e.type) && e.who === id) at(G.C.motives[id]).proof = 1; if (e.type === 'gossip' && e.about === id && e.m) at(e.m).by.push(e.who); if (e.type === 'over' && e.about === id) at(G.C.motives[id]).heard = 1; }
    return out;
  },
  score(G) {
    const S = G.S, saved = G.C.witnesses.filter(w => S.npcs[w].alive).length;
    const parts = [['Case solved', 1000], [`${S.max - S.turn} turns to spare`, (S.max - S.turn) * 25], [`${saved} of 6 witnesses alive`, saved * 50], ['Wrong accusations: ' + S.wrong.length, -250 * S.wrong.length]];
    if (G.v3) { parts.push([`Proof in the finale: ${S.proof}`, Math.round(S.proof * 60)]); if (S.ran) parts.push(['They made a run for it', -200]); }
    const total = Math.max(100, Math.round(parts.reduce((a, p) => a + p[1], 0) * G.L.mult));
    return { parts, mult: G.L.mult, total, rank: S.ran ? 'C' : S.wrong.length === 0 && S.turn < S.max * 0.5 ? 'S' : S.wrong.length === 0 && S.turn < S.max * 0.75 ? 'A' : S.wrong.length === 0 ? 'B' : 'C' };
  },

  // ---- end of turn: everyone else moves, the killer schemes, the house misbehaves ----
  endTurn(G) {
    const { S, M, C, rng } = G, out = { moves: {}, events: [] }, say = (kind, title, text, x = {}) => { out.events.push({ kind, title, text, ...x }); };
    S.turn++; if (S.coffee > 0) S.coffee--;
    if (S.turn >= S.max) { S.over = { win: 0, why: 'time', score: 0 }; return out; }
    if (S.blackout > 0 && --S.blackout === 0) say('light', ...THEME.tx.light);
    for (const r in S.locked) if (S.locked[r] <= S.turn && S.locked[r] !== 999) { delete S.locked[r]; say('door', 'A door gives way', `The ${M.rooms[r].name} is open again.`); }
    S.prints = S.prints.filter(p => S.turn - p[2] < 4); if (S.fresh && S.fresh.until < S.turn) S.fresh = null;
    const gather = S.turn === 12 || S.turn === 24;
    if (gather) { say('gong', THEME.tx.gong[S.turn === 12 ? 0 : 1], `Everyone is called to the ${M.D.hubName}.`); }
    if (G.flow) Engine.flowPlan(G, gather); else Engine.moveAll(G, out, gather);
    Engine.look(G);
    Engine.killerTurn(G, out, say);
    // a body nobody has found for three turns is found by someone else
    for (const b of S.bodies) if (!b.found && S.turn - b.turn >= 3) { b.found = 1; out.scream = b; say('scream', 'A scream!', `Somebody found ${PEOPLE[b.id].name} dead in the ${M.rooms[b.room].name}.`, { body: S.bodies.indexOf(b) }); Engine.logDeath(G, b); }
    // power
    S.nextDark--; const storm = Engine.tw(G, 'storm');
    if (S.nextDark <= 0 && !S.blackout && S.turn < S.max - 2) { if (storm || rng.chance(0.35)) { S.blackout = 3; say('dark', THEME.tx.dark[0], S.tools.lantern ? THEME.tx.dark[2] : THEME.tx.dark[1]); } S.nextDark = storm ? 6 + rng.int(3) : 9 + rng.int(5); }
    // telephone
    if (S.phone && S.phone.until <= S.turn) { S.phone = null; say('phone', ...THEME.tx.callEnd); }
    if (!S.phone && --S.nextPhone <= 0) { const rs = [...M.roomIds.filter(r => !S.locked[r]), 'hub'].filter(r => r !== Engine.here(G)); const r = rng.pick(rs); S.phone = { room: r, until: S.turn + 5 }; S.nextPhone = 8 + rng.int(4); say('phone', THEME.tx.callIn, `It is in the ${Engine.roomName(G, r)}. Reach it within 5 turns.`, { room: r }); }
    // jammed door
    if (S.turn > 5 && rng.chance(0.07) && !Object.keys(S.locked).length) { const r = rng.pick(M.roomIds.filter(r => r !== Engine.here(G) && !M.rooms[r].open && !Object.values(S.npcs).some(n => n.alive && Engine.roomAt(G, n.x, n.y) === r))); if (r) { S.locked[r] = S.turn + 5; say('door', M.D.jam || THEME.tx.jam, `The ${M.rooms[r].name} is sealed for 5 turns.` + (S.tools.key ? ' Your key still works.' : '')); } }
    // one anonymous tip a game
    if (!S.note && S.turn >= 7 && rng.chance(0.14)) { S.note = 1; const r = Object.keys(C.spots).find(s => C.spots[s].k === 'used' && !S.searched[s]); if (r) { const sp = Engine.spotOf(G, r), res = M.rooms[sp.room]; const e = Engine.add(G, { type: 'note', icon: 'doc', title: THEME.tx.note, text: `"What you seek is hidden somewhere in ${M.D.zones[res.zone]}. Do not look for me."` }); say('note', e.title, e.text); } }
    // overheard quarrel
    if (S.turn > 3 && rng.chance(0.08)) { const who = rng.pick(Object.keys(C.motives)); if (S.npcs[who] && !S.ev.some(e => e.type === 'over' && e.about === who)) { const e = Engine.add(G, { type: 'over', icon: 'talk', about: who, title: 'Overheard through a wall', text: `Two voices, low and angry. "${MOTIVES[C.motives[who]].talk(P(who), P(C.victim))}"` }); say('note', e.title, e.text); } }
    Engine.refill(G); out.found = Engine.look(G); for (const b of out.found) Engine.logDeath(G, b);
    return out;
  },
  // Where somebody wants to go next. Returns false when they stay put for now.
  chooseGoal(G, id, n, here, ids, stay) {
    const { S, M, C, rng } = G;
    const hunting = id === C.killer && S.turn >= S.nextKill && S.kills < G.L.kills;
    const plotting = G.v2 && id === C.killer && !hunting && S.turn >= S.nextPlot, plots = plotting ? Engine.plotRooms(G) : [];
    if (plotting && plots.includes(here) && (S.plot !== here || S.plotWait > 0)) { if (S.plot !== here) { S.plot = here; S.plotWait = 4; } S.plotWait--; return false; } // lurks until the room is empty
    if (n.wait > 0 && !hunting && !(plots.length && S.plot !== here)) { n.wait--; return false; }
    let room = null;
    if (hunting) { // looking for a witness on their own
      const alone = C.witnesses.filter(w => S.npcs[w].alive && M.roomIds.includes(Engine.roomAt(G, S.npcs[w].x, S.npcs[w].y)) && !ids.some(o => o !== w && o !== id && Engine.roomAt(G, S.npcs[o].x, S.npcs[o].y) === Engine.roomAt(G, S.npcs[w].x, S.npcs[w].y)));
      if (Engine.tw(G, 'lips')) alone.sort((p, q) => !!S.asked[q] - !!S.asked[p]);
      if (alone.length) room = Engine.roomAt(G, S.npcs[alone[0]].x, S.npcs[alone[0]].y);
    }
    if (plots.length) { const p = plots.filter(r => r !== here && r !== Engine.here(G)); if (p.length) { room = rng.pick(p); S.plot = null; } }
    if (!G.v2 && id === C.killer && !room && S.turn > 5 && rng.chance(0.4)) { // drifts back to unfound evidence
      const hot = Object.keys(C.spots).filter(s => ['trace', 'used'].includes(C.spots[s].k) && !C.spots[s].planted && !S.searched[s]).map(s => s.split(':')[0]).filter(r => !(S.locked[r] > S.turn));
      if (hot.length) room = rng.pick(hot);
    }
    const opts = [...M.roomIds, 'hub'].filter(r => r !== here && !(S.locked[r] > S.turn));
    room = room && room !== here ? room : rng.pick(opts);
    n.goal = Engine.freeTile(G, room, stay); stay.delete(M.at(n.x, n.y)); stay.add(M.at(...n.goal));
    return true;
  },
  moveAll(G, out, gather) {
    const { S, M, C, rng } = G, restless = Engine.tw(G, 'restless'), stay = new Set([M.at(...S.pos)]);
    for (const b of S.bodies) stay.add(M.at(b.x, b.y));
    const ids = Object.keys(S.npcs).filter(id => S.npcs[id].alive);
    for (const id of ids) { const n = S.npcs[id]; if (!n.goal) stay.add(M.at(n.x, n.y)); }
    for (const id of rng.shuffle(ids)) {
      const n = S.npcs[id], here = Engine.roomAt(G, n.x, n.y);
      if (gather) { n.goal = Engine.freeTile(G, 'hub', stay); n.wait = 2; stay.add(M.at(...n.goal)); }
      if (!n.goal && !Engine.chooseGoal(G, id, n, here, ids, stay)) continue;
      const p = Engine.path(G, [n.x, n.y], n.goal);
      if (!p) { stay.delete(M.at(...n.goal)); n.goal = null; n.wait = 1; stay.add(M.at(n.x, n.y)); continue; }
      let walk = p.slice(0, id === C.killer && (S.turn >= S.nextKill || (G.v2 && S.turn >= S.nextPlot)) && !Engine.canSee(G, n.x, n.y) ? 13 : 9);
      while (walk.length) { const [x, y] = walk[walk.length - 1]; if (Engine.npcAt(G, x, y, id) || (x === S.pos[0] && y === S.pos[1]) || M.t[M.at(x, y)] === T_DOOR) walk.pop(); else break; }
      if (walk.length) {
        out.moves[id] = [[n.x, n.y], ...walk]; const [x, y] = walk[walk.length - 1], [px, py] = walk[walk.length - 2] || [n.x, n.y];
        if (M.D.prints) { let a = [n.x, n.y]; for (const b of walk) { if (M.out[M.at(...b)]) S.prints.push([b[0], b[1], S.turn, id, b[0] > a[0] ? 'r' : b[0] < a[0] ? 'l' : b[1] > a[1] ? 'd' : 'u']); a = b; } }
        n.face = x > px ? 'r' : x < px ? 'l' : y > py ? 'd' : 'u'; n.x = x; n.y = y;
      }
      if (n.x === n.goal[0] && n.y === n.goal[1]) { n.goal = null; if (n.face === 'u') n.face = 'd'; if (!gather) n.wait = restless ? rng.int(2) : 2 + rng.int(4); }
    }
  },
  killerTurn(G, out, say) {
    const { S, M, C, rng } = G, k = S.npcs[C.killer], seen = Engine.canSee(G, k.x, k.y), room = Engine.roomAt(G, k.x, k.y);
    const near = Math.abs(k.x - S.pos[0]) + Math.abs(k.y - S.pos[1]);
    // in a blackout the killer may come for you
    if (S.blackout > 0 && !S.attacked && !S.tools.lantern && near <= 9 && S.ev.length >= 5 && rng.chance(0.45)) {
      S.attacked = 1; const kind = S.ev.some(e => e.type === 'trace' && e.kind === C.spare) ? rng.pick(C.traceKinds) : C.spare, v = C.traits[C.killer][kind]; S.turn = Math.min(S.max - 1, S.turn + 1);
      const e = Engine.add(G, { type: 'trace', icon: kind, kind, val: v, solid: 1, title: 'Attacker: ' + TRAITS[kind].show(v), text: `Someone struck you in the dark. Before you blacked out you caught one thing: ${TRAITS[kind].show(v)}.` });
      say('hit', 'You are struck from behind!', e.text + ' You lose a turn.'); return;
    }
    if (seen || !M.roomIds.includes(room)) return;
    const company = Object.keys(S.npcs).filter(id => id !== C.killer && S.npcs[id].alive && Engine.roomAt(G, S.npcs[id].x, S.npcs[id].y) === room);
    // another murder
    if (S.kills < G.L.kills && S.turn >= S.nextKill && company.length === 1 && C.witnesses.includes(company[0]) && rng.chance(0.85)) {
      const v = company[0], n = S.npcs[v], kind = S.kills === 0 ? C.spare : rng.pick(C.traceKinds); n.alive = 0; n.goal = null; S.kills++;
      S.nextKill = S.turn + (Engine.tw(G, 'serial') ? 5 : 9) + rng.int(4);
      S.bodies.push({ id: v, x: n.x, y: n.y, room, found: 0, exam: 0, turn: S.turn, kind, val: C.traits[C.killer][kind], saw: Engine.visible(G).filter(i => C.suspects.includes(i)) }); k.wait = 0; if (G.v2) Engine.sighting(G, room, v); if (S.cams && S.cams.includes(room)) Engine.onCam(G, say, room, 1); return;
    }
    if (G.v2) return Engine.scheme(G, say, room, company);
    if (company.length) return;
    const clean = Engine.tw(G, 'clean'), cap = clean ? 2 : 1;
    // destroy a trace, but never so many that the case cannot be solved
    if (S.turn > 6 && S.burned < cap && rng.chance(clean ? 0.6 : 0.3)) {
      const left = Object.entries(C.spots).filter(([s, i]) => i.k === 'trace' && !i.planted), hereT = left.find(([s]) => s.startsWith(room + ':') && !S.searched[s]);
      if (hereT) {
        const rest = [...new Set([...left.filter(l => l !== hereT).map(l => l[1].kind), ...S.ev.filter(e => e.type === 'trace' && !e.planted).map(e => e.kind)])];
        const m = C.suspects.filter(s => rest.every(q => C.traits[s][q] === C.traits[C.killer][q])), shaky = m.filter(s => s === C.killer || C.liars[s] || s === C.loner);
        if (m.length === 1 || (shaky.length === 1 && !C.accomplice)) { C.spots[hereT[0]] = { k: 'ash', turn: S.turn }; S.burned++; return; }
      }
    }
    // move the weapon
    if (S.turn > 8 && S.moved < 2 && rng.chance(clean ? 0.5 : 0.25)) {
      const from = Object.keys(C.spots).find(s => C.spots[s].k === 'used' && s.startsWith(room + ':') && !S.searched[s]);
      if (from) { const to = rng.shuffle(M.roomIds.filter(r => r !== room && r !== C.scene && !S.locked[r]).flatMap(r => M.spots[r])).find(s => !C.spots[s.id] && !S.searched[s.id]); if (to) { C.spots[to.id] = C.spots[from]; C.spots[from] = { k: 'moved', turn: S.turn }; S.moved++; } }
    }
  },
  // ---- plots under the current rules ----
  // Traces the killer may still destroy without making the case impossible.
  burnable(G) {
    const { S, C } = G; if (S.burned >= (Engine.tw(G, 'clean') ? 2 : 1)) return [];
    const left = Object.entries(C.spots).filter(([s, i]) => i.k === 'trace' && !i.planted && !S.searched[s]), known = S.ev.filter(e => e.type === 'trace' && !e.planted).map(e => e.kind);
    return left.filter(([s, i]) => { const rest = [...new Set([C.told, ...known, ...left.filter(l => l[0] !== s).map(l => l[1].kind)])], m = C.suspects.filter(x => rest.every(q => C.traits[x][q] === C.traits[C.killer][q])); return m.filter(x => !C.liars[x]).length === 1; }).map(l => l[0]);
  },
  weaponSpot: G => G.S.moved < 2 ? Object.keys(G.C.spots).find(s => G.C.spots[s].k === 'used' && !G.S.searched[s]) : null,
  plotRooms(G) { const w = Engine.weaponSpot(G), l = Engine.burnable(G).map(s => s.split(':')[0]); if (w) l.push(w.split(':')[0]); return [...new Set(l)].filter(r => !(G.S.locked[r] > G.S.turn)); },
  scheme(G, say, room, company) {
    const { S, M, C, rng } = G; if (S.turn < S.nextPlot) return;
    if (!company.length) {
      const w = Engine.weaponSpot(G), burn = Engine.burnable(G).filter(s => s.startsWith(room + ':')), can = [...(burn.length ? ['burn'] : []), ...(w && w.startsWith(room + ':') ? ['move'] : [])];
      if (can.length) {
        if (rng.pick(can) === 'burn') { C.spots[burn[0]] = { k: 'ash', turn: S.turn }; S.burned++; }
        else {
          const to = rng.shuffle(M.roomIds.filter(r => r !== room && r !== C.scene && !S.locked[r]).flatMap(r => M.spots[r])).find(s => !C.spots[s.id] && !S.searched[s.id]); if (!to) return;
          C.spots[to.id] = C.spots[w]; C.spots[w] = { k: 'moved', turn: S.turn }; S.moved++;
        }
        S.plot = null; S.nextPlot = S.turn + (Engine.tw(G, 'clean') ? 2 : 4) + rng.int(3); S.npcs[C.killer].wait = 0; Engine.stir(G, say, room); return;
      }
    }
    // nothing to tidy here: sometimes the killer cuts the lights instead
    if (S.turn >= 7 && !S.blackout && S.cuts < 2 && rng.chance(0.16)) { S.cuts++; S.blackout = 2; S.nextPlot = S.turn + 4; const z = M.D.zones[M.rooms[room].zone]; say('dark', THEME.tx.dark[0], `This was no accident. Somebody did it from ${z}.` + (S.tools.lantern ? ' ' + THEME.tx.dark[2] : '')); Engine.add(G, { type: 'cut', icon: 'lantern', solid: 1, title: 'Sabotage', text: `At ${Engine.clock(S.turn)} somebody put out the lights from ${z}. ` + Engine.inSight(G), room }); }
  },
  inSight(G) { const l = Engine.visible(G).filter(i => G.C.suspects.includes(i)); return l.length ? `You had ${listNames(l)} in sight just then.` : 'You had no suspects in sight just then.'; },
  // The killer was just busy in this room. Leave fresh tracks, maybe a noise, maybe somebody who saw.
  stir(G, say, room) {
    const { S, M, C, rng } = G, k = S.npcs[C.killer], got = S.ev.filter(e => e.type === 'trace').map(e => e.kind), kinds = Object.keys(TRAITS).filter(q => !got.includes(q)), kind = rng.pick(kinds.length ? kinds : Object.keys(TRAITS));
    S.fresh = { room, x: k.x, y: k.y, until: S.turn + 3, kind }; Engine.sighting(G, room); if (S.cams && S.cams.includes(room)) return Engine.onCam(G, say, room);
    if (rng.chance(0.8)) { const n = M.rooms[room].name; say('stir', `A noise in the ${n}`, `Get there within 3 turns and the tracks will still be fresh.`, { room }); Engine.add(G, { type: 'stir', icon: 'foot', solid: 1, room, title: `A noise in the ${n}`, text: `Somebody was up to something at ${Engine.clock(S.turn)}. ` + Engine.inSight(G) }); }
  },
  sighting(G, room, dead) {
    const { S, M, C, rng } = G, r = M.rooms[room].r, cx = r[0] + r[2] / 2, cy = r[1] + r[3] / 2, d = i => Math.abs(S.npcs[i].x - cx) + Math.abs(S.npcs[i].y - cy);
    const near = Object.keys(S.npcs).filter(i => i !== C.killer && i !== dead && S.npcs[i].alive).sort((a, b) => d(a) - d(b)), who = near.find(i => d(i) < 22 && !S.tips[i]), other = near.find(i => i !== who && C.suspects.includes(i)); if (!who || !other) return;
    const pair = rng.shuffle([C.killer, other]); S.tips[who] = { turn: S.turn, room, pair, text: factText('sight', { a: P(pair[0]), b: P(pair[1]), room: M.rooms[room].name, time: Engine.clock(S.turn) }, rng) };
    if (G.v3) Engine.coverTip(G, who);
  },
  tracks(G) { const { S, C } = G, f = S.fresh, v = C.traits[C.killer][f.kind]; S.fresh = null; return Engine.add(G, { type: 'trace', icon: f.kind, kind: f.kind, val: v, solid: 1, title: 'Fresh tracks: ' + TRAITS[f.kind].show(v), text: TRAITS[f.kind].trace(v) + ' Whoever left it was here minutes ago.' }); },
  logDeath(G, b) {
    if (b.first || b.logged) return; b.logged = 1; const S = G.S, V = PEOPLE[b.id].name, c = b.saw || [];
    for (const id of c) { S.cleared['s:' + id] = 'eyes'; Engine.mark(G, 's:' + id, 'no'); }
    Engine.add(G, { type: 'death', icon: 'blood', who: b.id, solid: 1, room: b.room, title: V + ' is dead', text: `Killed at about ${Engine.clock(b.turn)} in the ${G.M.rooms[b.room].name}. ` + (c.length ? `At that moment you had ${listNames(c)} in plain sight. Not guilty.` : 'None of the suspects were in your sight at that moment.') });
    if (G.v3) Engine.grieve(G, b);
  }
};

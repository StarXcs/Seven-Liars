// The mystery generator. It simulates the evening first, then derives every clue and statement from what really happened.
// opt.v says which rules a case was made with, so an old code or save always gives the same mystery:
//   none: the original rules. 2: motive matters, some clues only come from people, two signs prove the room.
//   3: the same mystery as 2, plus friends, rivals and the rest of rules3.js.
//   4: the current rules. Like 3, but every twist is equally likely, and the balance is adjusted (TUNE in rules3.js).
function makeRng(seed) {
  let a = seed >>> 0;
  const r = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  r.state = () => a; r.set = v => { a = v >>> 0; };
  r.int = n => Math.floor(r() * n);
  r.pick = arr => arr[Math.floor(r() * arr.length)];
  r.shuffle = arr => { const b = arr.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  r.chance = p => r() < p;
  return r;
}
const P = id => PEOPLE[id].short;
const listNames = ids => { const n = ids.map(P); return n.length < 2 ? n.join('') : n.slice(0, -1).join(', ') + ' and ' + n[n.length - 1]; };

function makeCase(opt, M) {
  const rng = makeRng(opt.seed);
  // Draw the twists once. Drawing them again on every retry made the twists that are easy to build turn up far too often.
  if (opt.v >= 4 && !opt.twists) { const pool = Object.keys(TWISTS).filter(k => !(opt.tw === 'double' && k === 'frame')), t = rng.shuffle(pool).slice(0, levelOf(opt.diff, opt.v).twists); if (opt.tw) t.splice(0, 1, opt.tw); opt = { ...opt, twists: t }; }
  for (let tries = 0; tries < 400; tries++) { const c = tryCase(opt, M, rng); if (c) return opt.v >= 3 ? addTies(c, M, rng) : c; }
  throw new Error('case generation failed');
}

function tryCase(opt, M, rng) {
  const v2 = opt.v >= 2, L = levelOf(opt.diff, opt.v), rooms = M.roomIds, rn = r => M.rooms[r].name;
  const suspects = rng.shuffle(Object.keys(CAST).filter(k => k !== opt.me));
  const ex = rng.shuffle(Object.keys(EXTRAS)), victim = ex[0], witnesses = ex.slice(1, 7);
  const twists = opt.twists || rng.shuffle(Object.keys(TWISTS)).slice(0, L.twists); if (opt.tw && !opt.twists) twists.splice(0, 1, opt.tw);   // a twist picked by the player
  const tw = k => twists.includes(k);
  const killer = rng.pick(suspects), weapon = rng.pick(Object.keys(WEAPONS)), scene = rng.pick(rooms), T = rng.int(3);
  const everyone = [...suspects, ...witnesses], honest0 = suspects.filter(s => s !== killer);

  // --- where everybody really was ---
  const loc = {}, claim = {}, saw = {};
  for (const p of everyone) loc[p] = [];
  const nLiars = tw('web') ? 2 : 1, liars = {}, secrets = rng.shuffle(SECRETS);
  rng.shuffle(honest0).slice(0, nLiars).forEach((p, i) => { liars[p] = { secret: secrets[i], room: null, slot: T }; });
  const loner = honest0.find(p => !liars[p]), accomplice = tw('bought') ? rng.pick(witnesses) : null;
  let fake = null;
  for (let t = 0; t < 3; t++) {
    let pool = rng.shuffle(rooms);
    if (t === T) {
      pool = pool.filter(r => r !== scene);
      loc[killer][t] = scene;
      for (const l in liars) { liars[l].room = pool.pop(); loc[l][t] = liars[l].room; }
      loc[loner][t] = pool.pop();
      if (accomplice) { fake = pool.pop(); loc[accomplice][t] = fake; }
      const rest = rng.shuffle(everyone.filter(p => loc[p][t] === undefined)), hot = pool.slice(0, 3);
      rest.forEach((p, i) => { loc[p][t] = hot[i % 3]; });   // groups, so real alibis can be checked
      if (!fake) fake = rng.chance(0.6) ? rng.pick(hot) : pool[3];
      for (const l in liars) liars[l].claim = rng.pick([...hot, ...pool.slice(3)].filter(r => r !== liars[l].room));
    } else {
      const hot = pool.slice(0, 6);
      for (const p of everyone) loc[p][t] = rng.pick(hot);
    }
  }
  const vloc = [0, 1, 2].map(t => t === T ? scene : rng.pick(rooms));
  for (const p of everyone) {
    claim[p] = loc[p].slice(); saw[p] = [0, 1, 2].map(t => everyone.filter(q => q !== p && loc[q][t] === loc[p][t]));
  }
  claim[killer][T] = fake; saw[killer][T] = accomplice ? [accomplice] : [];
  if (accomplice) saw[accomplice][T] = [killer];
  for (const l in liars) { claim[l][T] = liars[l].claim; saw[l][T] = []; }

  // --- traits ---
  const traits = {};
  for (const s of suspects) traits[s] = {};
  for (const k of ['shoe', 'scent', 'cloth']) { const v = rng.shuffle([...TRAITS[k].vals, ...TRAITS[k].vals]); suspects.forEach((s, i) => { traits[s][k] = v[i]; }); }
  { const v = rng.shuffle(['left', 'left', 'right', 'right', 'right', rng.pick(['left', 'right'])]); suspects.forEach((s, i) => { traits[s].hand = v[i]; }); }
  const kinds = rng.shuffle(['shoe', 'scent', 'cloth', 'hand']), traceKinds = kinds.slice(0, 3), spare = kinds[3];
  const match = ks => suspects.filter(s => ks.every(k => traits[s][k] === traits[killer][k]));
  if (match(traceKinds).length !== 1) return null;
  const shaky = suspects.filter(s => s === killer || liars[s] || s === loner);
  // current rules: the two traces left lying around never settle it alone, somebody has to tell you the third
  if (v2) { const two = match(traceKinds.slice(0, 2)); if (two.length > 3 || (!tw('bought') && two.filter(s => shaky.includes(s)).length < 2)) return null; }
  else for (let i = 0; i < 3; i++) { const two = match(traceKinds.filter((_, j) => j !== i)); if (two.filter(s => shaky.includes(s)).length !== 1 && !tw('bought')) return null; if (two.length > 2) return null; }

  // --- motives ---
  const mk = rng.shuffle(Object.keys(MOTIVES)), motives = { [killer]: mk[0] };
  if (v2) honest0.forEach((p, i) => { motives[p] = mk[i + 1]; });   // everybody has a reason, only one is the reason
  else rng.shuffle(honest0).slice(0, 2).forEach((p, i) => { motives[p] = mk[i + 1]; });

  // --- hide things in the furniture ---
  const spots = {}, open = {};
  for (const r of rooms) open[r] = rng.shuffle(M.spots[r].map(s => s.id));
  const sealed = tw('sealed') ? rng.pick(rooms) : null;
  const put = (item, room) => {
    let list = room ? [room] : rng.shuffle(rooms); list = list.filter(r => open[r].length);
    if (item.k === 'tool' && item.tool === 'key') list = list.filter(r => r !== sealed);
    if (!list.length) return false; const s = open[list[0]].pop(); spots[s] = item; return list[0];
  };
  const others = rng.shuffle(rooms.filter(r => r !== scene)), hide = others[0], home = {};
  let decoys = null;
  if (v2) { // the real room holds both signs, two other rooms hold one each
    const mates = rng.shuffle(rooms.filter(r => r !== scene && M.rooms[r].res === M.rooms[scene].res)), scuff = mates[0], token = mates[1] || rng.pick(rooms.filter(r => r !== scene && r !== scuff));
    decoys = { scuff, token }; vloc[T ? T - 1 : 0] = T ? token : scene;
    if (!put({ k: 'scuff' }, scene) || !put({ k: 'token' }, scene) || !put({ k: 'scuff' }, scuff) || !put({ k: 'token' }, token)) return null;
  } else put({ k: 'scene' }, scene);
  put({ k: 'used', w: weapon }, hide);
  const tr = traceKinds.map(k => ({ k: 'trace', kind: k, val: traits[killer][k] }));
  if (v2) { if (!put(tr[0], scene) && !put(tr[0])) return null; if (!put(tr[1], others[1]) && !put(tr[1])) return null; }
  else { put(tr[0], scene); put(tr[1], hide); put(tr[2], others[1]); }
  for (const l in liars) if (!put({ k: 'secret', who: l }, liars[l].room)) return null;
  const homes = rng.shuffle(rooms);
  Object.keys(WEAPONS).forEach((w, i) => { home[w] = homes[i]; });
  for (const w in WEAPONS) if (w !== weapon) { if (!put({ k: 'weapon', w }, home[w])) home[w] = put({ k: 'weapon', w }); if (!home[w]) return null; }
  for (const p of v2 ? rng.shuffle(suspects).slice(0, 2) : Object.keys(motives)) if (!put({ k: 'motive', who: p, m: motives[p] })) return null;
  let patsy = null;
  if (tw('frame')) {
    const kind = rng.pick(v2 ? traceKinds.slice(0, 2) : traceKinds), opts = honest0.filter(s => traits[s][kind] !== traits[killer][kind]);
    if (!opts.length) return null; patsy = rng.pick(opts);
    if (!put({ k: 'trace', kind, val: traits[patsy][kind], planted: 1 })) return null;
  }
  if (tw('double')) { // two planted clues that agree with each other
    const two = traceKinds.slice(0, 2), opts = honest0.filter(s => two.every(k => traits[s][k] !== traits[killer][k]));
    if (!opts.length || patsy) return null; patsy = rng.pick(opts); for (const kind of two) if (!put({ k: 'trace', kind, val: traits[patsy][kind], planted: 1 })) return null;
  }
  if (accomplice && !put({ k: 'bribe', who: accomplice })) return null;
  for (const t of ['lantern', 'coffee', 'glass']) put({ k: 'tool', tool: t });
  if (sealed && !put({ k: 'tool', tool: 'key' })) return null;

  // --- hidden passages change every case ---
  const pr = rng.shuffle(rooms), passages = [[pr[0], pr[1]], [pr[2], pr[3]]], passSpot = {};
  for (const p of passages) for (const r of p) passSpot[r] = rng.pick(M.spots[r]).id;

  if (v2) return { v: opt.v, suspects, witnesses, victim, killer, weapon, scene, T, hide, home, loc, claim, saw, vloc, liars, loner, accomplice, patsy, traits, traceKinds, told: traceKinds[2], spare, motives, decoys, spots, passages, passSpot, ...talk2(), twists, sealed };

  // Statements under the current rules. Lines come from dialogue.js.
  function talk2() {
    const sw = SLOT_WORDS, V = P(victim), odd = {}, gossip = {}, honest = everyone.filter(p => p !== killer), F = (k, type, q, x = {}) => ({ k, ...x, text: factText(type, { V, t: sw[T], T: sw[T], ...q }, rng) });
    const clean = rng.shuffle(Object.keys(WEAPONS).filter(w => w !== weapon)), calm = rng.shuffle(rooms.filter(r => r !== scene && r !== decoys.scuff && !everyone.some(p => loc[p][T] === r))), told = traceKinds[2], val = traits[killer][told];
    const brush = () => F('brush', told, { v: val }, { kind: told, val });
    // two people noticed the third trace, one of them a suspect, so a second murder cannot erase it
    const a = rng.pick(honest0), b = rng.pick(witnesses.filter(w => w !== accomplice)); odd[a] = brush(); odd[b] = brush();
    const cw = w => F('cleanw', 'cleanw', { w: WEAPONS[w].name }, { w }), rest = [
      F('missing', 'missing', { w: WEAPONS[weapon].name, room: rn(home[weapon]), t: sw[Math.max(0, T - 1)] }, { w: weapon, room: home[weapon] }),
      F('noise', 'noise', { zone: M.D.zones[M.rooms[scene].zone] }, { zone: M.rooms[scene].zone }), F('stash', 'stash', { room: rn(hide) }, { room: hide }),
      F('alive', 'alive', { r: rn(decoys.token), when: T ? 'at ' + sw[T - 1] : 'before supper' }, { room: decoys.token, slot: T }), F('mess', 'mess', { r: rn(decoys.scuff) }, { room: decoys.scuff }),
      cw(clean[0]), cw(clean[1]), ...[0, 1].map(i => calm[i] ? F('calm', 'calm', { r: rn(calm[i]) }, { room: calm[i] }) : cw(clean[2 + i]))];
    rng.shuffle(honest.filter(p => !odd[p])).forEach((p, i) => { odd[p] = rest[i]; });
    odd[killer] = { lie: 1, ...rng.pick([() => F('calm', 'calm', { r: rn(scene) }, { room: scene }), () => cw(weapon), () => F('mess', 'mess', { r: rn(scene) }, { room: scene })])() };
    // gossip: two people know the killer's reason, one of them a suspect; the killer slanders somebody
    const say = (p, q, m, x = {}) => { gossip[p] = { who: q, m, ...x, text: motiveText(m, P(q), V, rng) }; };
    say(rng.pick(honest0), killer, motives[killer]); say(rng.pick(witnesses), killer, motives[killer]);
    let pool = []; for (const p of rng.shuffle(honest.filter(p => !gossip[p]))) { if (!pool.some(q => q !== p)) pool = [...pool, ...rng.shuffle(honest0)]; const i = pool.findIndex(q => q !== p); say(p, pool[i], motives[pool[i]]); pool.splice(i, 1); }
    const mark = rng.pick(honest0); say(killer, mark, rng.pick(Object.values(motives).filter(m => m !== motives[mark])), { lie: 1 });
    return { odd, gossip };
  }

  // --- what each person noticed ---
  const odd = {}, sw = SLOT_WORDS, empty = rooms.filter(r => r !== scene && !everyone.some(p => loc[p][T] === r));
  const clean = rng.shuffle(Object.keys(WEAPONS).filter(w => w !== weapon)), calm = rng.shuffle(empty);
  const truths = [
    { k: 'missing', w: weapon, room: home[weapon], text: `The ${WEAPONS[weapon].name} was gone from the ${rn(home[weapon])} when I passed at ${sw[Math.max(0, T - 1)]}.` },
    { k: 'noise', zone: M.rooms[scene].zone, text: `At ${sw[T]} I heard a heavy thud from ${M.D.zones[M.rooms[scene].zone]}.` },
    { k: 'stash', room: hide, text: `Close to midnight somebody hurried into the ${rn(hide)} with a wrapped bundle and came out without it.` },
    { k: 'brush', kind: spare, val: traits[killer][spare], text: { hand: v => `Someone shoved past me in the dark. A strong ${v} arm, that was the ${v} hand.`, shoe: v => `I heard someone creep by after the murder. ${v[0].toUpperCase() + v.slice(1)} feet, I would swear to it.`, scent: v => `Someone rushed past me after the murder. They reeked of ${v}.`, cloth: v => `A sleeve brushed me in the dark after the murder. It was ${v}.` }[spare](traits[killer][spare]) },
    { k: 'alive', slot: T, text: T ? `I saw ${P(victim)} alive at ${sw[T - 1]}, nervous, checking the time. Said they were meeting someone at ${sw[T]}.` : `${P(victim)} told me they were meeting someone at ${sw[0]}${THEME.tx.sharp}. I never saw them again.` },
    { k: 'cleanw', w: clean[0], text: `The ${WEAPONS[clean[0]].name} never moved. I saw it in its place after midnight.` },
    { k: 'cleanw', w: clean[1], text: `I had the ${WEAPONS[clean[1]].name} in front of me all evening. Nobody touched it.` },
    { k: 'cleanw', w: clean[2], text: `Forget the ${WEAPONS[clean[2]].name}. I handled it at midnight and it was spotless.` }
  ];
  // only rooms that really stood empty at that hour can be called empty
  [r => `I looked in on the ${rn(r)} at ${sw[T]}. Not a soul in there.`, r => `The ${rn(r)} was empty at ${sw[T]}. I had the door in view.`, r => `The ${rn(r)} was dark and empty at ${sw[T]}. I checked.`]
    .forEach((f, i) => truths.push(calm[i] ? { k: 'calm', room: calm[i], text: f(calm[i]) } : { k: 'cleanw', w: clean[3 + i], text: `Not the ${WEAPONS[clean[3 + i]].name}. It was right where it belongs at midnight, dust and all.` }));
  const told = rng.shuffle(everyone.filter(p => p !== killer)); told.forEach((p, i) => { odd[p] = truths[i]; });
  odd[killer] = rng.chance(0.5)
    ? { k: 'calm', room: scene, lie: 1, text: `I looked in on the ${rn(scene)} at ${sw[T]}. Nobody there, nothing out of place.` }
    : { k: 'cleanw', w: weapon, lie: 1, text: `The ${WEAPONS[weapon].name}? I saw it in its place after midnight. It cannot be that.` };

  // --- gossip ---
  const gossip = {}, holders = Object.keys(motives), none = suspects.filter(s => !motives[s]);
  let gi = 0; const cyc = rng.shuffle([...holders, ...none]);
  for (const p of rng.shuffle(everyone)) {
    if (p === killer) { const q = rng.pick(none.length ? none : honest0); const m = rng.pick(mk.slice(3)); gossip[p] = { who: q, m, lie: 1, text: MOTIVES[m].talk(P(q), P(victim)) }; continue; }
    let q = cyc[gi++ % cyc.length]; if (q === p) q = cyc[gi++ % cyc.length];
    gossip[p] = motives[q] ? { who: q, m: motives[q], text: MOTIVES[motives[q]].talk(P(q), P(victim)) } : { who: q, m: null, text: `${P(q)} and ${P(victim)}? They barely knew each other. No quarrel there.` };
  }
  return { suspects, witnesses, victim, killer, weapon, scene, T, hide, home, loc, claim, saw, vloc, liars, loner, accomplice, patsy, traits, traceKinds, spare, motives, spots, passages, passSpot, odd, gossip, twists, sealed };
}

// Compare the statements heard so far. Returns, per suspect and hour: 'ok', 'clash', 'open' or null (not asked).
function checkAlibi(C, asked, id, t) {
  if (!asked[id] || !asked[id].w) return null;
  const room = C.claim[id][t]; let ok = null, clash = null;
  for (const o of [...C.suspects, ...C.witnesses]) if (o !== id && asked[o] && asked[o].w) {
    const seen = C.saw[o][t].includes(id), same = C.claim[o][t] === room;
    if (seen && same) ok = ok || o; else if (seen !== same) clash = clash || o;
  }
  return { room, state: ok ? 'ok' : clash ? 'clash' : 'open', by: ok || clash };
}

// The current rules (cases with v 3 and up), added on top of engine.js:
//   showing people evidence, friends and rivals, the finale, one house rule per theme, and time that moves when you do.
// Nothing in here runs for older case codes.

// Balance of the current rules (v 4). Cases made with v 3 keep the older numbers written next to them.
const TUNE = {
  steps: 18, stride: 22,          // steps a turn, and for a long stride (15 and 20)
  flowStep: 5.75, flowStride: 4,  // time units per step when time moves with you, 120 to ten minutes (6 and 4)
  act: 24,                        // time units per action (24)
  proudNeed: 2, proudSulk: .5,    // hits before a proud suspect cracks, and the odds they stop talking for the rest of the turn after the first (3, and always for 3 turns after the second)
  crowd: { friend: 5, knows: 3.5, met: 4, never: 9 }   // proof it takes to convince a friend of the accused, somebody asked 3 things, 1 or 2 things, nothing
};

// Twists the player unlocks by rank and picks by hand. The key in brackets goes into the case code.
const TWISTS3 = {
  masks: { code: 'K', rank: 1, name: 'The Masked Ball', text: "Everyone wears a mask. You only see a suspect's traits after two questions." },
  gloom: { code: 'G', rank: 2, name: 'The Long Dark', text: 'The lights burn low all night. You never see a whole room at once.' },
  lips: { code: 'L', rank: 3, name: 'Loose Lips', text: 'The killer goes after witnesses who have talked to you.' },
  double: { code: 'D', rank: 4, name: 'Double Bluff', text: 'Two clues were planted, and they agree with each other. Planted clues look too neat.' }
};
const twistInfo = k => TWISTS[k] || TWISTS3[k];

// One rule of its own for every theme.
THEMES.classic.rule = { k: 'line', name: 'The telephone exchange', text: 'The operator remembers who picked up in which room at the hour of the murder. You can ring her twice, from the telephone in the main hall.' };
THEMES.medieval.rule = { k: 'crowd', name: 'Trial by the crowd', text: 'In the finale the crowd votes. Friends of the accused stand by them. The better you have questioned somebody, the easier they are to convince.' };
THEMES.cyber.rule = { k: 'cams', name: 'Hacked cameras', text: 'From the map you can hack the cameras in three rooms. They stay on all night. If the killer is busy in one of those rooms, you see a trait.' };

// ---- how people take it when you put evidence in front of them ----
const TEMPER = { gruff: 'proud', posh: 'proud', cocky: 'proud', nervous: 'nervous', cheeky: 'nervous', warm: 'nervous', dry: 'cool', formal: 'cool', mystic: 'cool' };
const TEMPERS = {
  nervous: { name: 'Nervous', note: 'flinches at almost anything, but cracks fast', need: 2, bluff: .4 },
  proud: { name: 'Proud', note: 'gets angry, and may stop talking to you', need: 3, bluff: .2 },
  cool: { name: 'Cool', note: 'hard to read, so watch for small signs', need: 3, bluff: 0 }
};
const temperOf = id => TEMPER[VOICE[id]], PATIENCE = 4;
const REACT = {
  nervous: { hit: ['Their hands start to shake.', 'They look at the door, then at the floor.', 'They go pale and talk too fast.', 'They knock something over and do not pick it up.'], calm: ['They blink at it. Nothing more.', 'They shrug, then apologise for shrugging.', 'They lean in, curious.'] },
  proud: { hit: ['Their jaw sets hard.', 'Their voice goes up. People turn to look.', 'They step closer than they need to.', 'They go red to the ears.'], calm: ['They wave it away.', 'They barely look at it.', 'They sigh, loudly.'] },
  cool: { hit: ['They answer at once. A little too quickly.', 'There is a pause. Half a second, no more.', 'Not a flicker. But they have stopped blinking.', 'The smile stays. The eyes do not.'], calm: ['Not a flicker.', 'They study it as if it were in a museum.', 'They hand it back, perfectly calm.'] }
};
const SAY3 = {
  w: { nervous: ['"Is that it? Is that the one? Please put it away."', '"Why are you showing me that? Do I have to touch it?"'], proud: ['"You wave that at me? In company?"', '"An ugly thing. I would never own one."'], cool: ['"So that is what did it. I wondered."', '"I recognise it. So does everyone here."'] },
  t1: { nervous: ['"Lots of people match that. Lots! Not only me."', '"Oh no. I know how that looks."'], proud: ['"Half the people here would fit that. Ask them."', '"Is that your proof? How thin."'], cool: ['"It fits me. It fits others too."', '"Yes, I noticed that as well."'] },
  t0: { nervous: ['"That is not mine! See? Not mine."', '"Oh, good. I mean, how awful."'], proud: ['"Look at me, then look at that. Wrong person."', '"Not mine. Next."'], cool: ['"That rules me out, I think."', '"It does not match me. You can check."'] },
  g: { nervous: ['"Something happened there? I did not hear anything, I swear."', '"I do not like that room. I never did."'], proud: ['"I do not inspect floors."', '"And what has that room to do with me?"'], cool: ['"That room? People pass through it all day."', '"An untidy corner. What of it?"'] },
  md: { nervous: ['"Who told you that? It is not true! It is not!"', '"No. No, no. Somebody made that up."'], proud: ['"A filthy lie. Give me a name."', '"Who dares say that about me?"'], cool: ['"That is not correct."', '"An interesting story. Not mine."'] },
  ma: { nervous: ['"All right, it is true. But I did not kill anyone over it!"', '"I was going to tell you. I was! It is true, but it was not me."'], proud: ['"Fine. It is true, and it is none of your business."', '"Yes, and what of it? I settle things with words."'], cool: ['"True. I should have mentioned it. I did not do this."', '"It is true. A motive is not a murder."'] },
  mo: { nervous: ['"I do not know anything about that. Do not write my name down."', '"People say all sorts of things. I only repeat some of them."'], proud: ['"That is between them. I do not deal in rumours."', '"Ask them, not me."'], cool: ['"People talk. I would not build a case on it."', '"Perhaps. I could not say."'] },
  s: { nervous: ['"I was only passing! I walk when I am nervous!"', '"I was looking for the way out. That is all. That is all!"'], proud: ['"Am I not allowed to use a corridor?"', '"I go where I please."'], cool: ['"I was there. So was somebody else, I think."', '"I walked past. It is not a crime."'] },
  b: { nervous: ['"That is a lot of money. Whose is it?"', '"I never saw that before. Never!"'], proud: ['"I do not pay people. People pay me."', '"Somebody has more money than sense."'], cool: ['"Somebody bought a story. Not mine."', '"Expensive silence. How curious."'] }
};
const SLIP = {
  nervous: r => `"I was never in the ${r}! I never touched anything in the ${r}!" Their hand flies to their mouth. You had not said a word about the ${r}.`,
  proud: r => `"What would I want in the ${r}, of all places?" A silence. You had not said a word about the ${r}.`,
  cool: r => `"Whoever it was should have locked the ${r}." They stop, and see that you have stopped writing. You had not said a word about the ${r}.`
};
const COVER = [f => `"I would rather not say. It is about ${f}, and ${f} is a friend."`, f => `"Do not ask me about ${f}. We go back a long way."`, f => `"I heard something about ${f}. I am not going to repeat it. Friends are friends."`];
const FINGER = [f => `If you ask me, it was ${f}. `, f => `Look at ${f}. I would. `, f => `I never trusted ${f}. `];
const FIN = {
  what: { nervous: q => `"The ${q.w}? I have never even touched it! Show me that I did!"`, proud: q => `"The ${q.w}, of all things? Prove that it was even used."`, cool: q => `"Why the ${q.w}? There were nine weapons to choose from."` },
  where: { nervous: q => `"The ${q.r}? I was nowhere near the ${q.r}!"`, proud: q => `"So it was the ${q.r}. Says who?"`, cool: q => `"What makes you so sure it was the ${q.r}?"` },
  why: { nervous: q => `"Why would I do that? I had no reason! None!"`, proud: q => `"And my reason? I look forward to this."`, cool: q => `"Everybody here had a reason. What was mine?"` },
  who: { nervous: q => `"It could have been anyone! Why me?"`, proud: q => `"Look at these people. Why would it be me?"`, cool: q => `"Then tell us. What points to me, and not to them?"` },
  who2: { nervous: q => `"That is one thing. One! That is not enough, is it?"`, proud: q => `"One thing. Is that really all you have?"`, cool: q => `"A coincidence. Do you have a second one?"` }
};
const FINSAY = {
  good: { nervous: ['"I... no. That is not..."', '"Where did you find that?"'], proud: ['"That proves nothing." But the voice cracks.', '"You had no right to go looking."'], cool: ['"I see." They put down their glass, very slowly.', 'For once, there is no answer.'] },
  weak: { nervous: ['"That could mean anything! It could!"'], proud: ['"Is that it? That could mean anything."'], cool: ['"That could mean several things."'] },
  bad: { nervous: ['"That has nothing to do with it! Nothing!"'], proud: ['"What on earth has that got to do with me?"'], cool: ['"I do not see how that helps you."'] },
  crowd: { good: ['A murmur goes round the room.', 'Heads turn.', 'Somebody gasps.'], weak: ['A few people nod. Most do not.', 'People look at each other.'], bad: ['Nobody looks convinced.', 'Somebody coughs.'] }
};
const CONFESS = {
  blackmail: '"Every month. Every month, for years. It was never going to stop."', debt: '"They would have taken everything I had. Everything."', will: '"It was as good as mine. I only stopped waiting."',
  love: '"They had what I wanted, and they laughed about it."', revenge: '"I waited years for that. I would do it again."', past: '"I buried that name a long time ago. They dug it up."'
};

// ---- who is close to whom ----
function addTies(C, M, rng) {
  const friends = {}, rivals = {}, all = [...C.suspects, ...C.witnesses], honest = all.filter(p => p !== C.killer && p !== C.accomplice), G = C.gossip;
  const link = (map, a, b) => { if (!a || !b || a === b || map[a] || map[b] || friends[a] === b || rivals[a] === b) return false; map[a] = b; map[b] = a; return true; };
  // the killer has a friend who knows the motive and keeps quiet about it, and so does somebody innocent
  link(friends, rng.pick(honest.filter(p => G[p].who === C.killer)), C.killer);
  for (const p of rng.shuffle(honest)) if (G[p].who !== C.killer && link(friends, p, G[p].who)) break;
  // a witness with a friend, so that a second murder hurts somebody
  for (const w of rng.shuffle(C.witnesses.filter(w => w !== C.accomplice))) { const f = rng.shuffle(honest).find(p => p !== w && !friends[p]); if (f && link(friends, w, f)) break; }
  // rivals point fingers. The killer points at somebody too, so a rival proves nothing.
  link(rivals, C.killer, G[C.killer].who); let n = 0; for (const p of rng.shuffle(honest)) if (n < 2 && link(rivals, p, G[p].who)) n++;
  const gossip = {}; for (const p of all) gossip[p] = rivals[p] === G[p].who ? { ...G[p], text: rng.pick(FINGER)(P(G[p].who)) + G[p].text } : G[p];
  // two people saw who was near the weapon before it was used
  const pool = honest.filter(p => friends[p] !== C.killer), hs = [rng.pick(pool.filter(p => C.witnesses.includes(p))), rng.pick(pool.filter(p => C.suspects.includes(p)))], other = rng.pick(C.suspects.filter(s => s !== C.killer && !hs.includes(s)));
  return { ...C, gossip, friends, rivals, held: { by: hs, pair: rng.shuffle([C.killer, other]) } };
}

Object.assign(Engine, {
  setup3(G) { const S = G.S, k = THEME.rule.k; Object.assign(S, { shown: {}, heat: {}, pat: {}, mad: {}, broke: {}, hush: {}, grief: {}, calls: k === 'line' ? 2 : 0, hacks: k === 'cams' ? 3 : 0, cams: [], slipRoom: null, clk: 0, due: 0, proof: 0, ran: 0, run: null }); if (Engine.tw(G, 'lips')) S.nextKill = Math.max(2, S.nextKill - 2); },
  heardSay: (G, x) => G.rng.pick(x),
  masked: (G, id) => Engine.tw(G, 'masks') && Object.keys(G.S.asked[id] || {}).filter(q => 'wog'.includes(q)).length < 2,

  // Everything people have told you as a hint, whether they volunteered it or were pushed into it.
  heard(G) {
    const { S, C } = G, out = [...C.suspects, ...C.witnesses].filter(p => S.asked[p] && S.asked[p].o).map(p => ({ by: p, ...C.odd[p] }));
    for (const e of S.ev) if (e.type === 'told' && e.fact) out.push({ by: e.who, ...e.fact, text: e.said });
    return out;
  },
  // A true and useful fact the player does not have yet.
  insight(G, id) {
    const { S, C, M, rng } = G, sw = SLOT_WORDS, H = Engine.heard(G), opts = [], F = (k, type, q, x) => ({ fact: { k, ...x }, text: factText(type, { V: P(C.victim), t: sw[C.T], T: sw[C.T], ...q }, rng) });
    const used = Object.keys(C.spots).find(s => C.spots[s].k === 'used' && !S.searched[s]), all = [...C.suspects, ...C.witnesses], knownK = [...S.ev.filter(e => e.type === 'trace' && !e.planted).map(e => e.kind), ...H.filter(h => h.k === 'brush').map(h => h.kind)];
    if (used) { const r = used.split(':')[0]; opts.push(() => ({ fact: { k: 'stash', room: r }, text: `Somebody has been hiding things in the ${M.rooms[r].name} tonight. I heard a drawer, and then a door.` })); }
    const w = rng.pick(Object.keys(WEAPONS).filter(w => w !== C.weapon && !S.cleared['w:' + w])); if (w && !S.ev.some(e => e.type === 'used')) opts.push(() => F('cleanw', 'cleanw', { w: WEAPONS[w].name }, { w }));
    const calm = rng.pick(M.roomIds.filter(r => r !== C.scene && r !== C.decoys.scuff && !S.cleared['r:' + r] && !all.some(p => C.loc[p][C.T] === r))); if (calm && !S.sceneKnown) opts.push(() => F('calm', 'calm', { r: M.rooms[calm].name }, { room: calm }));
    const kind = C.traceKinds.find(k => !knownK.includes(k)); if (kind) { const v = C.traits[C.killer][kind], x = () => F('brush', kind, { v }, { kind, val: v }); opts.push(x, x); }
    const dull = rng.pick(C.suspects.filter(s => s !== id && !Object.keys(Engine.motiveClaims(G, s)).length)); if (dull) opts.push(() => ({ gossip: dull, m: C.motives[dull], text: motiveText(C.motives[dull], P(dull), P(C.victim), rng) }));
    return opts.length ? rng.pick(opts)() : null;
  },
  tell(G, id, lead) {
    const f = Engine.insight(G, id), N = P(id); if (!f) return null;
    if (f.gossip) return Engine.add(G, { type: 'gossip', icon: 'talk', who: id, about: f.gossip, m: f.m, title: `${N} on ${P(f.gossip)}`, text: `${lead} "${f.text}"` });
    return Engine.add(G, { type: 'told', icon: 'eye', who: id, fact: f.fact, said: f.text, title: `${N} opens up`, text: `${lead} "${f.text}"` });
  },

  // ---- friends and rivals ----
  coverTip(G, who) { const { S, C } = G, t = S.tips[who], f = C.friends[who]; if (!f || !t.pair.includes(f)) return; const o = t.pair.find(i => i !== f); t.full = { pair: t.pair, text: t.text }; t.pair = [o]; t.text = `I saw ${P(o)} near the ${G.M.rooms[t.room].name} at about ${Engine.clock(t.turn)}. There was somebody else too. I would rather not say who.`; },
  ask3(G, id, q) {
    const { S, C } = G, f = C.friends[id], g = C.gossip[id];
    if (q === 'g' && f && g.who === f && !S.hush[id + 'g'] ) { S.hush[id + 'g'] = 1; return Engine.add(G, { type: 'cover', icon: 'talk', who: id, about: f, title: `${P(id)} is protecting ${P(f)}`, text: COVER[Math.floor(hashText(S.opt.seed, id, 71) * COVER.length)](P(f)) }); }
    if (q === 's') { const t = S.tips[id]; if (t.grief) { delete S.tips[id]; delete S.asked[id].s; return Engine.tell(G, id, `${P(t.grief)} was a friend of ${P(id)}.`) || Engine.add(G, { type: 'talked', icon: 'talk', who: id, title: `${P(id)} is grieving`, text: `"${P(t.grief)} was my friend. Find who did it. Please."` }); } if (t.full) S.hush[id + 's'] = { ...t.full, turn: t.turn, room: t.room }; }
    return null;
  },
  hushed: (G, id) => G.v3 ? G.S.hush[id + 's'] && G.S.hush[id + 's'] !== 2 ? 's' : G.S.hush[id + 'g'] === 1 ? 'g' : null : null,
  // Lean on somebody who is protecting a friend.
  press(G, id) {
    const { S, C } = G, k = Engine.hushed(G, id); Engine.pay(G, 1); const h = S.hush[id + k]; S.hush[id + k] = 2;
    if (k === 's') return Engine.add(G, { type: 'sight', icon: 'eye', who: id, pair: h.pair, at: h.turn, room: h.room, title: `${P(id)} saw two people`, text: `"All right. ${h.text}"` });
    return Engine.add(G, { type: 'gossip', icon: 'talk', who: id, about: C.gossip[id].who, m: C.gossip[id].m, title: `${P(id)} on ${P(C.gossip[id].who)}`, text: `"You did not hear it from me. ${C.gossip[id].text}"` });
  },
  // What somebody said about the others, as the player heard it.
  gossipLine(G, id) { const e = G.S.ev.filter(e => e.who === id && (e.type === 'gossip' || e.type === 'cover')).pop(); return G.v3 && e ? e.type === 'cover' || G.S.hush[id + 'g'] === 2 ? e.text : '"' + G.C.gossip[id].text + '"' : '"' + G.C.gossip[id].text + '"'; },
  grieve(G, b) { const { S, C } = G, f = C.friends[b.id], n = f && S.npcs[f]; if (!n || !n.alive) return; S.grief[f] = b.id; if (f !== C.killer && !S.tips[f]) S.tips[f] = { grief: b.id }; },

  // ---- showing evidence ----
  exhibits(G) {
    const { S, C, M } = G, out = [], has = {}, put = (key, icon, title, x = {}) => { if (!has[key]) { has[key] = 1; out.push({ key, icon, title, ...x }); } };
    for (const e of S.ev) {
      if (e.type === 'used') put('w', e.w, 'the ' + WEAPONS[e.w].name, { w: e.w });
      else if (e.type === 'trace') put((e.planted ? 'p:' : 't:') + e.kind, e.kind, 'the trace: ' + TRAITS[e.kind].show(e.val), { kind: e.kind, val: e.val });
      else if (e.type === 'sign') put('g:' + e.room, e.icon, 'the signs in the ' + M.rooms[e.room].name, { room: e.room });
      else if (e.type === 'bribe') put('b', 'cash', 'the envelope of cash');
      else if (e.type === 'sight') for (const p of e.pair) put('s:' + p + ':' + e.at, 'eye', `the sighting near the ${M.rooms[e.room].name}`, { only: p });
    }
    for (const s of C.suspects) { const c = Object.keys(Engine.motiveClaims(G, s)); if (c.length) put('m:' + s, 'doc', `what you heard about ${P(s)}`, { who: s, claims: c, sub: c.map(m => MOTIVES[m].label.toLowerCase()).join(', ') }); }
    return out;
  },
  exhibitsFor: (G, id) => Engine.exhibits(G).filter(x => (!x.only || x.only === id) && !(G.S.shown[id] || {})[x.key]),
  patience: (G, id) => PATIENCE - (G.S.pat[id] || 0),
  isMad: (G, id) => G.v3 && G.S.mad[id] > G.S.turn,
  canShow(G, id) { return !Engine.isMad(G, id) && (!G.C.suspects.includes(id) || Engine.patience(G, id) > 0) && Engine.exhibitsFor(G, id).length > 0; },
  // Pressure on a suspect. Returns the event when they crack.
  strain(G, id) {
    const { S, C, M, rng } = G, t = temperOf(id); if (S.broke[id]) return null; S.heat[id] = (S.heat[id] || 0) + 1;
    if (S.heat[id] < (G.v4 && t === 'proud' ? TUNE.proudNeed : TEMPERS[t].need)) { if (t === 'proud' && (G.v4 ? rng.chance(TUNE.proudSulk) : S.heat[id] === 2)) S.mad[id] = S.turn + (G.v4 ? 1 : 3); return null; }
    S.broke[id] = 1; const N = P(id), l = C.liars[id];
    if (id === C.killer) { S.slipRoom = C.scene; Engine.mark(G, 'r:' + C.scene, 'yes'); return Engine.add(G, { type: 'slip', icon: 'talk', who: id, solid: 1, where: C.scene, title: N + ' slips up', text: SLIP[t](M.rooms[C.scene].name) }); }
    if (l && !S.cleared['s:' + id]) { S.cleared['s:' + id] = 'confessed'; Engine.mark(G, 's:' + id, 'no'); return Engine.add(G, { type: 'confess', icon: 'talk', who: id, solid: 1, title: N + ' cracks', text: factText('confess', { r: M.rooms[l.room].name, did: l.secret.did }, rng) + ' The details check out.' }); }
    return Engine.tell(G, id, `"Enough! There is something I did not tell you."`);
  },
  // The first thing you show somebody is free. After that it costs as much as a question.
  showCost: (G, id) => Object.keys(G.S.shown[id] || {}).length ? Engine.askCost(G, id) : 0,
  // Put one piece of evidence in front of somebody. Returns { text, mood, e }.
  show(G, id, key) {
    const { S, C, M, rng } = G, x = Engine.exhibits(G).find(x => x.key === key), N = P(id), sus = C.suspects.includes(id), k = key[0], pick = a => rng.pick(a);
    Engine.pay(G, Engine.showCost(G, id)); (S.shown[id] || (S.shown[id] = {}))[key] = 1; if (!S.asked[id]) S.asked[id] = {};
    const done = (text, mood, e) => { if (!e) e = Engine.add(G, { type: 'react', icon: x.icon, who: id, title: `${N} and ${x.title}`, text }); return { text, mood, e }; };
    // facts first: some people simply know something about what you are holding
    if (k === 'w' && C.held.by.includes(id)) { const [a, b] = C.held.pair; const text = `"I know that one. Earlier tonight I saw it near ${P(a)} and ${P(b)}. One of them was holding it."`; return done(text, 'calm', Engine.add(G, { type: 'held', icon: x.w, who: id, pair: C.held.pair, w: x.w, title: `${N} saw who had it`, text })); }
    if (k === 'b' && id === C.accomplice) { S.void = id; const text = `${N} stares at the envelope for a long time. "Fine. ${P(C.killer)} gave me that. I was to say we were together. We were not."`; return done(text, 'flinch', Engine.add(G, { type: 'sold', icon: 'cash', who: id, about: C.killer, solid: 1, title: `${N} sold an alibi`, text })); }
    if (k === 'g') { const o = C.odd[id]; if (id !== C.killer && ['mess', 'alive'].includes(o.k) && o.room === x.room && !S.asked[id].o) { S.asked[id].o = 1; const text = '"' + o.text + '"'; return done(text, 'calm', Engine.add(G, { type: 'odd', icon: 'eye', who: id, fact: o.k, title: N + ' can explain that', text: o.text })); } }
    if (k === 'm' && x.who !== id) {
      const g = C.gossip[id], f = P(x.who); if (C.friends[id] === x.who) return done(`"Leave ${f} out of this. I would trust ${f} with my life."`, 'calm');
      if (g.who === x.who && !(S.asked[id].g) && !g.lie) { S.asked[id].g = 1; return done(`"${g.text}"`, 'calm', Engine.add(G, { type: 'gossip', icon: 'talk', who: id, about: g.who, m: g.m, title: `${N} on ${f}`, text: g.text })); }
      if (C.rivals[id] === x.who) return done(`"I told you to look at ${f}. Nobody listens to me."`, 'calm');
      if (!sus) return done(pick(SAY3.mo[temperOf(id)]), 'calm');
    }
    if (!sus) {
      if (k === 'w') return done(`"I never saw anybody use it. It belongs in the ${M.rooms[C.home[x.w]].name}."`, 'calm');
      if (k === 'p') return done('"Somebody put that there on purpose. Things do not fall that neatly."', 'calm');
      if (k === 't') { const fit = C.suspects.filter(s => C.traits[s][x.kind] === x.val); return done(`"Let me think. That would fit ${listNames(fit)}. Nobody else."`, 'calm', Engine.add(G, { type: 'fits', icon: x.kind, who: id, kind: x.kind, val: x.val, fit, title: `${N} knows who that fits`, text: `${cap1(TRAITS[x.kind].show(x.val))}: ${listNames(fit)}, and nobody else.` })); }
      return done(k === 'g' ? '"I heard nothing from in there. Sorry."' : k === 'b' ? '"That is not mine. I wish it were."' : pick(SAY3.mo[temperOf(id)]), 'calm');
    }
    // a suspect: what they say, and what their face does
    const t = temperOf(id), guilty = id === C.killer, fits = x.kind && C.traits[id][x.kind] === x.val, liar = C.liars[id] && !S.cleared['s:' + id], mine = k === 'm' && x.who === id, truth = mine && x.claims.includes(C.motives[id]);
    const hit = k === 'w' ? guilty || liar : k === 't' ? guilty || (fits && t === 'nervous') : k === 'p' ? id === C.patsy : k === 'g' ? guilty && x.room === C.scene : k === 's' ? guilty || t === 'nervous' : k === 'b' ? guilty : mine && truth;
    const line = k === 'm' ? mine ? truth && !guilty ? 'ma' : 'md' : 'mo' : k === 't' || k === 'p' ? fits ? 't1' : 't0' : k;
    S.pat[id] = (S.pat[id] || 0) + 1; const looks = hit || rng.chance(TEMPERS[t].bluff), text = pick(SAY3[line][t]) + ' ' + pick(REACT[t][looks ? 'hit' : 'calm']), mood = looks ? { nervous: 'flinch', proud: 'anger', cool: 'calm' }[t] : 'calm';
    let e = null; if (mine && truth && !guilty) e = Engine.add(G, { type: 'admit', icon: 'talk', who: id, solid: 1, title: `${N} admits it`, text: `${MOTIVES[C.motives[id]].label}. ` + text });
    else if (mine) e = Engine.add(G, { type: 'deny', icon: 'talk', who: id, claims: x.claims, title: `${N} denies it`, text: `You asked about: ${x.sub}. ` + text });
    const r = done(text, mood, e); if (hit) { const c = Engine.strain(G, id); if (c) return { text: text + ' Then something gives. ' + c.text, mood: 'flinch', e: c, crack: 1 }; if (Engine.isMad(G, id)) { r.text += ` ${N} turns away. "We are done talking."`; r.mad = 1; } } return r;
  },

  // ---- one rule per theme ----
  // Twenties: the operator says who picked up where at the hour of the murder.
  canRing: G => G.v3 && G.S.calls > 0 && G.S.ev.some(e => e.type === 'time') && Engine.here(G) === 'hub',
  ring(G, room) {
    const { S, C, M } = G, all = [...C.suspects, ...C.witnesses], who = room === C.scene ? [] : all.filter(p => C.loc[p][C.T] === room), sus = who.filter(p => C.suspects.includes(p)), gone = C.suspects.filter(s => S.asked[s] && S.asked[s].w && C.claim[s][C.T] === room && !who.includes(s)), R = M.rooms[room].name, at = cap1(SLOT_WORDS[C.T]);
    Engine.pay(G, 1); S.calls--; for (const s of sus) Engine.exclude(G, 's:' + s, 'line');
    return Engine.add(G, { type: 'line', icon: 'phone', solid: 1, at: room, names: who, gone, title: `The exchange: ${R}`, text: (who.length ? `${at}: ${listNames(who)} picked up in the ${R}.` + (sus.length ? ` So ${sus.length > 1 ? 'they were' : P(sus[0]) + ' was'} not at the murder.` : '') : `${at}: the ${R} rang and rang. Nobody picked up.`) + (gone.length ? ` But ${listNames(gone)} claimed to be there.` : '') });
  },
  // Cyberpunk: watch a room from anywhere.
  hack(G, room) { const S = G.S; Engine.pay(G, 1); S.hacks--; S.cams.push(room); Engine.look(G); },
  onCam(G, say, room, dead) {
    const { S, C, M, rng } = G, got = S.ev.filter(e => e.type === 'trace').map(e => e.kind), kinds = Object.keys(TRAITS).filter(q => !got.includes(q)), kind = rng.pick(kinds.length ? kinds : Object.keys(TRAITS)), v = C.traits[C.killer][kind], R = M.rooms[room].name;
    const e = Engine.add(G, { type: 'trace', icon: kind, kind, val: v, solid: 1, room, title: 'Caught on camera: ' + TRAITS[kind].show(v), text: `The feed from the ${R} shows a figure with its back to the lens. One thing is clear: ${TRAITS[kind].show(v)}. Then the camera is smashed.` }); say('cam', e.title, e.text);
    if (dead) { const b = S.bodies[S.bodies.length - 1]; b.found = 1; Engine.logDeath(G, b); } S.fresh = null; S.cams = S.cams.filter(r => r !== room);
    const k = S.npcs[C.killer]; if (k.was) S.seenAt[C.killer] = k.was; else delete S.seenAt[C.killer];   // the map must not name them
  },
  // Medieval: everybody in the hall takes a side.
  votes(G, s, proof) {
    const { S, C } = G; return Object.keys(S.npcs).filter(id => id !== s && S.npcs[id].alive).map(id => {
      const n = Object.keys(S.asked[id] || {}).filter(q => 'wogcp'.includes(q)).length + Object.keys(S.shown[id] || {}).length, sure = proof >= (G.v4 ? TUNE.crowd.friend : 4);
      if (C.friends[id] === s) return { id, v: sure, why: 'friend' }; if (C.rivals[id] === s) return { id, v: true, why: 'rival' };
      if (S.wrong.some(w => w[0] === id)) return { id, v: sure, why: 'accused' }; if (Engine.isMad(G, id)) return { id, v: false, why: 'mad' };
      if (G.v4) return n >= 3 ? { id, v: proof >= TUNE.crowd.knows, why: 'trust' } : { id, v: proof >= (n ? TUNE.crowd.met : TUNE.crowd.never), why: n ? 'met' : 'stranger' };
      return n >= 2 ? { id, v: proof >= 2, why: 'trust' } : { id, v: proof >= 3.5, why: 'stranger' };
    });
  },

  // ---- the finale ----
  TOPICS: ['what', 'where', 'why', 'who', 'who2'],
  // Everything you could hold up, and how much it helps on each question: 1 good, .5 weak, below 0 it backfires.
  proofs(G, p) {
    const { S, C, M } = G, out = [], put = (icon, title, text, worth, id) => out.push({ i: out.length, id, icon, title, text, worth }), grp = WEAPONS[p.w].group, T = C.T;
    for (const e of S.ev) {
      const w = {}; if (e.type === 'used') w.what = e.w === p.w ? 1 : -1; if (e.type === 'wound') w.what = e.group === grp ? .5 : -1; if (e.type === 'held') { w.who = e.pair.includes(p.s) ? 1 : -1; if (e.w === p.w) w.what = .5; }
      if (e.type === 'scene') w.where = e.room === p.r ? 1 : -1; if (e.type === 'sign') w.where = S.sceneKnown === e.room ? e.room === p.r ? 1 : -1 : e.room === p.r ? .5 : 0; if (e.type === 'residue') w.where = M.rooms[p.r].res === e.res ? .5 : -1;
      if (e.type === 'trace') w.who = e.planted ? 0 : C.traits[p.s][e.kind] === e.val ? 1 : -1; if (e.type === 'slip') { w.who = e.who === p.s ? 1 : -1; w.where = e.where === p.r ? 1 : -1; } if (e.type === 'sold') w.who = e.about === p.s ? 1 : -1; if (e.type === 'sight') w.who = e.pair.includes(p.s) ? .5 : 0;
      if (e.type === 'line') w.who = e.gone.includes(p.s) ? 1 : e.names.includes(p.s) ? -1 : 0; if (['motive', 'admit'].includes(e.type)) w.why = e.who === p.s && C.motives[p.s] === p.m ? 1 : 0; if (e.type === 'over') w.why = e.about === p.s && C.motives[p.s] === p.m ? 1 : 0;
      if (e.type === 'odd' || e.type === 'told') { const f = e.type === 'odd' ? C.odd[e.who] : e.fact; if (f.k === 'brush') w.who = C.traits[p.s][f.kind] === f.val ? 1 : -1; if (f.k === 'missing') w.what = f.w === p.w ? .5 : -1; if (f.k === 'cleanw' && f.w === p.w) w.what = -1; if (f.k === 'noise') w.where = M.rooms[p.r].zone === f.zone ? .5 : -1; if (f.k === 'calm' && f.room === p.r) w.where = -1; }
      if (Object.keys(w).length) put(e.icon, e.title, e.text, w, e.id);
    }
    for (const m of Object.keys(Engine.motiveClaims(G, p.s))) { const by = Engine.motiveClaims(G, p.s)[m].by; if (by.length) put('talk', `${listNames(by)} on ${P(p.s)}`, MOTIVES[m].talk(P(p.s), P(C.victim)), { why: m === p.m ? by.length > 1 ? 1 : .5 : -1 }); }
    const a = S.ev.some(e => e.type === 'time') && checkAlibi(C, S.asked, p.s, T), bought = S.ev.some(e => e.type === 'sold' && e.about === p.s);
    if (a) put('watch', `${P(p.s)}'s alibi for ${SLOTS[T]}`, a.state === 'ok' && !bought ? `${P(a.by)} confirms it.` : a.state === 'clash' ? `${P(a.by)} says it is not true.` : 'Nobody can confirm it.', { who: a.state === 'ok' && !bought ? -1 : a.state === 'clash' ? 1 : .5 });
    return out;
  },
  // Up to six things to choose from in one round: what helps, and a few that do not.
  hand(G, list, topic, spent) {
    const key = topic.slice(0, 3) === 'who' ? 'who' : topic, w = x => x.worth[key] || 0, left = list.filter(x => !spent.includes(x.i)), good = left.filter(x => w(x) > 0).sort((a, b) => w(b) - w(a)).slice(0, 4), rest = left.filter(x => !good.includes(x)), r = k => hashText(G.S.opt.seed, topic, k);
    return [...good, ...rest.sort((a, b) => r(a.i) - r(b.i)).slice(0, 6 - good.length)].sort((a, b) => r(a.i + 90) - r(b.i + 90)).map(x => ({ ...x, w: w(x) }));
  },
  isRight: (G, p) => p.s === G.C.killer && p.w === G.C.weapon && p.r === G.C.scene && p.m === G.C.motives[G.C.killer],
  // The rounds are over. Right with good proof wins, right with thin proof means a chase, wrong costs an accusation.
  judge(G, p, proof) {
    const S = G.S; S.proof = proof; if (!Engine.isRight(G, p)) return Engine.accuse(G, p.s, p.w, p.r, p.m);
    if (proof >= G.L.need) return Engine.accuse(G, p.s, p.w, p.r, p.m);
    const used = Object.keys(G.C.spots).find(s => G.C.spots[s].k === 'used'), hide = used ? used.split(':')[0] : G.C.hide, r = G.rng; S.run = { p, tries: G.L.chases, hide, rooms: r.shuffle([hide, ...r.shuffle(G.M.roomIds.filter(x => x !== hide)).slice(0, 2)]) }; return { right: true, runs: true };
  },
  chase(G, room) {
    const S = G.S, R = S.run; if (room === R.hide) { S.ran = 1; S.run = null; return { caught: true, ...Engine.accuse(G, R.p.s, R.p.w, R.p.r, R.p.m) }; }
    R.rooms = R.rooms.filter(x => x !== room); if (--R.tries > 0) return { caught: false, again: true }; S.run = null; S.over = { win: 0, why: 'ran', score: 0 }; return { caught: false };
  },

  // ---- time moves when you do ----
  // A turn is ten minutes, counted here as 120 units. A step takes 6, a question or a search 24.
  now: G => { const m = G.S.turn * 10 + (G.flow ? Math.floor(G.S.clk / 12) : 0); return THEME.tx.clock(Math.floor(m / 60), String(m % 60).padStart(2, '0')); },
  left: G => { const m = (G.S.max - G.S.turn) * 10 - Math.floor((G.S.clk || 0) / 12); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min left` : `${m} min left`; },
  // Let the time run that the last thing cost. hold: somebody who stands still because you are talking to them.
  settle(G, hold) {
    const S = G.S, out = { moves: [], events: [], found: [] }; if (!G.flow) return out; S.acts = S.steps = 99;
    while (S.due > 0 && !S.over) {
      S.due--; S.clk++; if (S.clk % 8 === 0) Engine.flowStep(G, out, hold, false); if (S.clk % 6 === 0) Engine.flowStep(G, out, hold, true);
      if (S.clk >= 120) { S.clk = 0; const o = Engine.endTurn(G); out.events.push(...o.events); out.found.push(...(o.found || [])); }
    }
    return out;
  },
  flowPlan(G, gather) {
    const { S, M, rng } = G, stay = new Set([M.at(...S.pos)]), ids = Object.keys(S.npcs).filter(id => S.npcs[id].alive); for (const b of S.bodies) stay.add(M.at(b.x, b.y)); for (const id of ids) { const n = S.npcs[id]; if (!n.goal) stay.add(M.at(n.x, n.y)); }
    for (const id of rng.shuffle(ids)) {
      const n = S.npcs[id], here = Engine.roomAt(G, n.x, n.y); if (gather) { n.goal = Engine.freeTile(G, 'hub', stay); n.wait = 2; stay.add(M.at(...n.goal)); delete G.routes[id]; }
      if (!n.goal && !Engine.chooseGoal(G, id, n, here, ids, stay)) continue; if (!G.routes[id]) Engine.route(G, id);
    }
  },
  route(G, id) { const n = G.S.npcs[id], p = n.goal && Engine.path(G, [n.x, n.y], n.goal); if (p) return G.routes[id] = p; n.goal = null; n.wait = 1; delete G.routes[id]; return null; },
  // One tile for everybody who is on their way somewhere.
  flowStep(G, out, hold, fast) {
    const { S, M, C, rng } = G, mine = (x, y) => x === S.pos[0] && y === S.pos[1];
    for (const id in S.npcs) {
      const n = S.npcs[id]; if (!n.alive || !n.goal || id === hold) continue; const quick = id === C.killer && (S.turn >= S.nextKill || S.turn >= S.nextPlot) && !Engine.canSee(G, n.x, n.y); if (quick !== fast) continue;
      const r = G.routes[id] || Engine.route(G, id); if (!r) continue;
      if (r.length) {
        let k = 0; const taken = ([x, y]) => mine(x, y) || Engine.npcAt(G, x, y, id); while (k < r.length && k < 3 && taken(r[k])) k++;
        if (k === r.length) { const here = Engine.roomAt(G, ...r[r.length - 1]), full = new Set(Object.values(S.npcs).filter(o => o.alive).map(o => M.at(o.x, o.y)).concat(M.at(...S.pos))); if (M.free[here]) n.goal = Engine.freeTile(G, here, full); else n.goal = null; delete G.routes[id]; continue; } // somebody took the spot
        if (k && (k === 3 || r.slice(0, k).some(t => mine(...t))) && (n.blk = (n.blk || 0) + 1) < 6) continue; if (k === 3) { if (mine(...r[0])) { n.goal = null; n.wait = 0; delete G.routes[id]; continue; } k = 0; } n.blk = 0;
        const from = [n.x, n.y], go = r.splice(0, k + 1), [x, y] = go[go.length - 1], [px, py] = go[go.length - 2] || from; if (M.D.prints) for (const b of go) if (M.out[M.at(...b)]) S.prints.push([b[0], b[1], S.turn, id, x > px ? 'r' : x < px ? 'l' : y > py ? 'd' : 'u']);
        n.face = x > px ? 'r' : x < px ? 'l' : y > py ? 'd' : 'u'; n.x = x; n.y = y; out.moves.push([id, from, ...go]); if (Engine.canSee(G, x, y)) S.seenAt[id] = { room: Engine.roomAt(G, x, y), turn: S.turn };
      }
      if (!r.length) { n.goal = null; delete G.routes[id]; if (n.face === 'u') n.face = 'd'; n.wait = Engine.tw(G, 'restless') ? rng.int(2) : 1 + rng.int(4); }
    }
  },
  // Squeeze past somebody who is in the way: you trade places.
  swap(G, old) { const { S } = G, id = Engine.npcAt(G, ...S.pos); if (!id) return; const n = S.npcs[id]; n.x = old[0]; n.y = old[1]; delete G.routes[id]; },
  // The same words, but in minutes.
  tt(G, s) {
    if (!s || !(G === true || G.flow)) return s;
    return s.replace(/Three turns of this\./g, 'It could last half an hour.').replace(/You lose a turn\./g, 'You lose ten minutes.').replace(/Five fewer turns\./g, 'You get 50 minutes less.').replace(/\+1 action for the next 4 turns\./g, 'Searching and asking take half as long for 40 minutes.').replace(/ ?\+1 action\./g, ' You win back two minutes.').replace(/22 steps a turn instead of 18\./g, 'Walking takes you less time.').replace(/almost every turn/g, 'all the time')
      .replace(/(\d+) turns? left/g, (m, n) => n * 10 + ' minutes left').replace(/(\d+) turns?/g, (m, n) => n * 10 >= 120 ? Math.floor(n / 6) + ' hours' + (n % 6 ? ` ${n % 6 * 10} minutes` : '') : n * 10 + ' minutes');
  }
});

// The finale: everyone is called together, the accused argues back, and you answer with proof. The rules are in rules3.js.
const Finale = {
  meter(q, need) { const d = el('div', 'proof'); d.setAttribute('aria-label', `Proof ${q} of 5`); for (let i = 0; i < 5; i++) { const p = el('i', q >= i + 1 ? 'on' : q > i ? 'half' : ''); if (i + 1 === need) p.classList.add('need'); d.append(p); } d.append(el('small', '', `Proof ${q} of 5. ${q >= need ? 'Enough to hold them.' : `They need to see ${need}.`}`)); return d; },
  // Stand everybody in a ring around the accused.
  stage(G, s) {
    const { S, M } = G, r = M.rooms.hub.r, c = [r[0] + r[2] / 2 - .5, r[1] + r[3] / 2 - .5], far = (a, b) => Math.hypot((a[0] - b[0]) * .8, a[1] - b[1]), tiles = M.free.hub.slice().sort((a, b) => far(a, c) - far(b, c)), at = tiles[0], used = [at], ids = [S.opt.me, ...Object.keys(S.npcs).filter(id => id !== s && S.npcs[id].alive)], actors = [{ id: s, x: at[0], y: at[1], dir: 'd' }];
    const me = tiles.filter(t => t[0] === at[0] && t[1] > at[1] + 1)[0] || tiles.find(t => far(t, at) >= 2); used.push(me); actors.push({ id: ids.shift(), x: me[0], y: me[1], dir: 'u' });
    for (const id of ids) { const t = tiles.find(t => used.every((u, i) => Math.abs(u[0] - t[0]) + Math.abs(u[1] - t[1]) >= (i ? 2 : 3))) || tiles.find(t => !used.some(u => u[0] === t[0] && u[1] === t[1])); if (!t) continue; used.push(t); const dx = at[0] - t[0], dy = at[1] - t[1]; actors.push({ id, x: t[0], y: t[1], dir: Math.abs(dx) > Math.abs(dy) ? dx > 0 ? 'r' : 'l' : dy > 0 ? 'd' : 'u' }); }
    const seen = innerHeight * .34 - $('top').offsetHeight; View.scene = { room: 'hub', actors, only: s, at: { x: at[0], y: at[1] + Math.max(0, (View.h - seen) / 2 / View.zoom / 16) } }; View.drag = { x: 0, y: 0 }; View.snap(); return actors;
  },
  say(id, text, mood) { const w = el('div', 'who small'), t = el('div'); w.style.setProperty('--c', shade(PEOPLE[id].color, .55)); w.append(moodPic(id, mood)); t.append(el('h2', '', PEOPLE[id].name), el('div', 'say', text)); w.append(t); return w; },
  async run(p) {
    const G = App.G, { S, C, M } = G, N = P(p.s), t = temperOf(p.s), need = G.L.need, words = { w: WEAPONS[p.w].name, r: M.rooms[p.r].name }, one = a => a[Math.random() * a.length | 0], cls = 'stagey', done = () => { View.scene = null; View.snap(); };
    this.stage(G, p.s); Sound.play('gong');
    const go = await App.open([this.say(p.s, `Everyone is in the ${M.D.hubName}. ${N} is standing in the middle, and nobody is talking.`), el('p', '', `${N} will answer back five times. Each time, pick the proof that fits. ${need} points of proof and they have nowhere to go.` + (THEME.rule.k === 'crowd' ? ' Then the crowd votes.' : '')), App.acts(App.btn('Begin', () => App.close('go'), 'red'), App.btn('Not yet', () => App.close()))], { cls, clear: true, kind: 'finale', closable: false });
    if (go !== 'go') return done();
    const list = Engine.proofs(G, p), spent = []; let q = 0;
    for (const [i, topic] of Engine.TOPICS.entries()) {
      const hand = Engine.hand(G, list, topic, spent), L = el('div', 'hand'), ask = { what: 'Prove the weapon.', where: 'Prove the room.', why: 'Prove the reason.', who: 'What points to them?', who2: 'What else points to them?' }[topic];
      for (const x of hand) { const b = el('button', 'proofcard'); b.type = 'button'; b.append(pic(icon(x.icon === 'phone' ? THEME.tx.callIcon : x.icon)), el('span', '', `<b>${x.title}</b><small>${x.text}</small>`)); b.onclick = () => App.close(x); L.append(b); }
      const x = await App.open([this.meter(q, need), this.say(p.s, FIN[topic][t](words)), el('h3', '', `${i + 1} of 5. ${ask}`), L, App.acts(App.btn('I have nothing for that', () => App.close(null)))], { cls, clear: true, kind: 'finale', closable: false });
      const w = x ? x.w : 0, how = w >= 1 ? 'good' : w > 0 ? 'weak' : 'bad'; if (x) spent.push(x.i); q = Math.max(0, q + w); Sound.play(w >= 1 ? 'big' : w > 0 ? 'clue' : 'none');
      await App.open([this.meter(q, need), this.say(p.s, x ? one(FINSAY[how][t]) : { nervous: '"See? Nothing! You have nothing!"', proud: '"Silence. How telling."', cool: '"Then let us move on."' }[t], how === 'good' ? t === 'proud' ? 'anger' : 'flinch' : ''), el('p', '', (x ? one(FINSAY.crowd[how]) : 'People start to whisper.') + (w < 0 ? ' That one worked against you.' : '')), App.acts(App.btn(i < 4 ? 'Next' : THEME.rule.k === 'crowd' ? 'Call the vote' : 'Name them', () => App.close(), 'red'))], { cls, clear: true, kind: 'finale', closable: false });
    }
    if (THEME.rule.k === 'crowd') {
      const v = Engine.votes(G, p.s, q), yes = v.filter(x => x.v).length, win = yes * 2 > v.length; q = Math.max(0, q + (win ? 1 : -1)); S.crowd = win ? 1 : 0; const F = el('div', 'six votes'), why = { friend: 'friend', rival: 'rival', accused: 'you accused them', mad: 'angry with you', trust: 'trusts you', met: 'has talked to you', stranger: G.v4 ? 'does not know you' : 'hardly knows you' };
      for (const x of v) { const f = el('figure', x.v ? 'yes' : 'no'); f.style.setProperty('--c', shade(PEOPLE[x.id].color, .55)); f.append(facePic(x.id), el('span', '', `${x.v ? '\u2713' : '\u2717'} ${P(x.id)}<small>${['trust', 'met'].includes(x.why) && !x.v ? 'not convinced' : why[x.why]}</small>`)); F.append(f); }
      Sound.play(win ? 'big' : 'lose'); await App.open([el('h2', '', win ? 'The crowd is with you' : 'The crowd is not with you'), el('p', '', `${yes} of ${v.length} raise a hand for you. ${win ? 'One more point of proof.' : 'One point of proof lost.'}`), F, this.meter(Math.min(5, q), need), App.acts(App.btn('Name them', () => App.close(), 'red'))], { cls, clear: true, kind: 'finale', closable: false });
    }
    q = Math.min(5, q); const r = Engine.judge(G, p, q); App.refresh();
    if (r.runs) return this.chase(G, p.s);
    if (r.right) { Sound.play('win'); await App.open([this.say(p.s, CONFESS[C.motives[C.killer]], 'flinch'), el('p', '', 'Nobody in the room says a word. It is over.'), App.acts(App.btn('Take them away', () => App.close(), 'red'))], { cls, clear: true, kind: 'finale', closable: false }); return App.finish(); }
    done(); Sound.play('lose'); await App.card({ pic: facePic(p.s), color: shade(CAST[p.s].color, .55), title: 'The room falls silent', text: `Something does not add up. ${r.hits} of your 4 answers ${r.hits === 1 ? 'was' : 'were'} right.`, extra: S.over ? 'That was your last accusation.' : `${S.acc} accusation${S.acc > 1 ? 's' : ''} left. Think it over.` }); if (S.over) return App.finish();
  },
  async chase(G, id) {
    const { S, M } = G, N = P(id), cls = 'stagey'; Sound.play('bad'); View.flash = .5; View.flashC = '#d8404a'; if (View.scene) View.scene.actors = View.scene.actors.filter(a => a.id !== id); let first = true;
    while (S.run) {
      const b = el('div', 'grid3 big'); for (const r of S.run.rooms) { const x = el('button', 'opt', M.rooms[r].name); x.type = 'button'; x.onclick = () => App.close(r); b.append(x); }
      const room = await App.open([this.say(id, first ? `${N} has seen how thin your proof is. A chair goes over, a door slams, and ${N} is gone.` : `Empty. You hear running feet somewhere else. One more try.`, 'anger'), el('p', '', `Where do you cut them off? People run to a place they trust. Think about where the ${WEAPONS[G.C.weapon].name} was hidden.`), b], { cls, clear: true, kind: 'finale', closable: false }); first = false;
      const c = Engine.chase(G, room); if (c.caught) { Sound.play('win'); await App.card({ icon: 'foot', title: 'Got them!', text: `${N} runs into the ${M.rooms[room].name}, straight into you. That is as good as a confession.` }); } else if (!c.again) { Sound.play('lose'); await App.card({ icon: 'foot', title: `${N} is gone`, text: `The ${M.rooms[room].name} is empty. You had the right name, but not enough proof to hold them.` }); }
    }
    return App.finish();
  }
};

// The detective's record: rank, badges, unlocked twists and a list of past cases. Kept in the browser.
const RANKS = [['Rookie', 0], ['Gumshoe', 2000], ['Sleuth', 6000], ['Private Eye', 13000], ['Detective', 24000], ['Chief Detective', 40000], ['Master Detective', 60000]];
const themeOf = G => MAPS[G.S.opt.map].theme;
// Each badge: icon, name, how to get it, and a test that runs when a case is solved. r is the record so far.
const BADGES = {
  first: ['gavel', 'Case closed', 'Solve a case.', () => true],
  airtight: ['doc', 'Airtight', 'Win the finale with 5 points of proof.', G => G.S.proof >= 5],
  bodies: ['wound', 'No more bodies', 'Solve a case with all six witnesses alive.', G => G.C.witnesses.every(w => G.S.npcs[w].alive)],
  quick: ['watch', 'Home before dawn', 'Solve a case with rank S.', G => G.S.over.score.rank === 'S'],
  legend: ['moon', 'Living legend', 'Solve a case on Legend.', G => G.S.opt.diff === 'hard'],
  chase: ['foot', 'Cut off', 'Catch a killer who makes a run for it.', G => !!G.S.ran],
  slip: ['talk', 'You never said that', 'Make the killer slip up, then win.', G => G.S.ev.some(e => e.type === 'slip')],
  tracks: ['shoe', 'Hot on their heels', 'Find fresh tracks, then win.', G => G.S.ev.some(e => /^Fresh tracks/.test(e.title))],
  struck: ['hand', 'Harder than I look', 'Win after being struck in the dark.', G => !!G.S.attacked],
  classic: ['phone', 'Roaring', 'Solve a case in the Twenties.', G => themeOf(G) === 'classic'],
  medieval: ['lantern', 'By torchlight', 'Solve a case in the Middle Ages.', G => themeOf(G) === 'medieval'],
  cyber: ['eye', 'Neon noir', 'Solve a cyberpunk case.', G => themeOf(G) === 'cyber'],
  maps: ['map', 'Seen it all', 'Solve a case on all nine maps.', (G, r) => Object.keys(r.maps).length >= 9],
  leads: ['button', 'Seven faces', 'Solve cases as seven different detectives.', (G, r) => Object.keys(r.leads).length >= 7],
  streak: ['book', 'On a roll', 'Solve five cases in a row.', (G, r) => r.streak >= 5],
  flow: ['coffee', 'Against the clock', 'Solve a case where time moves when you do.', G => !!G.S.opt.flow],
  twist: ['key', 'You asked for it', 'Solve a case with a twist you picked yourself.', G => !!G.S.opt.tw],
  rule: ['bag', 'House rules', 'Use the special rule of a theme, then win.', G => G.v3 && (G.S.ev.some(e => e.type === 'line') || (G.S.hacks < 3 && themeOf(G) === 'cyber') || !!G.S.crowd)]
};
const Career = {
  get() {
    const r = store.get('career'); if (r) return r; const s = store.get('stats') || {};   // cases solved before ranks existed still count
    return { xp: (s.solved || 0) * 1500, badges: {}, maps: {}, leads: {}, cases: [], streak: s.streak || 0 };
  },
  rank(xp) { let i = 0; while (i < RANKS.length - 1 && xp >= RANKS[i + 1][1]) i++; return i; },
  open(k) { return this.rank(this.get().xp) >= TWISTS3[k].rank; },
  // Called once at the end of every case. Returns what is new.
  record(G) {
    const { S, C } = G, r = this.get(), was = this.rank(r.xp), win = !!S.over.win, got = win ? S.over.score.total : 100, news = { got, badges: [], twists: [] };
    r.xp += got; r.streak = win ? r.streak + 1 : 0; if (win) { r.maps[S.opt.map] = 1; r.leads[S.opt.me] = 1; for (const k in BADGES) if (!r.badges[k] && BADGES[k][3](G, r)) { r.badges[k] = 1; news.badges.push(k); } }
    r.cases.unshift({ code: codeOf(S.opt), map: S.opt.map, me: S.opt.me, k: C.killer, v: C.victim, win, why: S.over.why, total: win ? S.over.score.total : 0, rank: win ? S.over.score.rank : '', day: new Date().toISOString().slice(0, 10) }); r.cases.length = Math.min(40, r.cases.length);
    const now = this.rank(r.xp); if (now > was) { news.rank = now; news.twists = Object.keys(TWISTS3).filter(k => TWISTS3[k].rank > was && TWISTS3[k].rank <= now); } news.xp = r.xp; store.set('career', r); return news;
  },
  bar(xp) { const i = this.rank(xp), next = RANKS[i + 1], a = RANKS[i][1], d = el('div', 'xp'); d.append(el('b', '', RANKS[i][0]), el('small', '', next ? `${xp} points. ${next[0]} at ${next[1]}.` : `${xp} points. The top of the trade.`)); const m = el('div', 'xpbar'), f = el('i'); f.style.width = (next ? Math.round((xp - a) / (next[1] - a) * 100) : 100) + '%'; m.append(f); d.append(m); return d; },
  badge(k, on) { const b = BADGES[k], d = el('div', 'badge' + (on ? '' : ' locked')); d.append(pic(icon(b[0])), el('span', '', `<b>${b[1]}</b><small>${b[2]}</small>`)); return d; },
  // Resolves with a case code when the player wants to replay one.
  sheet() {
    const r = this.get(), s = store.get('stats') || { played: 0, solved: 0, best: 0 }, n = Object.keys(r.badges).length, now = this.rank(r.xp), out = [App.btn('Close', () => App.close(), 'small close'), el('h2', '', 'Detective record'), this.bar(r.xp), el('p', '', s.played ? `${s.solved} of ${s.played} cases solved. Best score ${s.best}. Current streak ${r.streak}.` : 'No cases yet. Your first one is waiting.')];
    out.push(el('h3', '', 'Twists you can add')); for (const k in TWISTS3) { const t = TWISTS3[k], on = now >= t.rank; out.push(el('div', 'twist' + (on ? '' : ' locked'), `<b>${t.name}</b>${on ? t.text : `Unlocks at ${RANKS[t.rank][0]}.`}`)); }
    out.push(el('h3', '', `Badges: ${n} of ${Object.keys(BADGES).length}`)); const g = el('div', 'badges'); for (const k in BADGES) g.append(this.badge(k, r.badges[k])); out.push(g);
    out.push(el('h3', '', 'Past cases')); if (!r.cases.length) out.push(el('p', 'note', 'Every case you finish is listed here, so you can play it again.'));
    for (const c of r.cases) { const d = el('div', 'line past'), b = App.btn('Replay', () => App.close(c.code), 'small'); d.append(pic(portrait(c.me)), el('div', '', `<b>${MAPS[c.map].name}</b><small>${c.win ? `Solved, rank ${c.rank}, ${c.total} points.` : 'Unsolved.'} ${c.day}</small><small>${c.code}</small>`), b); d.firstChild.style.background = shade(PEOPLE[c.me].color, .55); out.push(d); }
    return App.open(out, { cls: 'dark tall2', kind: 'record' });
  }
};

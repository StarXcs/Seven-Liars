// Screens, buttons and the flow of a turn.
const $ = id => document.getElementById(id);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const pic = c => { const o = cv(c.width, c.height); o.getContext('2d').drawImage(c, 0, 0); return o; };
const facePic = (id, mood) => pic(portrait(id, mood));
// A face with a mood: sweat when they flinch, red and scowling when they are angry.
const moodPic = (id, mood) => { const c = facePic(id); if (!mood || mood === 'calm') return c; const k = c.width / 48, x = c.getContext('2d'), r = (a, b, w, h, q) => { x.fillStyle = q; x.fillRect(a * k, b * k, w * k, h * k); }; if (mood === 'flinch') for (const [a, b] of [[36, 9], [39, 17], [8, 14]]) { r(a, b, 2, 2, '#e8fbff'); r(a - 1, b + 2, 4, 3, '#8fd6f4'); r(a, b + 5, 2, 1, '#5aa8d8'); } else { x.globalCompositeOperation = 'source-atop'; r(0, 0, 48, 48, 'rgba(220,40,40,.26)'); x.globalCompositeOperation = 'source-over'; for (const [a, b, w, h] of [[37, 5, 2, 4], [42, 5, 2, 4], [35, 9, 4, 2], [42, 9, 4, 2], [35, 12, 4, 2], [42, 12, 4, 2], [37, 13, 2, 4], [42, 13, 2, 4]]) r(a, b, w, h, '#ff3b3b'); } return c; };
const store = { get(k) { try { return JSON.parse(localStorage.getItem('sevenliars.' + k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem('sevenliars.' + k, JSON.stringify(v)); } catch (e) { } }, del(k) { try { localStorage.removeItem('sevenliars.' + k); } catch (e) { } } };
const cap = s => s[0].toUpperCase() + s.slice(1);
const MAPCODE = { manor: 'M', liner: 'L', peak: 'P', castle: 'C', abbey: 'A', village: 'V', tower: 'T', alley: 'N', ring: 'R' }, LVCODE = { easy: 'E', normal: 'N', hard: 'H' };
const RULES = 4; // new cases use these rules; codes with a lower number, or none, keep the rules they were made with
// MN4-VEX-1A2B3C: map, level, rules, then F if time moves when you do, and a letter for a twist you picked.
const codeOf = o => MAPCODE[o.map] + LVCODE[o.diff] + (o.v ? o.v : '') + (o.flow ? 'F' : '') + (o.tw ? TWISTS3[o.tw].code : '') + '-' + o.me.toUpperCase() + '-' + (o.seed >>> 0).toString(36).toUpperCase();
function parseCode(s) { const m = /^\s*([MLPCAVTNR])([ENH])(?:(2)|([34])(F?)([KGLD]?))?-([A-Z]+)-([0-9A-Z]{1,7})\s*$/i.exec(s); if (!m) return null; const f = (o, v) => Object.keys(o).find(k => o[k] === v.toUpperCase()), me = m[7].toLowerCase(), seed = parseInt(m[8], 36), T = THEMES[MAPS[f(MAPCODE, m[1])].theme]; return T.CAST[me] && seed <= 0xffffffff ? { map: f(MAPCODE, m[1]), diff: f(LVCODE, m[2]), me, seed, ...(m[3] ? { v: 2 } : {}), ...(m[4] ? { v: +m[4] } : {}), ...(m[5] ? { flow: 1 } : {}), ...(m[6] ? { tw: Object.keys(TWISTS3).find(k => TWISTS3[k].code === m[6].toUpperCase()) } : {}) } : null; }

const S_OVER = G => !!G.S.over;
const App = {
  G: null, busy: false, trip: null, sel: null, pick: Object.assign({ map: 'manor', me: 'vex', diff: 'normal' }, store.get('pick')), leads: store.get('leads') !== false,

  // ---------- title ----------
  boot() {
    const s = store.get('sound'); if (s) { Sound.on = s.on; Sound.music = s.music; }
    this.textSize(store.get('text') || 0); View.init($('view')); this.sky(); this.buildSetup(); this.wire();
    const start = d => { if (d && d.save) { try { this.enter(Engine.load(d.save), true); } catch (e) { } } };
    const hot = window.claude && window.claude.hot; if (hot) { if (hot.snapshot) hot.snapshot(() => this.G && !this.G.S.over ? { save: Engine.save(this.G) } : {}); hot.ready ? hot.ready(start) : start(hot.data || {}); }
  },
  // Three sizes for every word in the game, the name tags on the map included.
  TEXT: ['Normal', 'Large', 'Largest'],
  textSize(n) { this.text = n; View.text = [1, 1.16, 1.32][n]; document.documentElement.style.setProperty('--fs', View.text); store.set('text', n); if (View.c) { View.resize(); Coach.update(); } },
  setup() { const P = this.pick; return { map: P.map, me: P.me, diff: P.diff, seed: this.newSeed(), v: RULES, ...(P.flow ? { flow: 1 } : {}), ...(P.tw && Career.open(P.tw) ? { tw: P.tw } : {}) }; },
  buildSetup() {
    const P = this.pick, T = MAPS[P.map] ? MAPS[P.map].theme : 'classic'; this.skin(T); if (!MAPS[P.map]) P.map = mapsOf(T)[0]; if (!CAST[P.me]) P.me = Object.keys(CAST)[0];
    const maps = $('maps'), cast = $('cast'), lv = $('levels'); themes = $('themes'); maps.textContent = cast.textContent = lv.textContent = themes.textContent = '';
    for (const id in THEMES) { const b = el('button', 'pick theme skin-' + id); b.type = 'button'; b.setAttribute('aria-pressed', T === id); const row = el('div', 'trio'); for (const p of Object.keys(THEMES[id].CAST).slice(1, 4)) { const c = facePic(p); c.style.background = shade(PEOPLE[p].color, .55); row.append(c); } b.append(row, el('span', '', `<b>${THEMES[id].name}</b><small>${THEMES[id].blurb}</small>`)); b.onclick = () => { if (T === id) return; const i = Object.keys(CAST).indexOf(P.me); P.map = mapsOf(id)[0]; P.me = Object.keys(THEMES[id].CAST)[Math.max(0, i)]; this.buildSetup(); }; themes.append(b); }
    this.thumbs = this.thumbs || {}; if (!this.thumbs[P.map]) Object.assign(this.thumbs, Object.fromEntries(mapsOf(T).map(id => { const M = buildMap(id), b = paintMap(M), c = cv(380, 300), q = { manor: [10, 20], liner: [18, 270], peak: [200, 40], castle: [190, 60], abbey: [150, 90], village: [190, 170], tower: [160, 290], alley: [140, 40], ring: [190, 30] }[id]; c.getContext('2d').drawImage(b, -q[0], -q[1]); return [id, c]; })));
    for (const id of mapsOf(T)) { const b = el('button', 'pick'); b.type = 'button'; b.setAttribute('aria-pressed', P.map === id); b.append(pic(this.thumbs[id]), el('span', '', `<b>${MAPS[id].name}</b><small>${MAPS[id].blurb}</small>`)); b.onclick = () => { P.map = id; this.buildSetup(); }; maps.append(b); }
    for (const id in CAST) { const b = el('button', 'face'); b.type = 'button'; b.style.setProperty('--c', shade(CAST[id].color, .55)); b.setAttribute('aria-pressed', P.me === id); b.append(facePic(id), el('span', '', CAST[id].short)); b.onclick = () => { P.me = id; this.buildSetup(); }; cast.append(b); }
    const c = CAST[P.me]; $('perk').innerHTML = `<b>${c.name}, ${c.job.toLowerCase()}</b><br>${c.perk}: ${Engine.tt(!!P.flow, c.perkText)}`;
    for (const id in LEVELS) { const b = el('button', 'pick', `<span><b>${LEVELS[id].name}</b><small>${Engine.tt(!!P.flow, levelOf(id, RULES).text)}</small></span>`); b.type = 'button'; b.setAttribute('aria-pressed', P.diff === id); b.onclick = () => { P.diff = id; this.buildSetup(); }; lv.append(b); }
    const md = $('modes'), tw = $('twists'), choose = (box, on, name, text, fn, off) => { const b = el('button', 'pick', `<span><b>${name}</b><small>${text}</small></span>`); b.type = 'button'; b.setAttribute('aria-pressed', on); b.disabled = !!off; b.onclick = () => { fn(); this.buildSetup(); }; box.append(b); }; md.textContent = tw.textContent = '';
    choose(md, !P.flow, 'Turn by turn', `You get 3 actions and ${TUNE.steps} steps. Then everyone else moves.`, () => { P.flow = 0; }); choose(md, !!P.flow, 'Time moves when you do', 'No turns and no step limit. Everything you do takes time, and everyone moves while you do it.', () => { P.flow = 1; });
    if (P.tw && !Career.open(P.tw)) P.tw = ''; choose(tw, !P.tw, 'Leave it to chance', 'The level decides how many twists there are.', () => { P.tw = ''; }); for (const k in TWISTS3) { const on = Career.open(k); choose(tw, P.tw === k, TWISTS3[k].name, on ? TWISTS3[k].text : `Unlocks at ${RANKS[TWISTS3[k].rank][0]}.`, () => { P.tw = k; }, !on); }
    $('resume').hidden = !store.get('save'); store.set('pick', P);
    const r = Career.get(); $('record').replaceChildren(Career.bar(r.xp)); $('b-text').textContent = 'Text size: ' + this.TEXT[this.text].toLowerCase();
  },
  newSeed: () => (Math.random() * 0xffffffff) >>> 0,
  wire() {
    $('b-start').onclick = () => this.start(this.setup());
    $('b-guide').onclick = () => { store.set('ruled', 1); this.start({ ...this.setup(), diff: 'easy', tw: undefined }, true); };
    $('b-text').onclick = () => { this.textSize((this.text + 1) % 3); this.buildSetup(); }; $('b-record').onclick = async () => { const c = await Career.sheet(), o = c && parseCode(c); if (o) { this.fromCode(o); } };
    $('b-random').onclick = () => { const k = o => { const a = Object.keys(o); return a[Math.random() * a.length | 0]; }; this.pick.map = k(MAPS); this.pick.me = k(THEMES[MAPS[this.pick.map].theme].CAST); this.buildSetup(); this.start(this.setup()); };
    $('b-daily').onclick = () => { const d = new Date(), n = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(), r = makeRng(n); const map = r.pick(Object.keys(MAPS)); this.start({ map, me: r.pick(Object.keys(THEMES[MAPS[map].theme].CAST)), diff: 'normal', seed: n, v: RULES, ...(this.pick.flow ? { flow: 1 } : {}) }); };
    $('b-resume').onclick = () => { try { Sound.start(); this.enter(Engine.load(store.get('save')), true); } catch (e) { store.del('save'); this.buildSetup(); } };
    $('codeform').onsubmit = e => { e.preventDefault(); const o = parseCode($('code').value); $('codemsg').textContent = o ? '' : 'That code does not match a case. It looks like MN4-VEX-1A2B3C.'; if (o) this.fromCode(o); };
    $('b-rules').onclick = () => this.rules();
    $('b-file').onclick = () => this.act(() => this.caseFile()); $('b-map').onclick = () => this.act(() => this.mapSheet()); $('b-accuse').onclick = () => this.act(() => this.accuse()); $('b-end').onclick = () => this.act(() => this.endTurn());
    $('b-menu').onclick = () => this.act(() => this.menu()); $('b-zoom').onclick = () => View.cycleZoom();
    new MutationObserver(() => Coach.update()).observe($('sheet'), { childList: true });
    // tap to act, drag to look around
    const v = $('view'); let p0 = null;
    v.onpointerdown = e => { p0 = { x: e.clientX, y: e.clientY, dx: View.drag.x, dy: View.drag.y, moved: 0 }; try { v.setPointerCapture(e.pointerId); } catch (q) { } };
    v.onpointermove = e => { if (!p0) return; const a = e.clientX - p0.x, b = e.clientY - p0.y; if (Math.hypot(a, b) > 9) p0.moved = 1; if (p0.moved) { View.drag = { x: p0.dx - a / View.zoom, y: p0.dy - b / View.zoom }; View.snap(); } };
    v.onpointerup = e => { const q = p0; p0 = null; if (!q || q.moved) return; const r = v.getBoundingClientRect(); this.tap(e.clientX - r.left, e.clientY - r.top); }; v.onpointercancel = () => { p0 = null; };
    addEventListener('keydown', e => { if (!$('modal').hidden) { if (e.key === 'Escape' && this.closable) this.close(); return; } if ($('game').hidden || /INPUT/.test(e.target.tagName)) return; const d = { ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1], ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0] }[e.key]; if (d) { e.preventDefault(); this.act(() => this.walk([this.G.S.pos[0] + d[0], this.G.S.pos[1] + d[1]])); } else if (e.key === 'e') $('b-end').click(); else if (e.key === 'c') $('b-file').click(); else if (e.key === 'm') $('b-map').click(); });
  },
  fromCode(o) { Object.assign(this.pick, { map: o.map, me: o.me, diff: o.diff }); this.start(o); },
  // the night scene behind the title
  sky() {
    const c = $('sky'), x = c.getContext('2d'), drops = Array.from({ length: 120 }, () => [Math.random(), Math.random(), .7 + Math.random()]); let liar = 3, next = 2600, flash = 0, last = 0;
    const draw = t => {
      requestAnimationFrame(draw); if ($('title').hidden || t - last < 45) return; const dt = t - last; last = t; const r = c.getBoundingClientRect(), z = r.width > 900 ? 3 : 2, w = Math.ceil(r.width / z), h = Math.ceil(r.height / z); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
      const R = brush(x), cx = w >> 1, gy = h - 34, ids = Object.keys(CAST); if (HERO[THEME.skin]) HERO[THEME.skin](R, w, h, cx, gy, t); else { ['#241033', '#33164a', '#4a1f5c', '#6b2c66', '#8f3d68'].forEach((q, i, a) => { const y = Math.floor(gy * i / a.length); R(0, y, w, Math.ceil(gy / a.length) + 1, q); if (i) for (let k = 0; k < w; k += 4) { R(k, y - 2, 2, 2, q); R(k + 2, y - 5, 1, 1, q); } });
      const mx = cx + Math.min(70, w * .28), my = Math.floor(h * .5); for (let i = -20; i <= 20; i++) { const s = Math.floor(Math.sqrt(400 - i * i)); R(mx - s, my + i, s * 2, 1, i < 4 ? '#f6e3b0' : '#eccb8e'); } R(mx - 8, my - 6, 6, 5, '#e2bd80'); R(mx + 5, my + 5, 5, 4, '#dcb478'); R(mx + 3, my - 12, 3, 3, '#e2bd80');
      // house
      const D = '#190b22', D2 = '#23102f', b = (a, y, q, s, col = D) => R(cx + a, gy - y, q, s, col); b(-78, 34, 156, 40); b(-62, 58, 40, 60); b(22, 62, 44, 66); b(-20, 50, 42, 56, D2); for (let i = 0; i < 20; i++) { b(-64 + i, 59 + i, 44 - i * 2, 1); b(20 + i * 1.1, 63 + i, 48 - i * 2.2, 1); } for (let i = 0; i < 14; i++) b(-22 + i, 51 + i, 46 - i * 2, 1, D2); b(-46, 86, 5, 16); b(52, 90, 6, 18); b(-78, 37, 16, 4); b(64, 37, 14, 4);
      const lit = [[-54, 50], [-40, 50], [-54, 28], [-40, 28], [-14, 40], [8, 40], [30, 54], [46, 54], [30, 30], [46, 30], [-72, 24], [68, 24]]; lit.forEach(([a, y], i) => { const on = Math.sin(t / 1700 + i * 2.7) > -.75; b(a, y, 7, 10, on ? '#f3c25e' : '#3a1d4a'); if (on) { b(a, y, 7, 2, '#fbe3a0'); b(a + 3, y, 1, 10, '#9a5a30'); b(a, y - 5, 7, 1, '#9a5a30'); } }); b(-5, 18, 12, 20, '#5a2a30'); b(1, 18, 1, 20, D);
      R(0, gy, w, h - gy, '#2b1236'); R(0, gy, w, 2, '#4a2158'); for (let i = 0; i < w; i += 9) R(i + (i * 7) % 5, gy + 6 + (i * 13) % 20, 5, 1, '#3b1a49'); }
      // the seven
      if (t > next) { liar = (liar + 1 + (Math.random() * 6 | 0)) % 7; next = t + 2600 + Math.random() * 2600; } const gap = Math.min(28, (w - 12) / 7), x0 = Math.round(cx - gap * 3.5 + gap / 2 - 10); ids.forEach((id, i) => { const X = Math.round(x0 + i * gap), Y = h - 40 + (i % 2) * 5, s = spritesOf(id).d[0]; R(X + 3, Y + 26, 14, 3, '#1a0a24'); x.drawImage(s, X, Y); if (i === liar && next - t < 1700) { R(X + 7, Y + 13, 1, 2, '#ff4a4a'); R(X + 12, Y + 13, 1, 2, '#ff4a4a'); } });
      if (!View.calm) { for (const d of drops) { d[1] += dt / 900 * d[2]; d[0] -= dt / 5200; if (d[1] > 1) { d[1] = 0; d[0] = Math.random() * 1.2; } x.fillStyle = 'rgba(200,190,240,.35)'; x.fillRect(Math.floor(d[0] * w), Math.floor(d[1] * h), 1, 5); } if (Math.random() < dt / 14000) flash = .5; if (flash > 0) { x.fillStyle = `rgba(230,220,255,${flash})`; x.fillRect(0, 0, w, h); flash -= dt / 500; } }
    }; requestAnimationFrame(draw);
  },
  // colours of the interface follow the theme
  skin(id) { setTheme(id); document.documentElement.dataset.skin = id; Sound.skin = id; },
  start(opt, guide) { Sound.start(); const G = Engine.create(opt); if (guide) Coach.begin(G); this.enter(G, false); },
  async enter(G, resumed) {
    this.skin(MAPS[G.S.opt.map].theme); this.G = G; this.trip = null; this.sel = null; this.last = null; $('title').hidden = true; $('game').hidden = false; View.resize(); View.setGame(G); this.refresh(); this.save();
    if (G.S.over) return this.finish(); for (const b of Engine.look(G)) Engine.logDeath(G, b); if (!resumed) { this.busy = true; await this.intro(); if (!store.get('ruled')) { store.set('ruled', 1); await this.firstTime(); } this.busy = false; } this.refresh();
  },
  save() { if (this.G && !this.G.S.over) store.set('save', JSON.parse(Engine.save(this.G))); },
  async act(fn) { if (this.busy) return; this.busy = true; try { await fn(); } finally { this.busy = false; if (this.G) { this.refresh(); this.save(); } } },

  // ---------- sheets ----------
  open(body, o = {}) {
    return new Promise(done => { const s = $('sheet'), m = $('modal'); s.className = o.cls || ''; m.className = o.clear ? 'clear' : ''; s.textContent = ''; s.append(...[].concat(body)); s.scrollTop = 0; m.hidden = false; this.closable = o.closable !== false; this.kind = o.kind || 'card'; this.done = done; m.onclick = e => { if (e.target === m && this.closable) this.close(); }; s.focus({ preventScroll: true }); });
  },
  close(v) { const d = this.done; $('modal').hidden = true; this.done = null; Coach.update(); if (d) d(v); },
  btn(label, fn, cls = '') { const b = el('button', 'btn ' + cls, label); b.type = 'button'; b.onclick = fn; return b; },
  acts(...b) { const d = el('div', 'acts'); d.append(...b); return d; },
  card(o) {
    const d = el('div', 'found'), t = el('div'); d.append(o.pic || pic(icon(o.icon === 'phone' ? THEME.tx.callIcon : o.icon || 'doc'))); if (o.color) d.firstChild.style.background = o.color; t.append(el('h2', '', o.title)); const G = this.G; t.append(el('p', '', Engine.tt(G || false, o.text))); if (o.extra) t.append(el('p', 'note', Engine.tt(G || false, o.extra))); d.append(t);
    return this.open([d, this.acts(this.btn(o.ok || 'Continue', () => this.close(), 'red'))], { cls: o.cls });
  },
  toast(title, text, ms = 3600) { const t = el('div', 'toast', (title ? `<b>${title}</b> ` : '') + Engine.tt(this.G || false, text || '')); $('toasts').append(t); while ($('toasts').children.length > 3) $('toasts').firstChild.remove(); setTimeout(() => t.remove(), ms); },

  intro() {
    const { S, C, M } = this.G, V = PEOPLE[C.victim], w = el('div', 'who'), t = el('div'); w.style.setProperty('--c', '#4a4654'); w.append(facePic(C.victim, 'dead')); t.append(el('h2', '', V.name + ' is dead'), el('p', '', `${V.job}. Found at midnight in the ${M.D.hubName} of ${M.D.name}. The body was moved there after the murder.`)); w.append(t);
    const six = el('div', 'six'); for (const id of C.suspects) { const f = el('figure'); f.style.setProperty('--c', shade(CAST[id].color, .55)); f.append(facePic(id), el('span', '', CAST[id].short)); six.append(f); }
    const tw = C.twists.map(k => el('div', 'twist', `<b>Tonight's twist: ${twistInfo(k).name}</b>${Engine.tt(this.G, twistInfo(k).text)}`)); if (this.G.v3) tw.push(el('div', 'twist rule', `<b>House rule: ${THEME.rule.name}</b>${THEME.rule.text}`));
    Sound.play('bad');
    return this.open([w, el('h3', '', 'One of these six did it'), six, el('p', '', `Name the killer, the weapon${this.G.v2 ? ', the room and the motive' : ' and the room'} before ${THEME.tx.law} at ${Engine.clock(S.max)}. You have ${S.acc} accusation${S.acc > 1 ? 's' : ''}.`), ...tw, this.acts(this.btn('Take the case', () => this.close(), 'red')), el('p', 'note', 'Case code: ' + codeOf(S.opt))], { closable: false });
  },
  async firstTime() {
    const r = await this.open([el('h2', '', 'First case?'), el('p', '', 'I can walk you through it, one step at a time. It takes about five minutes and you can stop whenever you like.'), this.acts(this.btn('Guide me', () => this.close('guide'), 'red'), this.btn('Just show me the rules', () => this.close('rules')), this.btn('I will work it out', () => this.close()))], { closable: false });
    if (r === 'guide') Coach.begin(this.G); if (r === 'rules') await this.rules();
  },
  rules() {
    const old = this.G && !this.G.v2, v3 = !this.G || this.G.v3, flow = this.G ? this.G.flow : this.pick.flow;
    const L = [['foot', 'Walk', 'Tap the floor. You get a set number of steps each turn.'], ['glass', 'Search', 'Tap furniture with a blue marker. Costs 1 action.'], ['talk', 'Question', 'Tap a person. Each question costs 1 action. Some clues only come from people.'], ['moon', 'End turn', 'Everyone else moves while you wait. So does the killer.'], ['book', 'Case file', 'It logs every clue and compares alibis. Tap a box to rule someone out.'], ['gavel', 'Accuse', old ? 'Name who, what and where. All three must be right.' : 'Name who, what, where and why. All four must be right.']];
    if (!old) L.splice(2, 0, ['blood', 'Prove the room', 'One sign of a struggle is only a hint. Two signs in the same room prove it.'], ['foot', 'Catch the killer', 'If you hear a noise in a room, get there within 3 turns. Fresh tracks give a trait away.']);
    if (v3) { L[L.length - 1] = ['gavel', 'Accuse', 'Name who, what, where and why. Then everyone gathers, the accused argues back, and you answer with proof. If your proof is thin, they run.']; L.splice(4, 0, ['doc', 'Show evidence', 'Put what you found in front of people. Witnesses may know something about it. Suspects react, and enough pressure makes them crack.'], ['talk', 'Friends and rivals', 'Friends protect each other, rivals point fingers. When somebody dies, their friend will want to talk to you.']); if (flow) { L[0][2] = 'Tap the floor. Every step takes a little time, and everyone else moves while you do.'; const e = L.find(l => l[1] === 'End turn'); e[1] = 'Wait'; e[2] = 'Lets five minutes pass. When you stand still, so does everyone else.'; for (const l of L) l[2] = Engine.tt(true, l[2]).replace('Costs 1 action.', 'Takes 2 minutes.').replace('Each question costs 1 action.', 'Each question takes 2 minutes.'); } }
    const d = el('div'); for (const [i, a, b] of L) { const r = el('div', 'line'); r.style.gridTemplateColumns = '56px 1fr'; r.append(pic(icon(i)), el('div', '', `<b>${a}</b><small>${b}</small>`)); d.append(r); }
    return this.open([el('h2', '', 'How to play'), el('p', '', 'Objects never lie. People might: the killer does, and at least one innocent person hides a secret.'), d, this.acts(this.btn('Got it', () => this.close(), 'red'))]);
  },
  async menu() {
    const q = (l, f, c) => this.btn(l, f, c), G = this.G; const again = () => this.menuDraw(q, G); this.menuDraw = (q, G) => [el('h2', '', 'Paused'), el('p', 'note', 'Your case saves by itself. Code: ' + codeOf(G.S.opt)), this.acts(q('Sound: ' + (Sound.on ? 'on' : 'off'), () => { Sound.on = !Sound.on; store.set('sound', { on: Sound.on, music: Sound.music }); $('sheet').replaceChildren(...again()); }), q('Music: ' + (Sound.music ? 'on' : 'off'), () => { Sound.music = !Sound.music; Sound.start(); Sound.playMusic(); store.set('sound', { on: Sound.on, music: Sound.music }); $('sheet').replaceChildren(...again()); }), q('Hints: ' + (this.leads ? 'on' : 'off'), () => { this.leads = !this.leads; store.set('leads', this.leads); $('sheet').replaceChildren(...again()); }), q('Text size: ' + this.TEXT[this.text].toLowerCase(), () => { this.textSize((this.text + 1) % 3); $('sheet').replaceChildren(...again()); }), q('How to play', () => this.close('rules')), q('Leave to title', () => this.close('title')), q('Back to the case', () => this.close(), 'red'))];
    const r = await this.open(this.menuDraw(q, G), { cls: 'dark' }); if (r === 'rules') await this.rules(); if (r === 'title') { this.save(); this.toTitle(); }
  },
  toTitle() { $('game').hidden = true; $('title').hidden = false; View.G = null; this.G = null; Coach.update(); this.buildSetup(); $('title').scrollTop = 0; },

  // ---------- the bottom bar ----------
  refresh() {
    const G = this.G; if (!G) return; const { S, M, C } = G, here = Engine.here(G); $('game').classList.toggle('flow', G.flow); $('t-clock').textContent = Engine.now(G); $('t-left').textContent = G.flow ? Engine.left(G) : `${S.max - S.turn} turn${S.max - S.turn === 1 ? '' : 's'} left`; $('t-steps').textContent = S.steps;
    $('t-acts').innerHTML = Array.from({ length: Math.min(6, Math.max(3, S.acts)) }, (_, i) => `<i class="pip${i < S.acts ? '' : ' off'}"></i>`).join('');
    const sp = M.spots[here] || [], done = sp.filter(s => S.searched[s.id]).length; $('plate').innerHTML = Engine.roomName(G, here) + (sp.length ? `<small>${done} of ${sp.length} searched</small>` : '') + (S.blackout ? `<small>${THEME.tx.darkName}: ${Engine.tt(G, `${S.blackout} turn${S.blackout > 1 ? 's' : ''}`)}</small>` : '') + (S.cams && S.cams.includes(here) ? '<small>Camera on</small>' : '');
    $('lead').textContent = this.leads && S.opt.diff !== 'hard' ? 'Lead: ' + Engine.tt(G, this.advise()) : ''; $('lead').hidden = !$('lead').textContent;
    const chips = $('chips'), add = (c, label, sub, fn, o = {}) => { const b = el('button', 'chip' + (o.cls ? ' ' + o.cls : '')); b.type = 'button'; b.dataset.k = o.k || ''; b.append(pic(c), el('span', '', `${label}<small>${sub}</small>`)); if (o.color) b.style.setProperty('--c', o.color); b.disabled = !!o.off; b.onclick = () => this.act(fn); chips.append(b); }; chips.textContent = '';
    const cost = this.cost;
    if (S.fresh && S.fresh.room === here) add(icon('foot'), 'Check fresh tracks', 'free', () => this.tracks(), { cls: 'on' });
    if (S.phone && S.phone.room === here) add(icon(THEME.tx.callIcon), THEME.tx.callDo, 'free', () => this.phone(), { cls: 'on' });
    S.bodies.forEach((b, i) => { const n = b.first ? 3 : 1; if (b.found && b.exam < n && (b.room === here)) add(icon('sheet'), 'Examine ' + PEOPLE[b.id].short, `${b.exam} of ${n} facts, ${cost(1)}`, () => this.examine(i), { off: S.acts < 1, k: 'body' }); });
    for (const id of Engine.visible(G).filter(id => { const n = S.npcs[id]; return Engine.roomAt(G, n.x, n.y) === here || Math.abs(n.x - S.pos[0]) + Math.abs(n.y - S.pos[1]) < 7; })) { const a = S.asked[id] || {}, k = 3 - ['w', 'o', 'g'].filter(q => a[q]).length; add(portrait(id), PEOPLE[id].short, S.tips && S.tips[id] ? S.tips[id].grief ? 'wants to talk' : 'saw something!' : G.v3 && Engine.isMad(G, id) ? 'will not talk now' : k ? (CAST[id] ? 'suspect, ' : 'witness, ') + k + ' to ask' : 'nothing new', () => this.talk(id), { k: 'person', cls: 'face2' + (S.tips && S.tips[id] ? ' on' : ''), color: shade(PEOPLE[id].color, .55) }); }
    for (const s of sp) if (!S.searched[s.id]) { const c = Engine.searchCost(G, s); add(icon('glass'), s.name, 'search, ' + cost(c), () => this.search(s), { k: 'spot', off: S.acts < c, cls: this.sel === s.id ? 'on' : '' }); }
    if (G.v3 && S.calls > 0 && here === 'hub') { const know = S.ev.some(e => e.type === 'time'); add(icon('phone'), 'Ring the exchange', know ? `${S.calls} left, ${cost(1)}` : 'find the time of death first', () => this.exchange(), { off: !know || S.acts < 1, k: 'ring' }); }
    if (S.pass[here]) add(icon('hatch'), 'To the ' + M.rooms[Engine.passageTo(G, here)].name, M.D.passage + ', ' + cost(perkOf(S.opt.me) === 'trap' ? 0 : 1), () => this.passage(), { off: S.acts < 1 && perkOf(S.opt.me) !== 'trap' });
    if (!chips.children.length) chips.append(el('div', 'chips-empty', here === 'corr' || here === 'out' ? 'Nothing here. Tap a room to walk there.' : 'Nothing left to do in this room.'));
    const e = $('b-end'); e.textContent = G.flow ? 'Wait' : this.trip ? 'Keep walking' : 'End turn'; e.classList.toggle('pulse', S.acts === 0 && !this.busy);
    if (this.last !== here) { this.last = here; chips.scrollLeft = 0; } View.sel = this.sel; Coach.update();
  },
  advise() {
    const { S, C, M } = this.G, b = S.bodies[0]; if (b.exam < 3) return `Examine ${PEOPLE[C.victim].short}'s body in the ${M.D.hubName}. It has three facts to give.`; if (S.phone) return `${THEME.tx.callDo} in the ${Engine.roomName(this.G, S.phone.room)}. ${S.phone.until - S.turn} turns left.`;
    if (this.G.v3) { const a = this.advise3(); if (a) return a; }
    if (this.G.v2) return this.advise2();
    const T = SLOT_WORDS[C.T], rooms = M.roomIds.filter(r => !S.cleared['r:' + r] && S.marks['r:' + r] !== 'no'), scene = S.ev.find(e => e.type === 'scene'), used = S.ev.find(e => e.type === 'used'), unasked = C.suspects.filter(s => !(S.asked[s] && S.asked[s].w) && !S.cleared['s:' + s]), names = (a, f) => { const n = a.map(f); return n.length < 2 ? n[0] : n.slice(0, -1).join(', ') + ' or ' + n[n.length - 1]; };
    const near = Engine.visible(this.G).find(id => unasked.includes(id)); if (near && S.acts) return `Ask ${P(near)} where they were at ${T}.`;
    if (!scene && rooms.length) return `The murder room is the ${names(rooms, r => M.rooms[r].name)}. Search there.`;
    const fresh = S.bodies.findIndex(x => !x.first && x.found && x.exam < 1); if (fresh > 0) return `Examine ${P(S.bodies[fresh].id)}'s body in the ${M.rooms[S.bodies[fresh].room].name}.`;
    if (unasked.length) { const s = unasked[0], at = S.seenAt[s]; return `Find ${P(s)} and ask about ${T}.` + (at ? ` Last seen: ${Engine.roomName(this.G, at.room)}.` : ''); }
    if (!used) return `${Object.keys(WEAPONS).filter(w => !S.cleared['w:' + w]).length} weapons still fit. Keep searching rooms for the one that was used.`;
    if (S.ev.filter(e => e.type === 'trace').length < 3) return 'You have the room and the weapon. Find more traces, then compare them with the suspects.';
    return 'Compare traces and alibis under Who in the case file. Then accuse.';
  },

  cost: n => App.G && App.G.flow ? n ? (App.G.S.coffee > 0 ? '1 min' : '2 min') : 'free' : n ? n + ' action' + (n > 1 ? 's' : '') : 'free',
  // Advice that only makes sense under the current rules.
  advise3() {
    const G = this.G, { S, C } = G, see = Engine.visible(G), slip = S.ev.find(e => e.type === 'slip'), sold = S.ev.find(e => e.type === 'sold'); if (S.fresh) return ''; const g = see.find(i => S.tips[i] && S.tips[i].grief); if (g) return `${P(g)} just lost a friend and wants to talk. It is free.`;
    if (slip || sold) { const k = P(slip ? slip.who : sold.about), miss = [!S.ev.some(e => e.type === 'used') && 'the weapon', !Object.keys(Engine.motiveClaims(G, slip ? slip.who : sold.about)).length && 'the motive', !S.sceneKnown && !slip && 'the room'].filter(Boolean); return miss.length ? `${k} gave the game away. You still need ${miss.join(' and ')}.` : `${k} gave the game away. When you have your proof together, accuse.`; }
    const left = C.suspects.filter(s => !S.cleared['s:' + s] && S.marks['s:' + s] !== 'no'); if (left.length < 2) return '';
    if (S.ev.some(e => e.type === 'used') && !S.ev.some(e => e.type === 'held')) { const w = see.find(i => !left.includes(i) && Engine.canShow(G, i) && !(S.shown[i] || {}).w); if (w) return `Show ${P(w)} the murder weapon. Two people saw who was near it.`; }
    if (left.length < 4) { const s = see.find(i => left.includes(i) && Engine.canShow(G, i) && !S.broke[i]); if (s) return `Show ${P(s)} what you have found and watch how they take it.`; }
    return '';
  },
  heardNoise() { const f = this.G.S.fresh; return f && this.G.S.ev.some(e => e.type === 'stir' && e.room === f.room && e.turn === f.until - 3); },
  advise2() {
    const G = this.G, { S, C, M } = G, T = SLOT_WORDS[C.T], see = Engine.visible(G), name = r => M.rooms[r].name, or = a => a.length < 2 ? a[0] : a.slice(0, -1).join(', ') + ' or ' + a[a.length - 1], n = S.fresh ? S.fresh.until - S.turn + 1 : 0;
    if (S.fresh && S.fresh.room === Engine.here(G)) return 'Fresh tracks! Check them now, it is free.'; if (this.heardNoise()) return `Somebody was just in the ${name(S.fresh.room)}. Get there within ${n} turn${n > 1 ? 's' : ''} for fresh tracks.`;
    const tip = see.find(i => S.tips[i]); if (tip && S.acts) return `${P(tip)} saw something. Ask right away.`;
    const T0 = C.suspects.filter(s => !(S.asked[s] && S.asked[s].w) && !S.cleared['s:' + s]), near = see.find(i => T0.includes(i)); if (near && S.acts) return `Ask ${P(near)} where they were at ${T}.`;
    const b = S.bodies.find(x => !x.first && x.found && x.exam < 1); if (b) return `Examine ${P(b.id)}'s body in the ${name(b.room)}. It will hold a new trace.`;
    const rooms = M.roomIds.filter(r => !S.cleared['r:' + r] && S.marks['r:' + r] !== 'no'); if (!S.sceneKnown && rooms.length && rooms.some(r => M.spots[r].some(s => !S.searched[s.id]))) return `The murder room is the ${or(rooms.map(name))}. Look for two signs in the same room.`;
    if (T0.length) { const s = T0[0], at = S.seenAt[s]; return `Find ${P(s)} and ask about ${T}.` + (at ? ` Last seen: ${Engine.roomName(G, at.room)}.` : ''); }
    if (!S.ev.some(e => e.type === 'odd' && e.fact === 'brush' || e.type === 'told' && e.fact.k === 'brush')) return 'Two people noticed the killer slip away. Keep asking if anyone saw something odd.';
    if (!S.ev.some(e => e.type === 'used')) return `${Object.keys(WEAPONS).filter(w => !S.cleared['w:' + w]).length} weapons still fit. Keep searching for the one that was used.`;
    const left = C.suspects.filter(s => !S.cleared['s:' + s] && S.marks['s:' + s] !== 'no'), dull = left.find(s => !Object.keys(Engine.motiveClaims(G, s)).length); if (dull) return `Find out why ${P(dull)} might have done it. Ask people what they know about the others.`;
    return 'Compare traits, alibis and motives under Who in the case file. Then accuse.';
  },

  // ---------- moving ----------
  async walk(goal, exact) {
    const G = this.G, S = G.S; this.sel = null; let guard = 0;
    const isGoal = typeof goal === 'function' ? goal : null, end = Array.isArray(goal) ? goal : null;
    while (guard++ < 90) {
      if (isGoal ? isGoal(...S.pos) : S.pos[0] === end[0] && S.pos[1] === end[1]) { this.trip = null; View.mark = null; return true; }
      const p = Engine.path(G, S.pos, isGoal || end, { player: 1, key: 1 }) || (G.flow && Engine.path(G, S.pos, isGoal || end, { key: 1 })); if (!p) { this.trip = null; View.mark = null; this.toast('', 'No way through.', 1800); return false; }
      View.mark = p[p.length - 1]; if (S.steps <= 0) { this.trip = goal; this.toast('', 'Out of steps. End the turn to keep walking.', 2400); return false; }
      const was = Object.keys(S.locked).length, found = Engine.step(G, ...p[0]); if (!found) { this.trip = null; return false; } if (Object.keys(S.locked).length < was) this.toast('', `The ${TOOLS.key.name.toLowerCase()} opens the door.`, 1800);
      const o = G.flow ? Engine.settle(G) : null; if (o) View.nudge(o.moves);
      View.drag.x *= .7; View.drag.y *= .7; await View.slide(View.me, [p[0]], 80); this.refresh(); if (found.length) { this.trip = null; View.mark = null; for (const b of found) await this.bodyFound(b); return false; }
      if (o && (S.over || o.events.length || o.found.length)) { if (S.over) { this.trip = null; View.mark = null; await this.finish(); return false; } if (await this.happen(o)) { View.mark = null; return false; } }
    }
    return false;
  },
  async bodyFound(b) { Engine.logDeath(this.G, b); Sound.play('bad'); View.flash = .5; View.flashC = '#d8404a'; const e = this.G.S.ev[this.G.S.ev.length - 1]; await this.card({ pic: facePic(b.id, 'dead'), color: '#4a4654', title: e.title, text: e.text, extra: 'Examine the body for a new trace.' }); },
  beside: s => (x, y) => { const a = x >= s.x && x < s.x + s.w, b = y >= s.y && y < s.y + s.h; return (a && (y === s.y - 1 || y === s.y + s.h)) || (b && (x === s.x - 1 || x === s.x + s.w)); },
  near: (n, d = 1) => (x, y) => { const q = Math.abs(x - n.x) + Math.abs(y - n.y); return q <= d && q > 0; },
  tap(cx, cy) {
    const G = this.G; if (!G || this.busy) return; const { S, M } = G, t = View.tileAt(cx, cy); if (!M.ok(t.x, t.y)) return;
    const hit = (View.shown || []).filter(p => !p.me && t.wx > p.x * 16 - 3 && t.wx < p.x * 16 + 19 && t.wy > p.y * 16 - 26 && t.wy < p.y * 16 + 17).pop(); if (hit) return this.act(() => this.talk(hit.id));
    const bi = S.bodies.findIndex(b => b.found && Math.abs(b.x * 16 + 8 - t.wx) < 14 && Math.abs(b.y * 16 + 8 - t.wy) < 10); if (bi >= 0) return this.act(() => this.examine(bi));
    const here = Engine.here(G), sp = (M.spots[here] || []).find(s => t.x >= s.x && t.x < s.x + s.w && t.y >= s.y - 1 && t.y < s.y + s.h && !S.searched[s.id]);
    if (sp) { if (this.sel === sp.id) return this.act(() => this.search(sp)); this.sel = sp.id; this.refresh(); const b = document.querySelector('.chip.on'); if (b) b.scrollIntoView({ inline: 'center', block: 'nearest' }); return this.toast(sp.name, 'Tap again to search.', 1600); }
    if (S.fresh && S.fresh.room === here && Math.abs(S.fresh.x - t.x) + Math.abs(S.fresh.y - t.y) < 2) return this.act(() => this.tracks());
    const h = S.pass[here] && M.rooms[here].hatch; if (h && h[0] === t.x && h[1] === t.y) return this.act(() => this.passage());
    if (S.phone && S.phone.room === here && M.phone && here === 'hub' && Math.abs(t.x - M.phone.x) < 2 && Math.abs(t.y - M.phone.y) < 2) return this.act(() => this.phone());
    if (M.walk(M.at(t.x, t.y))) return this.act(() => this.walk([t.x, t.y]));
    const r = M.region[M.at(t.x, t.y)]; if (r && M.free[r]) { const q = M.free[r].slice().sort((a, b) => Math.hypot(a[0] - t.x, a[1] - t.y) - Math.hypot(b[0] - t.x, b[1] - t.y))[0]; return this.act(() => this.walk(q)); }
  },

  // ---------- actions ----------
  noActs(n = 1) { if (this.G.S.acts >= n) return false; this.toast('', 'No actions left. End the turn.', 2200); return true; },
  async search(s) {
    const G = this.G; if (this.noActs(Engine.searchCost(G, s))) return; if (!await this.walk(this.beside(s))) return; G.S.face = s.y < G.S.pos[1] ? 'u' : s.x > G.S.pos[0] ? 'r' : s.x + s.w <= G.S.pos[0] ? 'l' : 'd'; View.me.dir = G.S.face;
    const r = Engine.search(G, s.id), left = r.left != null ? (r.left ? `The ${TOOLS.glass.name.toLowerCase()} shows ${r.left} more find${r.left > 1 ? 's' : ''} in this room.` : `The ${TOOLS.glass.name.toLowerCase()} says this room is empty now.`) : ''; this.refresh();
    if (r.e) { Sound.play(['scene', 'used', 'trace'].includes(r.e.type) ? 'big' : 'clue'); await this.card({ icon: r.e.icon, title: r.e.title, text: r.e.text, extra: left }); }
    else { Sound.play('none'); if (!r.pass) this.toast(s.name + ':', ['only dust.', 'nothing of interest.', 'a moth, and nothing else.', 'empty.'][hash(s.x, s.y, G.S.turn) * 4 | 0] + (left ? ' ' + left : ''), 2200); }
    if (r.pass) { Sound.play('clue'); await this.card({ icon: 'hatch', title: `A ${G.M.D.passage}!`, text: `Behind the ${s.name.toLowerCase()} you feel a draught. It leads to the ${G.M.rooms[r.pass].name}.`, extra: 'It works both ways and skips the corridors.' }); }
    return this.pass();
  },
  async examine(i) {
    const G = this.G, b = G.S.bodies[i]; if (b.exam >= (b.first ? 3 : 1)) return this.toast('', 'This body has told you everything.', 1800); if (this.noActs()) return; if (!await this.walk(this.near(b))) return;
    for (const e of Engine.examine(G, i)) { this.refresh(); Sound.play('clue'); await this.card({ icon: e.icon, title: e.title, text: e.text }); }
    return this.pass();
  },
  // Let the time run that an action cost, when time moves with the player.
  async pass(hold, ms) { const G = this.G; if (!G || !G.flow || S_OVER(G)) return; const o = Engine.settle(G, hold); View.nudge(o.moves, ms); if (ms) await View.quiet(1400); this.refresh(); if (S_OVER(G)) return this.finish(); return this.happen(o); },
  async exchange() {
    const G = this.G, { S, C, M } = G; if (this.noActs() || !await this.walk(this.beside(M.phone))) return; const b = el('div', 'grid3 big'), said = r => C.suspects.filter(s => S.asked[s] && S.asked[s].w && C.claim[s][C.T] === r);
    for (const r of M.roomIds) { const done = S.ev.some(e => e.type === 'line' && e.at === r), n = said(r), x = el('button', 'opt', `${M.rooms[r].name}${n.length ? `<small>${listNames(n)}?</small>` : ''}`); x.type = 'button'; x.disabled = done; x.onclick = () => this.close(r); b.append(x); }
    const r = await this.open([this.btn('Close', () => this.close(), 'small close'), el('h2', '', 'Operator, how can I help?'), el('p', '', `She remembers who picked up at ${SLOT_WORDS[C.T]}. Which room do you ask about? You have ${S.calls} call${S.calls > 1 ? 's' : ''} left.`), el('p', 'note', 'A name with a question mark says they were there.'), b], { kind: 'ring' }); if (!r) return;
    const e = Engine.ring(G, r); this.refresh(); Sound.play('phone'); await this.card({ icon: 'phone', title: e.title, text: e.text }); return this.pass();
  },
  async tracks() { const G = this.G, f = G.S.fresh; if (!f || !await this.walk((x, y) => Math.abs(x - f.x) + Math.abs(y - f.y) <= 1) || !G.S.fresh) return; const e = Engine.tracks(G); this.refresh(); Sound.play('big'); await this.card({ icon: e.icon, title: e.title, text: e.text, extra: 'Compare it with the suspects under Who in the case file.' }); },
  async phone() { const G = this.G, f = G.S.phone.room === 'hub' ? this.beside(G.M.phone) : (h => (x, y) => Math.abs(x - h[0]) + Math.abs(y - h[1]) <= 1)(G.M.rooms[G.S.phone.room].hatch); if (!await this.walk(f)) return; const e = Engine.answerPhone(G); Sound.play('big'); await this.card({ icon: THEME.tx.callIcon, title: e.title, text: e.text }); },
  async passage() {
    const G = this.G, here = Engine.here(G); if (perkOf(G.S.opt.me) !== 'trap' && this.noActs()) return; const h = G.M.rooms[here].hatch; if (Engine.npcAt(G, ...h)) return this.toast('', 'Someone is standing on it.', 1800); if (!await this.walk(h)) return;
    Sound.play('dark'); const r = Engine.usePassage(G); View.me.x = G.S.pos[0]; View.me.y = G.S.pos[1]; View.drag = { x: 0, y: 0 }; View.light.fill(0); View.snap(); this.refresh(); for (const b of r.found) await this.bodyFound(b); return this.pass();
  },
  traitTags(id) {
    const { S, C } = this.G, ul = el('ul', 'tags'); if (!C.traits[id]) return ul; if (this.G.v3 && Engine.masked(this.G, id)) { ul.append(el('li', 'tag', 'Masked. Ask two questions to see their traits.')); return ul; }
    for (const k in TRAITS) { const v = C.traits[id][k], tr = [...S.ev.filter(e => e.type === 'trace' && e.kind === k), ...(this.G.v2 ? S.ev.filter(e => e.type === 'odd' && e.fact === 'brush' && C.odd[e.who].kind === k).map(e => C.odd[e.who]) : []), ...S.ev.filter(e => e.type === 'told' && e.fact.k === 'brush' && e.fact.kind === k).map(e => e.fact)], hit = tr.some(e => e.val === v); ul.append(el('li', 'tag' + (tr.length ? hit ? ' hit' : ' miss' : ''), TRAITS[k].show(v))); }
    return ul;
  },
  async talk(id) {
    const G = this.G, { S, C } = G, n = S.npcs[id]; if (!await this.walk((x, y) => { const q = Math.abs(x - n.x) + Math.abs(y - n.y); return q > 0 && q <= 2 && G.M.region[G.M.at(x, y)] === G.M.region[G.M.at(n.x, n.y)]; })) return;
    n.face = S.pos[0] > n.x ? 'r' : S.pos[0] < n.x ? 'l' : S.pos[1] < n.y ? 'u' : 'd'; if (n.face === 'u') n.face = 'd'; (S.met || (S.met = {}))[id] = 1; Sound.play('talk'); this.refresh();
    const p = PEOPLE[id], hi = greetLine(G, id), later = []; let shown = null, mode = '', mood = ''; const set = (fn, m = '', f = '') => { shown = fn; mode = m; mood = f; };
    // when time moves with the player it runs on while you talk; what happens meanwhile is shown afterwards
    const step = () => { if (G.flow) { const o = Engine.settle(G, id); View.nudge(o.moves); later.push(o); } this.refresh(); this.save(); if (S.over) this.close(); };
    const draw = () => {
      const a = S.asked[id] || {}, w = el('div', 'who'), t = el('div'), sus = CAST[id], tie = this.ties(id); w.style.setProperty('--c', shade(p.color, .55)); w.append(moodPic(id, mood)); t.append(el('h2', '', p.name), el('p', 'note', p.job + (sus ? ', suspect' : ', witness') + (G.v3 && sus ? `. ${TEMPERS[temperOf(id)].name}: ${TEMPERS[temperOf(id)].note}.` : ''))); if (tie) t.append(el('p', 'tie', tie)); if (sus) t.append(this.traitTags(id)); w.append(t);
      if (mode === 'show') return [w, ...this.exhibitList(id, draw, set, step)];
      const box = el('div'); if (!shown) box.append(el('div', 'say', '"' + hi + '"')); else box.append(shown());
      if (G.v3 && Engine.isMad(G, id)) return [w, box, el('p', 'note', `${P(id)} will not talk to you until ${Engine.clock(S.mad[id])}.`), this.acts(this.btn('Leave', () => this.close(), 'red'))];
      const c = Engine.askCost(G, id), lab = (l, k) => a[k] ? l + ' (heard)' : l, qs = el('div', 'acts'), ask = (k, l, fn) => { const b = this.btn(lab(l, k), () => { if (!a[k]) { if (S.acts < Engine.askCost(G, id)) return this.toast('', 'No actions left.', 1500); this.lastE = Engine.ask(G, id, k); Sound.play('talk'); step(); } set(fn); $('sheet').replaceChildren(...draw()); $('sheet').scrollTop = 0; }); b.disabled = !a[k] && S.acts < c; qs.append(b); };
      ask('w', 'Where were you tonight?', () => this.hours(id)); ask('o', 'Did you notice anything odd?', () => el('div', 'say', '"' + C.odd[id].text + '"')); ask('g', 'What do you know about the others?', () => el('div', 'say', Engine.gossipLine(G, id)));
      if (S.tips && S.tips[id]) { const g = S.tips[id].grief, b = this.btn(g ? 'You wanted to tell me something?' : 'Who did you just see?', () => { const e = Engine.ask(G, id, 's'); Sound.play('clue'); step(); set(() => el('div', 'say', g ? e.text : '"' + e.text + '"')); $('sheet').replaceChildren(...draw()); }, 'red'); b.disabled = !g && S.acts < c; qs.prepend(b); }
      if (Engine.canConfront(G, id)) { const b = this.btn('Confront them about the lie', () => { const e = Engine.confront(G, id); Sound.play('clue'); step(); set(() => el('div', 'say', e.text), '', e.type === 'refuse' ? '' : 'flinch'); $('sheet').replaceChildren(...draw()); }, 'red'); b.disabled = S.acts < 1; qs.append(b); }
      if (G.v3) this.talk3(id, qs, draw, set, step);
      return [w, box, el('p', 'note', G.flow ? `Each new question takes ${this.cost(c) === 'free' ? 'no time, this once' : this.cost(c)}.` : S.acts ? `${S.acts} action${S.acts > 1 ? 's' : ''} left. Each new question costs ${c ? 1 : 'nothing this time'}.` : 'No actions left this turn. You can reread old answers.'), qs, this.acts(this.btn('Leave', () => this.close()))];
    };
    await this.open(draw(), { kind: 'talk' }); if (S.over) return this.finish(); for (const o of later) await this.happen(o);
  },
  // Who somebody is close to. People let it show once you have asked them anything.
  ties(id) { const { S, C } = this.G; if (!this.G.v3 || !S.asked[id]) return ''; const f = C.friends[id], r = C.rivals[id]; return [f && `Close to ${P(f)}.`, r && `Cannot stand ${P(r)}.`].filter(Boolean).join(' '); },
  // The rest of a conversation under the current rules: friends to lean on and evidence to show.
  talk3(id, qs, draw, set, step) {
    const G = this.G, { S, C } = G, sus = C.suspects.includes(id), N = P(id), h = Engine.hushed(G, id), again = () => { $('sheet').replaceChildren(...draw()); $('sheet').scrollTop = 0; };
    if (h) { const f = P(C.friends[id]), b = this.btn(h === 's' ? 'Who was the other one?' : `Press them about ${f}`, () => { const e = Engine.press(G, id); Sound.play('clue'); step(); set(() => el('div', 'say', e.text)); again(); }, 'red'); b.disabled = S.acts < 1; qs.append(b); }
    const can = Engine.canShow(G, id), n = Engine.exhibitsFor(G, id).length, b = this.btn(can ? `Show them something${Engine.showCost(G, id) ? '' : ' (first one is free)'}` : sus && Engine.patience(G, id) < 1 ? 'They have seen enough of your evidence' : 'You have nothing new to show', () => { set(null, 'show'); again(); }); b.disabled = !can || S.acts < Engine.showCost(G, id); if (n || (sus && Engine.patience(G, id) < 1)) qs.append(b);
  },
  exhibitList(id, draw, set, step) {
    const G = this.G, L = el('div', 'hand'), sus = G.C.suspects.includes(id), again = () => { $('sheet').replaceChildren(...draw()); $('sheet').scrollTop = 0; };
    for (const x of Engine.exhibitsFor(G, id)) { const b = el('button', 'proofcard'); b.type = 'button'; b.append(pic(icon(x.icon)), el('span', '', `<b>${cap(x.title)}</b>${x.sub ? `<small>${x.sub}</small>` : ''}`)); b.onclick = () => { const r = Engine.show(G, id, x.key), known = !['react'].includes(r.e.type); Sound.play(r.crack ? 'big' : known ? 'clue' : 'talk'); step(); set(() => { const d = el('div'); d.append(el('div', 'say', r.text)); if (known) d.append(el('p', 'note', `In your case file: ${r.e.title}.`)); return d; }, '', r.mood); again(); }; L.append(b); }
    return [el('h3', '', `Show ${P(id)} what?`), el('p', 'note', sus ? `They will look at ${Engine.patience(G, id)} more thing${Engine.patience(G, id) > 1 ? 's' : ''}. Watch how they take it.` : 'Witnesses may know something about it.'), L, this.acts(this.btn('Back', () => { set(null, ''); again(); }))];
  },
  hours(id) {
    const G = this.G, { S, C, M } = G, know = S.ev.some(e => e.type === 'time'), d = el('div'), t = el('table', 'hours'), W = VOICES[VOICE[id]].where; d.append(el('div', 'say', '"' + W[Math.floor(hashText(S.opt.seed, id, 50) * W.length)] + '"'));
    for (let i = 0; i < 3; i++) { const who = C.saw[id][i], a = checkAlibi(C, S.asked, id, i); let v = ''; if (CAST[id]) v = a.state === 'ok' ? `<br><span class="tag ok">\u2713 ${P(a.by)} confirms</span>` : a.state === 'clash' ? `<br><span class="tag bad">\u2717 ${P(a.by)} disagrees</span>` : ''; const r = el('tr', know && i === C.T ? 'hot' : '', `<td>${SLOTS[i]}</td><td>${M.rooms[C.claim[id][i]].name}, ${who.length ? 'with ' + listNames(who) : 'alone'}${v}</td>`); t.append(r); }
    d.append(t); if (know) d.append(el('p', 'note', `The highlighted hour is the time of death.`)); return d;
  },

  // ---------- end of turn ----------
  // Show what happened while everyone else moved. Resolves true when it should stop the player in their tracks.
  async happen(o) {
    const G = this.G, S = G.S; let stop = false;
    for (const e of o.events) {
      if (['light', 'door', 'phone', 'stir'].includes(e.kind)) { if (e.kind === 'phone' && S.phone) Sound.play('phone'); if (e.kind === 'stir') Sound.play('stir'); this.toast(e.title + '.', e.text, 5200); continue; }
      stop = stop || ['hit', 'scream'].includes(e.kind); Sound.play({ scream: 'bad', hit: 'bad', dark: 'dark', gong: 'gong', note: 'clue', cam: 'big' }[e.kind]); if (e.kind === 'hit') { View.flash = .6; View.flashC = '#d8404a'; }
      const b = e.body != null && S.bodies[e.body]; await this.card({ icon: { hit: 'hand', dark: 'lantern', gong: 'watch', note: 'doc', cam: 'eye' }[e.kind], pic: b ? facePic(b.id, 'dead') : null, color: b ? '#4a4654' : null, title: e.title, text: e.text, extra: e.kind === 'gong' ? 'A good moment to question people.' : b ? S.ev[S.ev.length - 1].text : '' });
    }
    for (const b of o.found) { stop = true; await this.bodyFound(b); }
    return stop;
  },
  async endTurn() {
    if (this.G.flow) { this.sel = null; this.G.S.due += 60; this.G.S.waited = 1; Sound.play('turn'); return this.pass(null, 60); }
    const G = this.G, S = G.S, trip = this.trip; this.sel = null; const o = Engine.endTurn(G); Sound.play('turn'); this.refresh(); if (S.over) return this.finish();
    await View.crowd(o.moves); const stop = await this.happen(o);
    if (trip && !stop) await this.walk(trip); else if (stop) { this.trip = null; View.mark = null; }
  },

  // ---------- case file ----------
  caseFile(tab) {
    const G = this.G, { S, C, M } = G; tab = tab || this.tab || 'who';
    const mark = key => { const v = S.marks[key], b = el('button', 'mark ' + (v || ''), v === 'no' ? '<i>&times;</i>ruled out' : v === 'yes' ? '<i>!</i>accused' : '<i>?</i>open'); if (v === 'yes') b.innerHTML = '<i>!</i>sure'; b.type = 'button'; b.setAttribute('aria-label', 'Mark: ' + (v === 'no' ? 'ruled out' : v === 'yes' ? 'sure' : 'open')); b.onclick = () => { S.marks[key] = v === 'no' ? 'yes' : v === 'yes' ? '' : 'no'; this.save(); const y = $('sheet').scrollTop; $('sheet').replaceChildren(...draw()); $('sheet').scrollTop = y; }; return b; };
    const line = (c, title, subs, key, color) => { const d = el('div', 'line' + (S.marks[key] === 'no' ? ' no' : '')); if (color) d.style.setProperty('--c', color); const t = el('div'); t.append(el('b', '', title)); for (const s of subs) if (s) t.append(typeof s === 'string' ? el('small', '', s) : s); d.append(pic(c), t, mark(key)); return d; };
    const know = S.ev.find(e => e.type === 'time');
    const motives = id => { const c = Engine.motiveClaims(G, id), k = Object.keys(c); return k.length ? k.map(m => `Motive: ${MOTIVES[m].label}` + (c[m].proof ? ' (proof)' : c[m].by.length ? `, says ${listNames(c[m].by)}` : ', overheard')).join('<br>') : 'Motive: unknown. Ask people about the others.'; };
    const seenNear = id => { const l = S.ev.filter(e => e.type === 'sight' && e.pair.includes(id)); return l.length ? 'Seen near trouble: ' + l.map(e => `${M.rooms[e.room].name}, ${Engine.clock(e.at)}`).join('; ') + '.' : ''; };
    const heard = G.v3 ? Engine.heard(G) : Object.keys(S.asked).filter(p => S.asked[p].o).map(p => ({ by: p, ...C.odd[p] }));
    const more = id => { // what the current rules add to a suspect's entry
      if (!G.v3) return []; const n = S.pat[id] || 0, f = k => S.ev.filter(e => e.type === k), held = f('held').find(e => e.pair.includes(id));
      return [this.ties(id), f('slip').some(e => e.who === id) ? `Slipped up about the ${M.rooms[C.scene].name}.` : '', held ? `Seen near the murder weapon, says ${P(held.who)}.` : '', f('sold').some(e => e.about === id) ? 'Paid for a false alibi.' : '', f('line').some(e => e.gone.includes(id)) ? 'The exchange says they were not where they claim.' : '', n && !S.broke[id] ? `Shown ${n} thing${n > 1 ? 's' : ''}. ${TEMPERS[temperOf(id)].name}: ${TEMPERS[temperOf(id)].note}.` : ''];
    };
    const draw = () => {
      const bar = el('div', 'tabs'); bar.setAttribute('role', 'tablist'); for (const [k, l] of [['who', 'Who'], ['what', 'What'], ['where', 'Where'], ['clues', 'Clues'], ['alibi', 'Alibis']]) { const b = el('button', '', l); b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', tab === k); b.onclick = () => { tab = this.tab = k; Coach.saw(k); $('sheet').replaceChildren(...draw()); $('sheet').scrollTop = 0; }; bar.append(b); } const X = el('button', 'x', '&times;'); X.setAttribute('aria-label', 'Close case file'); X.onclick = () => this.close(); bar.append(X);
      const out = [bar];
      if (tab === 'who') { out.push(el('p', 'note', G.v2 ? 'Red traits match a trace or a witness. Struck-out traits do not.' : 'Red traits match a trace you found. Struck-out traits do not.')); for (const id of C.suspects) { const met = S.met && S.met[id], a = know && checkAlibi(C, S.asked, id, C.T), why = S.cleared['s:' + id], docs = S.ev.filter(e => e.type === 'motive' && e.who === id), talk = S.ev.filter(e => ['gossip', 'over'].includes(e.type) && e.about === id && !/barely knew/.test(e.text)); let al = 'Alibi: '; al += !know ? 'time of death unknown' : !a ? 'not asked yet' : `${M.rooms[a.room].name} at ${SLOTS[C.T]}. ` + (a.state === 'ok' ? `${P(a.by)} confirms it.` : a.state === 'clash' ? `${P(a.by)} says that is not true.` : 'Nobody confirms it.'); out.push(line(portrait(id), CAST[id].name, [met ? this.traitTags(id) : 'Not met yet. Talk to them to see their traits.', al, G.v2 ? motives(id) : docs.length ? 'Motive: ' + docs.map(e => e.title.split(':')[0]).join(', ') + ' (proof)' : talk.length ? 'Motive: only rumours so far' : '', G.v2 ? seenNear(id) : '', ...more(id), why ? { secret: 'Cleared: their secret explains the lie.', confessed: 'Cleared: they confessed their secret.', phone: THEME.tx.clearedBy, eyes: 'Cleared: in your sight during a murder.', line: 'Cleared: the exchange puts them in another room.' }[why] : ''], 's:' + id, shade(CAST[id].color, .55))); } }
      if (tab === 'what') for (const g in GROUPS) { out.push(el('h3', '', GROUPS[g].label)); for (const w in WEAPONS) if (WEAPONS[w].group === g) { const e = S.ev.find(e => e.w === w && ['used', 'weapon', 'phone'].includes(e.type)), why = S.cleared['w:' + w], hear = heard.filter(h => h.w === w).map(h => `${P(h.by)}: "${h.text}"`); out.push(line(icon(w), WEAPONS[w].name, [e && e.type === 'used' ? `The murder weapon. Found in the ${M.rooms[e.room].name}.` : why ? { clean: 'Found unused.', wound: 'Does not fit the wound.', phone: THEME.tx.labBy }[why] : 'Not found yet.', ...hear], 'w:' + w)); } }
      if (tab === 'where') for (const r of M.roomIds) { const sc = S.sceneKnown === r || S.ev.find(e => e.type === 'scene' && e.room === r), sg = S.signs && S.signs[r], nz = G.v2 && (heard.find(h => h.k === 'noise' && h.zone === M.rooms[r].zone) || {}).by, n = M.spots[r].length, done = M.spots[r].filter(s => S.searched[s.id]).length, was = know ? Object.keys(S.asked).filter(p => S.asked[p].w && C.claim[p][C.T] === r) : [], hear = [...heard.filter(h => h.room === r && ['calm', 'alive', 'mess', ...(G.v3 ? ['stash'] : [])].includes(h.k)).map(h => `${P(h.by)}: "${h.text}"`), ...S.ev.filter(e => e.type === 'line' && e.at === r).map(e => e.text), ...S.ev.filter(e => e.type === 'slip' && e.where === r).map(e => `${P(e.who)} let this room slip.`)]; const c = cv(16, 16), F = FLOOR[M.rooms[r].floor]; FLOORS[F[0]](brush(c.getContext('2d')), 3, 4, F[1], F[2], F[3]); out.push(line(c, M.rooms[r].name, [sc ? 'The murder happened here.' : sg ? `One sign found: ${sg.scuff ? 'a scuffle' : 'a torn button'}. You need two.` : S.cleared['r:' + r] ? 'The dust on the body does not come from here.' : '', `${cap(M.D.residue[M.rooms[r].res])}, ${M.D.zones[M.rooms[r].zone]}. ${done} of ${n} searched.`, was.length ? `At ${SLOTS[C.T]}: ${listNames(was)} (by their own word).` : '', nz ? `${P(nz)} heard the noise come from this part.` : '', ...hear], 'r:' + r)); }
      if (tab === 'clues') { if (!S.ev.length) out.push(el('p', '', 'No clues yet. Start with the body.')); const hard = S.ev.filter(e => e.solid).reverse(), soft = S.ev.filter(e => !e.solid).reverse(); const row = e => { const d = el('div', 'line'); d.style.gridTemplateColumns = '56px 1fr'; d.append(pic(icon(e.icon === 'phone' ? THEME.tx.callIcon : e.icon)), el('div', '', `<b>${e.title}</b><small>${e.text}</small><small>${Engine.clock(e.turn)}, ${Engine.roomName(G, e.room)}</small>`)); return d; }; if (hard.length) out.push(el('h3', '', 'Proof'), ...hard.map(row)); if (soft.length) out.push(el('h3', '', 'Things people said'), ...soft.map(row)); }
      if (tab === 'alibi') { const ids = [...C.suspects, ...C.witnesses].filter(p => S.asked[p] && S.asked[p].w); if (!ids.length) out.push(el('p', '', 'Ask people where they were tonight. Their answers are compared here.')); else { const w = el('div', 'alib'), t = el('table'); t.innerHTML = '<tr><th>Name</th>' + SLOTS.map((s, i) => `<th class="${know && i === C.T ? 'hot' : ''}">${s}</th>`).join('') + '</tr>' + ids.map(p => `<tr><th>${P(p)}</th>` + [0, 1, 2].map(i => { const a = checkAlibi(C, S.asked, p, i), s = C.saw[p][i]; return `<td class="${CAST[p] ? a.state : ''} ${know && i === C.T ? 'hot' : ''}">${CAST[p] ? `<span class="sym">${{ ok: '\u2713 confirmed', clash: '\u2717 clash', open: '? unproven' }[a.state]}</span>` : ''}${M.rooms[a.room].name}<br>${s.length ? 'with ' + s.map(P).join(', ') : 'alone'}</td>`; }).join('') + '</tr>').join(''); w.append(t); out.push(el('p', 'note', 'Suspects only: \u2713 means someone else confirms it, \u2717 means it clashes with another statement, ? means nobody can say.' + (know ? ' The red frame is the hour of the murder.' : '')), w); } }
      return out;
    };
    const shown = this.open(draw(), { cls: 'tall', kind: 'file' }); Coach.saw(tab); return shown;
  },
  async mapSheet() {
    const G = this.G, { S, C, M } = G, box = el('div', 'mapbox'), c = pic(View.base), x = c.getContext('2d'); box.style.maxWidth = M.H > M.W * 1.3 ? '330px' : '560px'; x.fillStyle = 'rgba(31,16,41,.45)'; x.fillRect(0, 0, c.width, c.height); box.append(c);
    const pc = (v, t) => v / t * 100 + '%'; let go = null;
    for (const k of ['hub', ...M.roomIds]) { const r = M.rooms[k].r, m = S.marks['r:' + k], b = el('button', 'spot ' + (m || ''), `<span>${M.rooms[k].name}${S.locked[k] > S.turn ? '<br>(locked)' : ''}${S.phone && S.phone.room === k ? '<br>' + THEME.tx.callMap : ''}${this.heardNoise() && S.fresh.room === k ? '<br>noise!' : ''}</span>`); b.type = 'button'; Object.assign(b.style, { left: pc(r[0], M.W), top: pc(r[1], M.H), width: pc(r[2], M.W), height: pc(r[3], M.H) }); b.onclick = () => { go = k; this.close(); }; box.append(b); }
    const dot = (id, x, y, cls) => { const d = el('div', 'dot ' + cls); d.style.setProperty('--c', shade(PEOPLE[id].color, .6)); d.style.left = pc(x, M.W); d.style.top = pc(y, M.H); d.append(facePic(id)); d.title = PEOPLE[id].name; box.append(d); };
    if (G.v3) for (const r of S.cams) box.children[1 + ['hub', ...M.roomIds].indexOf(r)].classList.add('cam');
    const by = {}; for (const id in S.npcs) { if (!S.npcs[id].alive) continue; const live = perkOf(S.opt.me) === 'pitch' || Engine.canSee(G, S.npcs[id].x, S.npcs[id].y) || (S.cams && S.cams.includes(Engine.roomAt(G, S.npcs[id].x, S.npcs[id].y))), at = live ? { room: Engine.roomAt(G, S.npcs[id].x, S.npcs[id].y), turn: S.turn } : S.seenAt[id]; if (!at || !M.rooms[at.room]) continue; const n = by[at.room] = (by[at.room] || 0) + 1, r = M.rooms[at.room].r; dot(id, r[0] + .9 + ((n - 1) % 5) * 2, r[1] + r[3] - .5 - Math.floor((n - 1) / 5) * 2, live ? '' : 'old'); }
    dot(S.opt.me, S.pos[0] + .5, S.pos[1] + .5, 'me');
    const cams = G.v3 && THEME.rule.k === 'cams', hint = 'Tap a room to walk there. Faded faces show where you last saw someone.' + (perkOf(S.opt.me) === 'pitch' ? ' You can hear where everyone is.' : ''), note = el('p', 'note', hint), body = [this.btn('Close', () => this.close(), 'small close'), el('h2', '', M.D.name), note]; let hack = false;
    if (cams) { const b = this.btn(S.hacks ? `Hack a camera (${S.hacks} left, ${this.cost(1)})` : 'No hacks left', () => { hack = !hack; b.classList.toggle('red', hack); note.textContent = hack ? 'Tap the room you want to watch. The camera stays on all night.' : hint; }); b.disabled = !S.hacks || S.acts < 1; body.push(b); if (S.cams.length) body.push(el('p', 'note', `Watching: ${S.cams.map(r => M.rooms[r].name).join(', ')}.`)); }
    await this.open([...body, box], { cls: 'dark', kind: 'map' });
    if (go && hack) { if (go === 'hub' || S.cams.includes(go)) return this.toast('', go === 'hub' ? 'The hall has no camera.' : 'That camera is already on.', 2200); Engine.hack(G, go); Sound.play('clue'); this.refresh(); const who = Object.keys(S.npcs).filter(id => S.npcs[id].alive && Engine.roomAt(G, S.npcs[id].x, S.npcs[id].y) === go); await this.card({ icon: 'eye', title: `Camera: ${M.rooms[go].name}`, text: (who.length ? `You see ${listNames(who)}.` : 'Nobody in there right now.') + ' The map shows who comes and goes.', extra: 'If the killer is busy in there, you will see it.' }); return this.pass(); }
    if (go && go !== Engine.here(G)) { View.drag = { x: 0, y: 0 }; if (S.locked[go] > S.turn && !S.tools.key) return this.toast('', `The ${M.rooms[go].name} is locked.`, 2200); await this.walk((x, y) => M.region[M.at(x, y)] === go && M.t[M.at(x, y)] === T_FLOOR); }
  },

  // ---------- accusing ----------
  async accuse() {
    const G = this.G, { S, C, M } = G, pick = this.guess = this.guess || {}; const sure = p => Object.keys(S.marks).find(k => k.startsWith(p) && S.marks[k] === 'yes'); pick.s = pick.s || (sure('s:') || '').slice(2); pick.w = pick.w || (sure('w:') || '').slice(2); pick.r = pick.r || (sure('r:') || '').slice(2); if (!C.suspects.includes(pick.s)) pick.s = ''; if (!M.rooms[pick.r]) pick.r = ''; if (!MOTIVES[pick.m]) pick.m = '';
    const draw = () => {
      const o = (k, id, label, c, cls, color) => { const b = el('button', 'opt ' + cls + (S.marks[k + ':' + id] === 'no' ? ' no' : '')); b.type = 'button'; if (c) b.append(pic(c)); b.append(label); if (color) b.style.setProperty('--c', color); b.setAttribute('aria-pressed', pick[k] === id); b.onclick = () => { pick[k] = id; const y = $('sheet').scrollTop; $('sheet').replaceChildren(...draw()); $('sheet').scrollTop = y; }; return b; };
      const a = el('div', 'grid6'), b = el('div', 'grid3'), c = el('div', 'grid3'); for (const s of C.suspects) a.append(o('s', s, CAST[s].short, portrait(s), 'f', shade(CAST[s].color, .55))); for (const w in WEAPONS) b.append(o('w', w, WEAPONS[w].name, icon(w), '')); for (const r of M.roomIds) c.append(o('r', r, M.rooms[r].name, null, ''));
      const y = el('div', 'grid3'), v2 = G.v2; if (v2) for (const m in MOTIVES) y.append(o('m', m, MOTIVES[m].label, null, '')); const cl = v2 && pick.s ? Engine.motiveClaims(G, pick.s) : {}, kn = Object.keys(cl);
      const ready = pick.s && pick.w && pick.r && (!v2 || pick.m), go = this.btn(ready ? `Accuse ${CAST[pick.s].short}: ${WEAPONS[pick.w].name}, ${M.rooms[pick.r].name}${v2 ? ', ' + MOTIVES[pick.m].label.toLowerCase() : ''}` : 'Pick one of each', () => this.close('go'), 'red'); go.disabled = !ready;
      return [this.btn('Close', () => this.close(), 'small close'), el('h2', '', 'Name the killer'), el('p', '', `All ${v2 ? 'four' : 'three'} must be right. You have ${S.acc} accusation${S.acc > 1 ? 's' : ''} left.` + (G.v3 ? ` Then you need ${G.L.need} points of proof in front of everyone, or they run.` : '')), el('h3', '', 'Who'), a, el('h3', '', 'With what'), b, el('h3', '', 'Where'), c, ...(v2 ? [el('h3', '', 'Why'), ...(pick.s ? [el('p', 'note', kn.length ? `Heard about ${CAST[pick.s].short}: ` + kn.map(m => MOTIVES[m].label.toLowerCase() + (cl[m].proof ? ' (proof)' : cl[m].by.length ? ` (${listNames(cl[m].by)})` : ' (overheard)')).join(', ') + '.' : `You have heard nothing about why ${CAST[pick.s].short} would do it.`)] : []), y] : []), this.acts(go)];
    };
    if (await this.open(draw(), { kind: 'accuse' }) !== 'go') return; if (G.v3) return Finale.run({ ...pick }); const r = Engine.accuse(G, pick.s, pick.w, pick.r, pick.m); this.refresh(); if (r.right) { Sound.play('win'); return this.finish(); }
    Sound.play('lose'); await this.card({ pic: facePic(pick.s), color: shade(CAST[pick.s].color, .55), title: 'The room falls silent', text: `Something does not add up. ${r.hits} of your ${G.v2 ? 4 : 3} answers ${r.hits === 1 ? 'was' : 'were'} right.`, extra: S.over ? 'That was your last accusation.' : `${S.acc} accusation${S.acc > 1 ? 's' : ''} left. Think it over.` }); if (S.over) return this.finish();
  },

  // ---------- the reveal ----------
  async finish() {
    const G = this.G, { S, C, M } = G, K = P(C.killer), V = P(C.victim), W = WEAPONS[C.weapon].name.toLowerCase(), R = r => 'the ' + M.rooms[r].name, sw = SLOT_WORDS; store.del('save'); this.trip = null; View.mark = null;
    if (!S.counted) { S.counted = 1; const r = store.get('stats') || { played: 0, solved: 0, best: 0, streak: 0 }; r.played++; if (S.over.win) { r.solved++; r.streak++; r.best = Math.max(r.best, S.over.score.total); } else r.streak = 0; store.set('stats', r); this.news = Career.record(G); }
    if (!S.over.win) { Sound.play('lose'); await this.card({ icon: 'moon', title: S.over.why === 'time' ? 'Dawn breaks' : S.over.why === 'ran' ? 'They got away' : 'The case slips away', text: S.over.why === 'time' ? THEME.tx.lawEnd : S.over.why === 'ran' ? `By the time ${THEME.tx.law}, ${K} is long gone.` : THEME.tx.lost, ok: 'Show me what happened' }); }
    const spot = (r, k = 0) => { const f = M.free[r], c = M.rooms[r].r, m = [c[0] + c[2] / 2, c[1] + c[3] / 2], l = f.slice().sort((a, b) => Math.hypot(a[0] - m[0], a[1] - m[1]) - Math.hypot(b[0] - m[0], b[1] - m[1])); const a = l[0]; return k ? l.find(b => b[1] === a[1] && Math.abs(b[0] - a[0]) === 1) || l[1] : a; };
    const fin = C.spots, hid = Object.keys(fin).find(s => fin[s].k === 'used'), hideR = hid ? hid.split(':')[0] : C.hide;
    const steps = [
      { room: C.home[C.weapon], who: [C.killer], text: `${K} had a reason: ${MOTIVES[C.motives[C.killer]].label.toLowerCase()}. It began in ${R(C.home[C.weapon])}, where ${K} picked up the ${W}.` },
      { room: C.scene, who: [C.killer, C.victim], text: `At ${sw[C.T]}, ${K} met ${V} alone in ${R(C.scene)}. Only one of them walked out.` },
      { room: 'hub', who: [C.killer], text: `${K} moved the body to ${R('hub')} so nobody would look in ${R(C.scene)}.` },
      { room: hideR, who: [C.killer], text: `The ${W} ended up in ${R(hideR)}.` + (S.kills ? ` Then ${K} went after ${listNames(S.bodies.slice(1).map(b => b.id))} for knowing too much.` : '') },
      { room: C.claim[C.killer][C.T], who: C.accomplice ? [C.accomplice] : [...C.suspects, ...C.witnesses].filter(p => p !== C.killer && C.loc[p][C.T] === C.claim[C.killer][C.T]).slice(0, 2), text: `The lie: ${K} claimed to be in ${R(C.claim[C.killer][C.T])}. ` + (C.accomplice ? `${P(C.accomplice)} was paid to agree.` : '') + Object.keys(C.liars).map(l => ` ${P(l)} lied too, but only to hide ${C.liars[l].secret.did}.`).join('') }
    ];
    for (let i = 0; i < steps.length; i++) { const s = steps[i], a = s.who.map((id, k) => { const q = spot(s.room, k); return { id, x: q[0], y: q[1], dir: s.who.length > 1 ? (k ? 'l' : 'r') : 'd' }; }); const m = spot(s.room); View.scene = { room: s.room, actors: a, at: { x: m[0], y: m[1] + 3 } }; View.drag = { x: 0, y: 0 }; if (i === 1) { Sound.play('bad'); View.flash = .5; View.flashC = '#d8404a'; } else Sound.play('talk'); await this.open([el('h2', '', S.over.win ? 'How it was done' : 'What you missed'), el('p', '', s.text), this.acts(this.btn(i < steps.length - 1 ? 'Next' : 'Close the case', () => this.close(), 'red'))], { clear: true, closable: false }); }
    const w = el('div', 'who'), t = el('div'); w.style.setProperty('--c', shade(CAST[C.killer].color, .55)); w.append(facePic(C.killer)); t.append(el('h2', '', S.over.win ? 'Case closed' : 'Case unsolved'), el('p', '', `${CAST[C.killer].name}, with the ${WEAPONS[C.weapon].name}, in ${R(C.scene)}.` + (G.v2 ? ` Motive: ${MOTIVES[C.motives[C.killer]].label.toLowerCase()}.` : ''))); w.append(t); const body = [w];
    if (S.over.win) { const q = S.over.score, tb = el('table', 'score'); tb.innerHTML = q.parts.map(p => `<tr><td>${Engine.tt(G, p[0])}</td><td>${p[1]}</td></tr>`).join('') + `<tr><td>${G.L.name} difficulty</td><td>&times;${q.mult}</td></tr><tr><td>Total</td><td>${q.total}</td></tr>`; const rk = el('div', 'who'); rk.style.gridTemplateColumns = '84px 1fr'; rk.append(el('div', 'rank', q.rank), tb); body.push(rk); }
    const nw = this.news; this.news = null; if (nw) { body.push(Career.bar(nw.xp)); if (nw.rank) body.push(el('p', 'up', `New rank: ${RANKS[nw.rank][0]}!` + (nw.twists.length ? ` New twist unlocked: ${nw.twists.map(k => TWISTS3[k].name).join(', ')}. Pick it on the title screen.` : ''))); if (nw.badges.length) { const g = el('div', 'badges'); for (const k of nw.badges) g.append(Career.badge(k, 1)); body.push(el('h3', '', nw.badges.length > 1 ? 'New badges' : 'New badge'), g); } }
    const o = S.opt; body.push(this.acts(this.btn('New case, same setup', () => this.close('again'), 'red'), this.btn('Retry this exact case', () => this.close('same')), this.btn('Back to title', () => this.close('title'))), el('p', 'note', 'Case code: ' + codeOf(o)));
    const r = await this.open(body, { cls: 'dark', closable: false }); View.scene = null; this.guess = null; this.busy = false; if (r === 'again') this.start({ ...o, seed: this.newSeed(), v: RULES }); else if (r === 'same') this.start({ ...o }); else this.toTitle();
  }
};
App.boot();

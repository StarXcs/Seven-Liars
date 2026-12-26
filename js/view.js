// Camera, lighting, weather and animation. Reads the game state, never changes it.
// ANIM draws the moving parts of themed furniture. x and y are the lamp point from LIGHTS.
const flick = (t, i, m) => Math.floor((Math.sin(t / 95 + i * 2.1) + 1) * m);
const fire = (n, w) => (b, x, y, t, l) => { for (let i = 0; i < n; i++) { const h = 3 + flick(t, i + l.x, 2.2); b.fillStyle = i % 2 ? '#e8622a' : '#f08a30'; b.fillRect(x - w + i * 2, y + 2 - h, 2, h); } b.fillStyle = '#f8d060'; b.fillRect(x - (w >> 1), y - flick(t, l.x, 1.2), Math.max(2, w), 2 + flick(t, l.x, 1.2)); };
const LED = ['#6cff8a', '#ff4ab0', '#4af0ff', '#ffe04a'];
const ANIM = {
  brazier: fire(5, 5), torchpost: fire(3, 3), forge: fire(9, 9), oven: fire(7, 7), spit: fire(8, 8), walltorch: (b, x, y, t, l) => fire(2, 2)(b, x, y - 5, t, l),
  cauldron: (b, x, y, t) => { for (let i = 0; i < 3; i++) { const q = (t / 700 + i / 3) % 1; b.fillStyle = `rgba(170,250,170,${1 - q})`; b.fillRect(x - 5 + i * 4, y - Math.floor(q * 9), 2, 2); } },
  dancefloor: (b, x, y, t) => { const C = ['#ff4ab0', '#4af0ff', '#ffe04a', '#a878ff'], k = Math.floor(t / 420); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { b.globalAlpha = (i + j + k) % 3 ? .28 : .8; b.fillStyle = C[(i * 2 + j + k) % 4]; b.fillRect(x - 31 + i * 16, y - 23 + j * 16, 14, 14); } b.globalAlpha = 1; },
  server: (b, x, y, t, l) => { for (let i = 0; i < 7; i++) if (hash(i, l.x, Math.floor(t / 260)) > .5) { b.fillStyle = LED[(i + l.x) % 4]; b.fillRect(x - 5 + (i % 2) * 2, y - 11 + i * 4, 1, 1); } },
  monitors: (b, x, y, t) => { const k = Math.floor(t / 160); b.fillStyle = 'rgba(200,255,255,.5)'; b.fillRect(x - 14, y - 8 + k % 7, 12, 1); b.fillRect(x + 2, y - 8 + (k + 3) % 7, 12, 1); },
  holotable: (b, x, y, t) => { const w = Math.abs(Math.sin(t / 600)) * 7 + 2; b.fillStyle = 'rgba(160,250,255,.75)'; b.fillRect(Math.round(x - w), y - 13, Math.round(w * 2), 1); b.fillRect(Math.round(x - w / 2), y - 17, Math.round(w), 9); b.fillStyle = 'rgba(74,240,255,.25)'; b.fillRect(x - 8, y - 18, 16, 18); },
  holofount: (b, x, y, t) => { for (let i = 0; i < 8; i++) { const q = (t / 1100 + i / 8) % 1; b.fillStyle = i % 2 ? `rgba(255,74,176,${1 - q})` : `rgba(74,240,255,${1 - q})`; b.fillRect(Math.round(x - 1 + Math.sin(i * 2.4) * q * 13), Math.round(y + 8 - q * 26), 2, 2); } },
  holoring: (b, x, y, t) => { for (let i = 0; i < 10; i++) { const a = t / 1500 + i * .628; b.fillStyle = i % 2 ? '#aef6ff' : '#ff4ab0'; b.fillRect(Math.round(x + Math.cos(a) * 38), Math.round(y + Math.sin(a) * 24), 2, 2); } },
  reactorcore: (b, x, y, t) => { const w = 5 + Math.sin(t / 300) * 3; b.fillStyle = 'rgba(255,255,255,.7)'; b.fillRect(Math.round(x - w / 2), Math.round(y - w), Math.round(w), Math.round(w * 2)); },
  coil: (b, x, y, t, l) => { if (hash(Math.floor(t / 90), l.x) > .62) { b.fillStyle = '#d8faff'; let q = x; for (let i = 0; i < 6; i++) { q += hash(i, Math.floor(t / 90), l.x) > .5 ? 2 : -2; b.fillRect(q, y - 6 + i * 2, 2, 2); } } },
  neonsign: (b, x, y, t, l) => { if (hash(Math.floor(t / 120), l.x) > .9) { b.fillStyle = 'rgba(12,8,24,.7)'; b.fillRect(x - 6, y - 6, 12, 12); } },
  aquarium: (b, x, y, t) => { const q = (t / 2600) % 1; b.fillStyle = '#ffd23a'; b.fillRect(Math.round(x - 13 + q * 24), y + 2, 3, 2); b.fillStyle = 'rgba(220,250,255,.8)'; b.fillRect(x + 9, Math.round(y + 7 - ((t / 1400) % 1) * 14), 1, 1); },
  arcade: (b, x, y, t, l) => { const k = Math.floor(t / 220 + l.x); b.fillStyle = LED[k % 4]; b.fillRect(x - 4 + k % 7, y - 3 + (k * 3) % 5, 1, 1); b.fillRect(x + 3 - k % 6, y - 2, 2, 1); },
  holoscreen: (b, x, y, t) => { b.fillStyle = 'rgba(255,255,255,.18)'; b.fillRect(x - 30, y - 11 + Math.floor(t / 90) % 21, 60, 1); b.fillStyle = '#ffe04a'; b.fillRect(Math.round(x - 24 + ((t / 5000) % 1) * 44), y - 6, 3, 2); }
};
const View = {
  t: 0, zoom: 2, cam: { x: 0, y: 0 }, drag: { x: 0, y: 0 }, G: null, walkers: {}, me: null, scene: null, flash: 0, parts: [], glowC: {},
  init(canvas) { this.c = canvas; this.x = canvas.getContext('2d'); this.buf = cv(10, 10); this.b = this.buf.getContext('2d'); this.calm = matchMedia('(prefers-reduced-motion:reduce)').matches; this.resize(); addEventListener('resize', () => this.resize()); let last = 0; const loop = ts => { requestAnimationFrame(loop); if (ts - last < 30) return; const dt = Math.min(80, ts - last); last = ts; if (this.G && !document.hidden) { this.t += dt; this.draw(dt); } }; requestAnimationFrame(loop); },
  resize() { const r = this.c.getBoundingClientRect(), d = Math.min(3, devicePixelRatio || 1); this.w = Math.max(50, r.width); this.h = Math.max(50, r.height); this.d = d; this.c.width = Math.round(this.w * d); this.c.height = Math.round(this.h * d); if (!this.userZoom) this.zoom = this.w > 1100 ? 3 : this.w > 700 ? 2.5 : 2; this.fit(); },
  fit() { this.vw = Math.ceil(this.w / this.zoom) + 1; this.vh = Math.ceil(this.h / this.zoom) + 1; this.buf.width = this.vw; this.buf.height = this.vh; },
  cycleZoom() { const z = [1.5, 2, 3]; this.userZoom = 1; this.zoom = z[(z.findIndex(v => v >= this.zoom) + 1) % 3]; this.fit(); this.snap(); },
  setGame(G) {
    this.G = G; this.walkers = {}; this.scene = null; this.me = { x: G.S.pos[0], y: G.S.pos[1], f: 0 }; this.base = paintMap(G.M);
    this.lightC = cv(G.M.W, G.M.H); this.lx = this.lightC.getContext('2d'); this.light = new Float32Array(G.M.W * G.M.H).fill(.1); this.img = this.lx.createImageData(G.M.W, G.M.H);
    this.lamps = G.M.furn.filter(f => LIGHTS[f.type]).map(f => { const l = LIGHTS[f.type]; return { x: f.x * 16 + l[0], y: f.y * 16 + l[1], r: l[2], hot: l[3], c: l[4], tx: f.x, ty: f.y, f }; });
    const D = G.M.D; this.air = D.sky === 'snow' ? 'snow' : D.fly ? 'fly' : D.leaves ? 'leaf' : 'rain';
    this.lamps.push(...(G.M.glows || []));
    this.parts = Array.from({ length: ['night', 'space'].includes(D.sky) ? 0 : this.air === 'fly' ? 46 : this.air === 'leaf' ? 60 : 170 }, () => ({ x: Math.random(), y: Math.random(), v: .6 + Math.random() * .7 }));
    this.drag = { x: 0, y: 0 }; this.snap();
  },
  focus() { if (this.scene) return this.scene.at; return this.me; },
  target() { const f = this.focus(); return { x: f.x * 16 + 8 - this.vw / 2 + this.drag.x, y: f.y * 16 + 4 - this.vh / 2 + this.drag.y }; },
  snap() { if (this.me) this.cam = this.target(); },
  tileAt(cx, cy) { const wx = cx / this.zoom + this.cam.x, wy = cy / this.zoom + this.cam.y; return { x: Math.floor(wx / 16), y: Math.floor(wy / 16), wx, wy }; },
  glow(r, warm) { const k = r + '|' + warm; if (this.glowC[k]) return this.glowC[k]; const c = cv(r * 2, r * 2), x = c.getContext('2d'), g = x.createRadialGradient(r, r, 0, r, r, r); const q = typeof warm === 'string' ? warm : warm ? '255,150,60' : '150,190,255'; g.addColorStop(0, `rgba(${q},.55)`); g.addColorStop(.4, `rgba(${q},.22)`); g.addColorStop(1, `rgba(${q},0)`); x.fillStyle = g; x.fillRect(0, 0, r * 2, r * 2); return this.glowC[k] = c; },
  // walk the player's figure along a path; resolves when done
  async slide(who, tiles, ms) {
    if (this.calm) { const l = tiles[tiles.length - 1]; who.x = l[0]; who.y = l[1]; return; }
    for (const [x, y] of tiles) { const sx = who.x, sy = who.y, s = performance.now(); who.dir = x > sx ? 'r' : x < sx ? 'l' : y > sy ? 'd' : 'u'; who.moving = 1;
      await new Promise(ok => { const f = n => { const k = Math.min(1, (n - s) / ms); who.x = sx + (x - sx) * k; who.y = sy + (y - sy) * k; k < 1 ? requestAnimationFrame(f) : ok(); }; requestAnimationFrame(f); }); }
    who.moving = 0;
  },
  // When time moves with the player, people keep walking on their own while you do things.
  nudge(moves, ms = 140) {
    for (const [id, from, ...go] of moves) {
      let w = this.walkers[id]; if (w && w.q) { w.q.push(...go); continue; } if (![from, ...go].some(([x, y]) => Engine.canSee(this.G, x, y))) continue;
      w = this.walkers[id] = { x: from[0], y: from[1], moving: 1, q: go.slice() }; (async () => { while (w.q.length) { const t = w.q.shift(); await this.slide(w, [t], w.q.length > 2 ? ms / 2 : ms); } if (this.walkers[id] === w) delete this.walkers[id]; })();
    }
  },
  async quiet(max) { const t = performance.now(); while (Object.keys(this.walkers).length && performance.now() - t < max) await new Promise(r => setTimeout(r, 30)); },
  async crowd(moves) {
    const { G } = this, jobs = [];
    for (const id in moves) { const p = moves[id]; if (!p.some(([x, y]) => Engine.canSee(G, x, y))) continue; const w = this.walkers[id] = { x: p[0][0], y: p[0][1], moving: 1 }; jobs.push(this.slide(w, p.slice(1), 62).then(() => { delete this.walkers[id]; })); }
    await Promise.all(jobs);
  },
  draw(dt) {
    const { G, b, vw, vh } = this, { M, S } = G, T = this.target(), k = this.calm ? 1 : Math.min(1, dt / 130);
    this.cam.x += (T.x - this.cam.x) * k; this.cam.y += (T.y - this.cam.y) * k;
    const ox = Math.round(this.cam.x), oy = Math.round(this.cam.y), sc = this.scene, t = this.t;
    b.globalCompositeOperation = 'source-over'; b.globalAlpha = 1; b.imageSmoothingEnabled = false;
    b.fillStyle = sc ? '#130a2c' : { rain: '#16192c', night: '#14163a', snow: '#363959', moat: '#1a1f33', forest: '#16192a', city: '#130e2c', roofs: '#16112f', space: '#100a26' }[M.D.sky]; b.fillRect(0, 0, vw, vh);
    if (M.D.sky === 'night') { b.fillStyle = '#2a4f84'; for (let i = 0; i < 90; i++) { const wy = (i * 37) % (M.H * 16 + 200) - 100, wx = ((i * 113 + t * .012 * (1 + i % 3)) % (M.W * 16 + 300)) - 150; b.fillRect(Math.round(wx) - ox, wy - oy, 6 + i % 7, 1); } }
    b.drawImage(this.base, -ox, -oy);
    if (M.D.sky === 'night') { b.fillStyle = 'rgba(143,220,238,.5)'; for (let i = 0; i < 26; i++) { const wy = (i * 61) % (M.H * 16), wx = ((i * 97 + t * .02) % (M.W * 16 + 200)) - 100, ti = M.at(Math.floor(wx / 16), Math.floor(wy / 16)); if (wx > 0 && wx < M.W * 16 && M.t[ti] === T_VOID) b.fillRect(Math.round(wx) - ox, wy - oy, 9, 1); } }
    if (M.D.sky === 'moat' || M.D.sky === 'space') for (let i = 0; i < 40; i++) { const sp = M.D.sky === 'space', wx = (i * 97 + (sp ? 0 : t * .008)) % (M.W * 16), wy = (i * 61) % (M.H * 16), ti = M.at(Math.floor(wx / 16), Math.floor(wy / 16)); if (M.t[ti] !== T_VOID) continue; if (sp) { b.fillStyle = `rgba(255,255,255,${.25 + .6 * Math.abs(Math.sin(t / 700 + i))})`; b.fillRect(Math.round(wx) - ox, wy - oy, i % 5 ? 1 : 2, i % 5 ? 1 : 2); } else { b.fillStyle = 'rgba(150,210,215,.4)'; b.fillRect(Math.round(wx) - ox, wy - oy, 7, 1); } }
    const at = (x, y) => [x * 16 - ox, y * 16 - oy];
    // footprints in the snow
    for (const p of S.prints) { const [x, y] = at(p[0], p[1]); b.globalAlpha = .55 - (S.turn - p[2]) * .13; b.fillStyle = '#6f86a8'; if ('lr'.includes(p[4])) { b.fillRect(x + 3, y + 7, 3, 2); b.fillRect(x + 10, y + 11, 3, 2); } else { b.fillRect(x + 4, y + 4, 2, 3); b.fillRect(x + 9, y + 10, 2, 3); } b.globalAlpha = 1; }
    // hatches you know about
    if (!sc) for (const r in S.pass) { const h = M.rooms[r].hatch, [x, y] = at(h[0], h[1]); b.drawImage(icon('hatch'), x - 1, y - 1); }
    // bodies: a sheet and a chalk ring
    if (!sc) for (const d of S.bodies) if (d.found || Engine.canSee(G, d.x, d.y)) { const [x, y] = at(d.x, d.y), r = brush(b, x, y); r(-4, 1, 24, 1, '#f4efe6'); r(-4, 14, 24, 1, '#f4efe6'); r(-5, 2, 1, 12, '#f4efe6'); r(20, 2, 1, 12, '#f4efe6'); r(-2, 5, 20, 7, '#ece6f0'); r(-1, 3, 7, 10, '#ece6f0'); r(0, 4, 4, 3, '#fff'); r(7, 10, 11, 2, '#bdb3c8'); r(16, 6, 2, 6, '#cfc6d8'); }
    // fire
    for (const l of this.lamps) if (l.hot || ANIM[l.f.type]) this.flames(l, ox, oy);
    // search markers
    const here = sc ? null : Engine.here(G);
    if (here && M.spots[here]) for (const s of M.spots[here]) { const glint = perkOf(S.opt.me) === 'eye'; if (S.searched[s.id] || (glint && !G.C.spots[s.id])) continue; const [x, y] = at(s.x + s.w / 2 - .5, s.y), h = Math.round(Math.sin(t / 260 + s.x) * 1.5) - 11, r = brush(b, Math.round(x), y + h), on = this.sel === s.id, c = on ? '#fff' : glint ? '#fff2a0' : '#8fd6d9'; r(6, -2, 4, 8, '#1f1029'); r(4, 0, 8, 4, '#1f1029'); r(7, -1, 2, 6, c); r(5, 1, 6, 2, c); }
    if (!sc && this.mark) { const [x, y] = at(this.mark[0], this.mark[1]), r = brush(b, x, y); for (const [a, c] of [[1, 1], [11, 1], [1, 11], [11, 11]]) { r(a, c < 5 ? c : c + 3, 4, 1, '#fff'); r(a < 5 ? a : a + 3, c, 1, 4, '#fff'); } }
    if (!sc && S.phone) { const f = S.phone.room === 'hub' && M.phone ? [M.phone.x, M.phone.y] : M.rooms[S.phone.room].hatch, [x, y] = at(f[0], f[1]); b.drawImage(icon(THEME.tx.callIcon), x - 1 + Math.round(Math.sin(t / 40)), y - (S.phone.room === 'hub' ? 14 : 3)); }
    if (!sc && S.fresh && Engine.canSee(G, S.fresh.x, S.fresh.y)) { const [x, y] = at(S.fresh.x, S.fresh.y), r = brush(b, x, y), up = Math.round(Math.abs(Math.sin(t / 220)) * 3); for (const [a, c] of [[2, 9], [8, 11], [5, 3], [11, 5]]) { r(a, c, 3, 4, '#1f1029'); r(a, c, 2, 3, '#fff2a0'); } r(6, -10 - up, 4, 9, '#1f1029'); r(7, -9 - up, 2, 4, '#ff5a4a'); r(7, -4 - up, 2, 2, '#ff5a4a'); }
    // people, back to front
    const list = [];
    if (sc) for (const a of sc.actors) list.push({ id: a.id, x: a.x, y: a.y, dir: a.dir || 'd', ghost: a.ghost });
    else {
      for (const id in S.npcs) { const n = S.npcs[id], w = this.walkers[id]; if (!n.alive) continue; if (w) { if (Engine.canSee(G, Math.round(w.x), Math.round(w.y))) list.push({ id, x: w.x, y: w.y, dir: w.dir || 'd', walk: 1 }); } else if (Engine.canSee(G, n.x, n.y)) list.push({ id, x: n.x, y: n.y, dir: n.face }); }
      list.push({ id: S.opt.me, x: this.me.x, y: this.me.y, dir: this.me.dir || S.face, walk: this.me.moving, me: 1 });
    }
    list.sort((p, q) => p.y - q.y);
    for (const p of list) { const s = spritesOf(p.id)[p.dir][p.walk ? 1 + (Math.floor(t / 110) % 2) : 0], x = Math.round(p.x * 16) - ox - 2, y = Math.round(p.y * 16) - oy - 14; b.fillStyle = 'rgba(20,10,30,.35)'; b.fillRect(x + 4, y + 26, 12, 3); b.globalAlpha = p.ghost ? .6 : 1; if (p.me) { b.fillStyle = 'rgba(255,255,255,.5)'; b.fillRect(x + 3, y + 28, 14, 1); } b.drawImage(s, x, y); b.globalAlpha = 1; }
    this.shown = list;
    // darkness, one pixel per tile, softened on the way up
    const dark = S.blackout > 0 && !sc, d = this.img.data, kk = this.calm ? 1 : Math.min(1, dt / 160);
    for (let i = 0; i < this.light.length; i++) { const v = sc ? (M.region[i] === sc.room ? 1 : .06) : G.vis[i]; let L = sc ? v : v ? (dark ? .8 : M.out[i] ? .78 : 1) : (dark ? .1 : .34); this.light[i] += (L - this.light[i]) * kk; d[i * 4] = 18; d[i * 4 + 1] = 8; d[i * 4 + 2] = 42; d[i * 4 + 3] = 255 * (1 - this.light[i]); }
    this.lx.putImageData(this.img, 0, 0); b.imageSmoothingEnabled = true; b.drawImage(this.lightC, -ox, -oy, M.W * 16, M.H * 16); b.imageSmoothingEnabled = false;
    // lamp glow
    b.globalCompositeOperation = 'lighter';
    if (!dark) for (const l of this.lamps) { const lit = this.light[M.at(l.tx, l.ty)]; if (lit < .3) continue; const x = l.x - ox, y = l.y - oy; if (x < -60 || y < -60 || x > vw + 60 || y > vh + 60) continue; b.globalAlpha = lit * (l.f.type === 'lamppost' ? .3 : l.c ? .5 + Math.sin(t / 500 + l.x) * .06 : l.hot ? .62 + Math.sin(t / 90 + l.x) * .1 : .4); b.drawImage(this.glow(l.r, l.c || l.hot || l.f.type === 'desk' || l.f.type === 'bar'), x - l.r, y - l.r); }
    else if (S.tools.lantern) { b.globalAlpha = .7 + Math.sin(t / 90) * .06; const r = 70; b.drawImage(this.glow(r, 1), this.me.x * 16 + 8 - ox - r, this.me.y * 16 - oy - r); }
    b.globalAlpha = 1; b.globalCompositeOperation = 'source-over';
    // weather falls only on open ground
    if (!this.calm && (this.air === 'fly' || this.air === 'leaf')) this.drift(dt, ox, oy);
    else if (!this.calm) for (const p of this.parts) { const snow = M.D.sky === 'snow'; p.y += dt / 1000 * p.v * (snow ? .16 : 1.5); p.x += dt / 1000 * (snow ? .05 * Math.sin(t / 900 + p.v * 9) + .03 : -.18); if (p.y > 1) p.y -= 1; if (p.x < 0) p.x += 1; if (p.x > 1) p.x -= 1; const x = Math.floor(p.x * vw), y = Math.floor(p.y * vh), a = Math.floor((x + ox) / 16), c = Math.floor((y + oy) / 16), i = M.ok(a, c) ? M.at(a, c) : -1; if (i >= 0 && M.t[i] !== T_VOID && !M.out[i]) continue; b.fillStyle = snow ? 'rgba(255,255,255,.85)' : M.D.neon ? 'rgba(140,220,255,.4)' : 'rgba(160,200,230,.45)'; snow ? b.fillRect(x, y, p.v > 1 ? 2 : 1, p.v > 1 ? 2 : 1) : b.fillRect(x, y, 1, 5); }
    if (this.flash > 0) { b.globalAlpha = Math.min(.55, this.flash); b.fillStyle = this.flashC || '#dfe8ff'; b.fillRect(0, 0, vw, vh); b.globalAlpha = 1; this.flash -= dt / 420; }
    if ((M.D.sky === 'rain' || M.D.sky === 'moat') && !this.calm && Math.random() < dt / 26000) { this.flash = .35; this.flashC = '#dfe8ff'; }
    // to the screen, crisp
    const x = this.x, z = this.zoom * this.d; x.imageSmoothingEnabled = false; x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(this.buf, 0, 0, vw * z, vh * z);
    // names
    if (!this.hideNames) { const big = this.text || 1, u = this.d * big, fs = Math.max(1, Math.round(1.4 * this.d * big)) * 10, tags = []; x.font = `${fs}px Liar, monospace`; x.textAlign = 'center'; x.textBaseline = 'middle';
      for (const p of list) { if (p.me || (sc && sc.only && p.id !== sc.only)) continue; const X = (Math.round(p.x * 16) + 8 - ox) * z, Y0 = (Math.round(p.y * 16) - oy - 18) * z - 7 * u, n = PEOPLE[p.id].short, w = x.measureText(n).width + 10 * u, sus = CAST[p.id], asked = S.asked[p.id] && S.asked[p.id].w; let Y = Y0; for (let q = 0; q < 6 && tags.some(g => Math.abs(g[0] - X) < (g[2] + w) / 2 + 6 && Math.abs(g[1] - Y) < 20 * this.d); q++) Y -= 20 * this.d; tags.push([X, Y, w]); x.fillStyle = 'rgba(31,16,41,.88)'; x.fillRect(X - w / 2, Y - 9 * u, w, 18 * u); x.fillStyle = sus ? PEOPLE[p.id].color : '#8d7a9b'; x.fillRect(X - w / 2, Y + 7 * u, w, 2 * u); x.fillStyle = '#fff'; x.fillText(n, X, Y); if (S.tips && S.tips[p.id] && !sc) { x.fillStyle = '#ff5a4a'; x.fillRect(X + w / 2 - 4 * this.d, Y - 15 * this.d, 14 * this.d, 16 * this.d); x.fillStyle = '#fff'; x.fillText('!', X + w / 2 + 3.5 * this.d, Y - 7 * this.d); } else if (!asked && !sc) { x.fillStyle = '#e0b04a'; x.fillRect(X + w / 2 - 2 * this.d, Y - 12 * this.d, 7 * this.d, 7 * this.d); } } }
  },
  // fireflies over the abbey, leaves over the village
  drift(dt, ox, oy) {
    const { M } = this.G, b = this.b, t = this.t, leaf = this.air === 'leaf';
    this.parts.forEach((p, i) => {
      if (leaf) { p.y += dt / 1000 * p.v * .09; p.x += dt / 1000 * (.03 + .05 * Math.sin(t / 700 + i)); } else { p.x += dt / 1000 * .02 * Math.sin(t / 1300 + i * 2); p.y += dt / 1000 * .02 * Math.cos(t / 1100 + i * 3); }
      p.x = (p.x + 1) % 1; p.y = (p.y + 1) % 1; const W = M.W * 16, H = M.H * 16, x = Math.floor(p.x * W), y = Math.floor(p.y * H), n = M.at(x >> 4, y >> 4); if (M.t[n] !== T_VOID && !M.out[n]) return;
      if (leaf) { b.fillStyle = ['#d8702e', '#c8a03a', '#a84a2a'][i % 3]; b.fillRect(x - ox, y - oy, 2, 1 + (Math.floor(t / 260 + i) % 2)); }
      else { const g = Math.max(0, Math.sin(t / 620 + i * 1.7)); if (g < .15) return; b.fillStyle = `rgba(214,255,120,${g})`; b.fillRect(x - ox, y - oy, 2, 2); b.fillStyle = `rgba(214,255,120,${g * .25})`; b.fillRect(x - ox - 1, y - oy - 1, 4, 4); }
    });
  },
  flames(l, ox, oy) {
    const b = this.b, t = this.t, x = l.x - ox, y = l.y - oy, f = l.f.type, q = (i, m) => Math.floor((Math.sin(t / 95 + i * 2.1 + l.x) + 1) * m); if (x < -40 || y < -40 || x > this.vw + 40 || y > this.vh + 40) return;
    if (ANIM[f]) return ANIM[f](b, Math.round(x), Math.round(y), t, l, this.light[this.G.M.at(l.tx, l.ty)]);
    if (f === 'fireplace') { for (let i = 0; i < 6; i++) { const h = 4 + q(i, 3); b.fillStyle = i % 2 ? '#e8622a' : '#f08a30'; b.fillRect(x - 6 + i * 2, y + 6 - h, 2, h); } b.fillStyle = '#f8d060'; b.fillRect(x - 3, y + 2 - q(1, 1.4), 6, 4 + q(1, 1.4)); }
    else if (f === 'candles' || f === 'altar') { const P = f === 'candles' ? [-5, -1, 3] : [-12, 10]; P.forEach((p, i) => { b.fillStyle = '#f8d060'; b.fillRect(x + p, y - 3 - (q(i, 1)), 2, 3 + q(i, 1)); b.fillStyle = '#fff6d0'; b.fillRect(x + p, y - 1, 1, 1); }); }
    else if (f === 'longtable') for (const p of [-3, 1]) { b.fillStyle = '#f8d060'; b.fillRect(x + p, y - 5 - q(p, 1), 2, 3); }
  }
};

// Pixel art for people: small walking sprites and 48x48 portraits, both drawn from the "look" entries in data.js.
function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function shade(hex, f) {
  const n = parseInt(hex.length === 4 ? hex.slice(1).split('').map(c => c + c).join('') : hex.slice(1), 16);
  const g = v => Math.max(0, Math.min(255, Math.round(f < 1 ? v * f : v + (255 - v) * (f - 1))));
  return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(v => g(v).toString(16).padStart(2, '0')).join('');
}
function brush(ctx, ox = 0, oy = 0) { return (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(ox + x, oy + y, w, h); }; }
function outline(c, color = '#140c1a') {
  const w = c.width, h = c.height, x = c.getContext('2d'), a = x.getImageData(0, 0, w, h), d = a.data, o = cv(w, h), ox = o.getContext('2d');
  ox.fillStyle = color; const on = (i, j) => i >= 0 && j >= 0 && i < w && j < h && d[(j * w + i) * 4 + 3] > 40;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (!on(i, j) && (on(i - 1, j) || on(i + 1, j) || on(i, j - 1) || on(i, j + 1))) ox.fillRect(i, j, 1, 1);
  ox.drawImage(c, 0, 0); return o;
}
function flip(c) { const o = cv(c.width, c.height), x = o.getContext('2d'); x.translate(c.width, 0); x.scale(-1, 1); x.drawImage(c, 0, 0); return o; }

const LONG = { dress: 1, robe: 1, apron: 1, cardigan: 1 };
// ---- walking sprite, 20 x 30, feet on row 27 ----
// HATX, HAIRX, KINDX and FACEX hold the pieces used only by the newer themes (see art-people-themes.js).
const HATX = {}, HAIRX = {}, KINDX = {}, FACEX = {};
function drawSprite(L, dir, fr) {
  const c = cv(20, 30), r = brush(c.getContext('2d'), 0, 5), k = L.skin, ks = shade(k, .82), H = L.hair, Hd = shade(H, .72), Hl = shade(H, 1.25), A = L.top, Ad = shade(A, .72), Al = shade(A, 1.18), Tm = L.trim;
  const side = dir === 's', back = dir === 'u', bob = fr ? 1 : 0, y = -bob + 1, pants = L.kind === 'overalls' ? shade(A, .8) : L.kind === 'vest' ? '#2f2a35' : L.kind === 'jacket' ? '#4a3b32' : shade(A, .6), boot = '#1d1520';
  // legs
  if (LONG[L.kind]) {
    const s = fr === 1 ? -1 : fr === 2 ? 1 : 0, col = L.kind === 'apron' && !back ? '#f4f1e8' : A, low = L.kind === 'cardigan' ? '#5a3f5e' : col;
    if (L.hs) r(7 + (s < 0 ? 0 : 1), 21, 2, 2, boot), r(11 - (s > 0 ? 0 : 1) + 1, 21, 2, 2, boot);
    r(6, 17 + y, 8, 2, low); r(5, 18 + y, 10, 4 - y, low); r(5, 21, 10, 1, shade(low, .8)); r(12, 17 + y, 2, 4, shade(low, .85));
    if (L.kind === 'dress') { r(8 + s, 18 + y, 1, 3, shade(low, 1.2)); r(5, 20, 10, 1, Tm); }
    if (L.kind === 'apron') { r(5, 18 + y, 1, 4 - y, shade(L.hs === 'bun' && L.hat === 'nurse' ? A : '#7a4b3a', 1)); r(14, 18 + y, 1, 4 - y, shade(L.hat === 'nurse' ? A : '#7a4b3a', .8)); }
  } else if (side) {
    const a = fr === 1 ? 2 : fr === 2 ? -1 : 0; r(8 + a, 18 + y, 3, 4 - y, pants); r(9 - a, 18 + y, 3, 4 - y, shade(pants, .8)); r(8 + a, 21, 4, 2, boot); r(9 - a, 21, 3, 2, boot);
  } else {
    const a = fr === 1 ? 1 : 0, b = fr === 2 ? 1 : 0; r(7, 18 + y, 3, 4 - y - a, pants); r(10, 18 + y, 3, 4 - y - b, shade(pants, .85)); r(7, 21 - a, 3, 2, boot); r(10, 21 - b, 3, 2, boot);
  }
  // cape behind
  if (L.kind === 'cape') { r(4, 12 + y, 12, 9, back ? A : Tm); if (back) { r(4, 12 + y, 12, 2, Al); r(9, 14 + y, 1, 7, Ad); r(4, 20 + y, 12, 1, Tm); } }
  // torso
  const bx = side ? 7 : 6, bw = side ? 6 : 8; r(bx, 12 + y, bw, 6, A); r(bx + bw - 2, 12 + y, 2, 6, Ad); r(bx, 12 + y, bw, 1, Al);
  if (!back && !side) {
    if (['coat', 'cape', 'suit', 'tweed'].includes(L.kind)) { r(9, 12 + y, 2, 5, L.kind === 'coat' ? Tm : '#efe9df'); r(8, 12 + y, 1, 3, Ad); r(11, 12 + y, 1, 3, Ad); }
    if (L.kind === 'jacket') { r(9, 12 + y, 2, 5, '#e8dcc8'); r(6, 17 + y, 8, 1, Ad); }
    if (L.kind === 'uniform') { r(9, 13 + y, 1, 1, Tm); r(9, 15 + y, 1, 1, Tm); r(11, 13 + y, 1, 1, Tm); r(11, 15 + y, 1, 1, Tm); r(6, 12 + y, 1, 1, Tm); r(13, 12 + y, 1, 1, Tm); }
    if (L.kind === 'vest') { r(6, 13 + y, 3, 5, Tm); r(11, 13 + y, 3, 5, shade(Tm, .85)); }
    if (L.kind === 'overalls') { r(7, 14 + y, 6, 4, A); r(6, 12 + y, 8, 2, '#a5583a'); r(7, 12 + y, 1, 3, A); r(12, 12 + y, 1, 3, A); }
    if (L.kind === 'cardigan') { r(9, 12 + y, 2, 6, Tm); }
    if (L.kind === 'apron') { r(8, 12 + y, 4, 1, L.hat === 'nurse' ? A : '#7a4b3a'); if (L.hat === 'nurse') { r(6, 12 + y, 8, 5, A); r(8, 13 + y, 4, 5, '#fff'); r(9, 14 + y, 2, 1, '#d8434a'); } }
    if (L.kind === 'dress') { r(8, 12 + y, 4, 1, k); r(6, 17 + y, 8, 1, Tm); }
    if (L.kind === 'robe') { r(9, 13 + y, 2, 1, L.pendant || Tm); }
    if (L.bow) r(8, 12 + y, 4, 1, L.bow); if (L.tie) r(9, 12 + y, 2, 4, L.tie); if (L.scarf) r(7, 11 + y, 6, 2, L.scarf); if (L.pearls) r(8, 13 + y, 4, 1, '#fff');
  } else if (L.scarf) r(7, 11 + y, 6, 2, L.scarf);
  const K = { r, y, side, back, L, k, ks, H, Hd, Hl, A, Ad, Al, Tm, h: L.hatc || H, hd: shade(L.hatc || H, .72), hl: shade(L.hatc || H, 1.22) };
  if (KINDX[L.kind]) KINDX[L.kind].s(K);
  // arms
  const sw = fr === 1 ? 1 : fr === 2 ? -1 : 0, sl = L.kind === 'overalls' ? '#a5583a' : L.kind === 'dress' && !L.pearls ? k : A;
  if (side) { r(9 + sw, 13 + y, 2, 4, shade(sl, .82)); r(9 + sw, 17 + y, 2, 1, k); }
  else { r(4, 12 + y + (sw > 0 ? 0 : 0), 2, 5 + sw, sl); r(14, 12 + y, 2, 5 - sw, shade(sl, .78)); r(4, 17 + y + sw, 2, 1, k); r(14, 17 + y - sw, 2, 1, ks); }
  // head
  r(6, 3 + y, 8, 9, k); r(5, 4 + y, 10, 7, k); r(13, 4 + y, 2, 7, ks); r(6, 11 + y, 8, 1, ks);
  const hx = L.hs, cap = (a, b) => { r(6, 2 + y, 8, 1, H); r(5, 3 + y, 10, a, H); r(6, 2 + y, 4, 1, Hl); if (b) { r(5, 3 + y, 1, b, H); r(14, 3 + y, 1, b, Hd); } };
  if (back) {
    if (hx === 'none') { if (L.hat !== 'habit') r(13, 4 + y, 2, 7, ks); } else if (hx === 'balding') { r(5, 6 + y, 10, 4, H); r(5, 9 + y, 10, 1, Hd); }
    else { r(6, 2 + y, 8, 1, H); r(5, 3 + y, 10, 8, H); r(13, 4 + y, 2, 7, Hd); r(6, 3 + y, 4, 1, Hl); if (['long', 'wavy', 'curls'].includes(hx)) r(5, 10 + y, 10, 4, Hd); if (hx === 'bob') r(4, 8 + y, 12, 3, H); }
  } else if (side) { // faces right
    r(13, 6 + y, 2, 4, k); r(12, 7 + y, 1, 2, '#1a1020');
    if (hx === 'balding') { r(5, 6 + y, 3, 4, H); } else if (hx !== 'none') {
      cap(3); r(5, 3 + y, 4, 6, H); r(5, 8 + y, 3, 1, Hd); if (hx === 'bob' || hx === 'flapper') { r(5, 3 + y, 5, 8, H); r(10, 9 + y, 1, 1, H); }
      if (['long', 'wavy', 'curls'].includes(hx)) r(4, 5 + y, 4, 9, H); if (hx === 'slick' || hx === 'short' || hx === 'side') r(13, 3 + y, 2, 2, H);
    }
    if (L.beard === 'full') { r(9, 9 + y, 6, 3, H); r(12, 9 + y, 2, 1, Hd); } if (L.beard === 'walrus' || L.beard === 'handlebar') r(12, 9 + y, 3, 1, H); if (L.beard === 'goatee') { r(12, 11 + y, 2, 1, H); r(12, 9 + y, 2, 1, H); } if (L.beard === 'thin') r(12, 9 + y, 2, 1, Hd);
    if (L.lips) r(13, 9 + y, 1, 1, L.lips); if (L.glasses) { r(11, 6 + y, 3, 1, '#2a2030'); r(8, 7 + y, 3, 1, '#2a2030'); r(12, 7 + y, 1, 1, '#cfeaf2'); }
  } else {
    r(7, 7 + y, 1, 2, '#1a1020'); r(12, 7 + y, 1, 2, '#1a1020'); r(6, 9 + y, 1, 1, shade(k, .88)); r(13, 9 + y, 1, 1, shade(k, .74));
    if (L.lips) r(9, 10 + y, 2, 1, L.lips); else if (!L.beard) r(9, 10 + y, 2, 1, shade(k, .7));
    if (hx === 'balding') { r(5, 5 + y, 1, 4, H); r(14, 5 + y, 1, 4, Hd); r(7, 3 + y, 3, 1, shade(k, 1.3)); }
    else if (hx === 'bob') { cap(3, 8); r(4, 4 + y, 1, 7, H); r(15, 4 + y, 1, 7, Hd); r(5, 9 + y, 1, 2, H); r(6, 6 + y, 2, 1, H); }
    else if (hx === 'flapper') { cap(3, 6); r(5, 8 + y, 2, 1, H); r(13, 8 + y, 2, 1, Hd); }
    else if (hx === 'puff') { r(4, 0 + y, 12, 5, H); r(5, -1 + y, 10, 1, H); r(3, 2 + y, 1, 5, H); r(16, 2 + y, 1, 5, Hd); r(4, 4 + y, 1, 4, H); r(15, 4 + y, 1, 4, Hd); r(6, 0 + y, 3, 1, Hl); }
    else if (hx === 'long' || hx === 'wavy') { cap(3, 9); r(4, 5 + y, 1, 9, H); r(15, 5 + y, 1, 9, Hd); }
    else if (hx === 'curls') { cap(3, 6); r(3, 6 + y, 2, 7, H); r(15, 6 + y, 2, 7, Hd); r(3, 8 + y, 1, 1, Hl); r(6, 5 + y, 3, 1, Hl); }
    else if (hx === 'curly') { cap(3, 4); r(5, 1 + y, 3, 1, H); r(10, 1 + y, 3, 1, H); r(7, 5 + y, 1, 1, H); r(11, 5 + y, 2, 1, H); }
    else if (hx === 'side') { cap(2, 4); r(8, 4 + y, 7, 1, H); }
    else if (hx === 'updo' || hx === 'bun') { cap(3, 4); r(8, -1 + y, 4, 3, H); r(9, -1 + y, 1, 1, Hl); }
    else if (hx !== 'none') cap(hx === 'slick' ? 2 : 3, 4);
    if (L.beard === 'full') { r(5, 9 + y, 10, 3, H); r(6, 12 + y, 8, 1, H); r(8, 10 + y, 4, 1, shade(k, .6)); r(13, 9 + y, 2, 3, Hd); }
    if (L.beard === 'walrus') { r(7, 9 + y, 6, 2, H); r(9, 9 + y, 2, 1, Hl); } if (L.beard === 'handlebar') { r(7, 9 + y, 6, 1, H); r(6, 8 + y, 1, 1, H); r(13, 8 + y, 1, 1, H); }
    if (L.beard === 'goatee') { r(8, 9 + y, 4, 1, H); r(9, 11 + y, 2, 1, H); } if (L.beard === 'thin') r(8, 9 + y, 4, 1, Hd);
    if (L.glasses === 'round' || L.glasses === 'cat' || L.glasses === 'square') { const g = L.glasses === 'cat' ? '#7a1f3a' : '#2a2030'; r(6, 6 + y, 3, 1, g); r(11, 6 + y, 3, 1, g); r(9, 7 + y, 2, 1, g); r(6, 8 + y, 1, 1, '#d8eef4'); r(11, 8 + y, 1, 1, '#d8eef4'); r(6, 7 + y, 1, 1, '#d8eef4'); r(11, 7 + y, 1, 1, '#d8eef4'); }
    if (L.glasses === 'monocle') { r(11, 6 + y, 3, 1, '#e0b04a'); r(13, 7 + y, 1, 3, '#e0b04a'); }
  }
  if (HAIRX[hx]) HAIRX[hx].s(K); if (!back) FACEX.s(K);
  // hats
  const h = L.hatc, hd = h && shade(h, .75);
  if (HATX[L.hat]) HATX[L.hat].s(K);
  switch (L.hat) {
    case 'captain': r(4, 0 + y, 12, 3, '#f4f1ea'); r(5, -1 + y, 10, 1, '#fff'); r(5, 3 + y, 10, 1, h); r(5, 4 + y, 10, 1, '#120d18'); if (!back) r(side ? 13 : 9, 2 + y, 2, 2, '#f0c24b'); break;
    case 'veil': r(2, 3 + y, 16, 2, h); r(6, 0 + y, 8, 3, h); r(6, 2 + y, 8, 1, '#efd8ff'); if (!back) { for (let i = 0; i < 5; i++) r(5 + i * 2, 5 + y + (i % 2), 1, 1, '#3a1d55'); } r(13, -1 + y, 2, 3, '#efd8ff'); break;
    case 'top': r(6, -4 + y, 8, 7, h); r(12, -4 + y, 2, 7, hd); r(6, 1 + y, 8, 1, L.hatb); r(3, 3 + y, 14, 1, h); break;
    case 'goggles': r(5, 4 + y, 10, 1, '#3a2416'); if (!back) { r(side ? 11 : 6, 3 + y, 3, 2, '#9fd7e6'); if (!side) r(11, 3 + y, 3, 2, '#9fd7e6'); } break;
    case 'band': r(5, 4 + y, 10, 1, h); r(side ? 7 : 13, 0 + y, 1, 4, '#fff4c2'); r(side ? 6 : 14, -1 + y, 1, 3, '#fff4c2'); break;
    case 'chef': r(5, 1 + y, 10, 2, '#fff'); r(4, -3 + y, 12, 4, '#fff'); r(13, -3 + y, 3, 4, '#d9d6cf'); break;
    case 'straw': r(2, 3 + y, 16, 1, h); r(3, 4 + y, 14, 1, hd); r(6, 0 + y, 8, 3, h); r(6, 2 + y, 8, 1, '#8a3a2a'); break;
    case 'nurse': r(6, 1 + y, 8, 2, '#fff'); if (!back) r(9, 1 + y, 2, 1, '#d8434a'); break;
    case 'pillbox': r(6, 0 + y, 8, 3, h); r(6, 2 + y, 8, 1, '#f0c24b'); break;
    case 'habit': r(5, 1 + y, 10, 3, h); r(4, 3 + y, 2, 10, h); r(14, 3 + y, 2, 10, hd); if (back) r(4, 2 + y, 12, 11, h); else { r(6, 4 + y, 8, 1, '#fff'); r(6, 11 + y, 8, 2, '#fff'); if (side) r(4, 2 + y, 6, 11, h); } break;
    case 'press': r(3, 3 + y, 14, 1, h); r(5, 0 + y, 10, 3, h); r(5, 2 + y, 10, 1, '#3a2d20'); if (!back) r(12, 0 + y, 2, 3, '#fff'); break;
    case 'stars': r(5, 0 + y, 10, 4, h); r(4, 2 + y, 12, 3, h); r(7, 1 + y, 1, 1, '#f0d060'); r(11, 2 + y, 1, 1, '#f0d060'); if (!back) r(9, 3 + y, 2, 1, '#f0d060'); r(4, 4 + y, 1, 8, hd); r(15, 4 + y, 1, 8, hd); break;
    case 'tiara': r(6, 2 + y, 8, 1, h); r(9, 1 + y, 2, 1, h); r(9, 2 + y, 2, 1, '#8fd6d9'); break;
  }
  return outline(c);
}
const SPRITES = {};
function spritesOf(id) {
  if (SPRITES[id]) return SPRITES[id];
  const L = PEOPLE[id].look, o = {};
  for (const d of ['d', 'u', 's']) o[d] = [0, 1, 2].map(f => drawSprite(L, d, f));
  o.r = o.s; o.l = o.s.map(flip); return SPRITES[id] = o;
}

// ---- portraits, 48 x 48 ----
const PORTRAITS = {};
function portrait(id, mood) {
  const key = id + (mood || ''); if (PORTRAITS[key]) return PORTRAITS[key];
  const L = PEOPLE[id].look, c = cv(48, 48), x = c.getContext('2d'), r = brush(x), k = L.skin, ks = shade(k, .82), kd = shade(k, .66), kl = shade(k, 1.35), H = L.hair, Hd = shade(H, .7), Hl = shade(H, 1.3), A = L.top, Ad = shade(A, .7), Al = shade(A, 1.2), Tm = L.trim, h = L.hatc || H, hd = shade(h, .72), hl = shade(h, 1.22), hs = L.hs;
  // hair behind the head
  if (hs === 'puff') { for (const [a, b, w, q] of [[13, 1, 22, 24], [10, 4, 28, 18], [8, 8, 32, 11]]) r(a, b, w, q, H); r(32, 6, 6, 14, Hd); for (let i = 0; i < 26; i++) r(10 + (i * 7) % 26, 3 + (i * 5) % 17, 1, 1, i % 2 ? Hl : Hd); }
  if (hs === 'long') { r(10, 12, 28, 30, H); r(33, 14, 5, 28, Hd); r(12, 16, 1, 22, Hl); }
  if (hs === 'wavy') { r(10, 13, 28, 20, H); r(9, 18, 4, 14, H); r(35, 18, 4, 14, Hd); r(11, 32, 6, 4, H); r(31, 32, 7, 4, Hd); r(11, 20, 1, 8, Hl); }
  if (hs === 'curls') { for (let i = 0; i < 4; i++) { r(7 + (i % 2), 15 + i * 6, 7, 5, H); r(8 + (i % 2), 15 + i * 6, 3, 1, Hl); r(34 - (i % 2), 15 + i * 6, 7, 5, Hd); r(35 - (i % 2), 15 + i * 6, 3, 1, H); } }
  const K = { r, x, L, k, ks, kd, kl, H, Hd, Hl, A, Ad, Al, Tm, h, hd, hl, mood };
  if (HAIRX[hs] && HAIRX[hs].b) HAIRX[hs].b(K);
  if (hs === 'updo') { r(17, 2, 14, 9, H); r(19, 1, 9, 1, H); r(19, 3, 4, 1, Hl); }
  if (hs === 'bun') { r(18, 4, 12, 7, H); r(20, 3, 8, 1, H); r(20, 5, 4, 1, Hl); }
  if (L.hat === 'habit') { r(9, 6, 30, 36, h); r(12, 3, 24, 4, h); r(33, 8, 6, 34, hd); }
  if (L.hat === 'stars') { r(10, 8, 28, 32, hd); }
  // shoulders
  r(12, 38, 24, 10, A); r(8, 40, 32, 8, A); r(5, 43, 38, 5, A); r(34, 40, 6, 8, Ad); r(38, 43, 5, 5, Ad); r(12, 38, 9, 1, Al); r(8, 40, 4, 1, Al);
  // neck
  r(20, 31, 8, 8, ks); r(20, 33, 8, 3, kd); r(20, 36, 7, 3, ks);
  // clothes
  switch (L.kind) {
    case 'coat': r(17, 37, 14, 11, Tm); r(20, 37, 8, 4, ks); r(12, 36, 6, 12, A); r(30, 36, 6, 12, Ad); r(17, 40, 3, 8, Al); r(28, 40, 3, 8, Ad); r(14, 45, 2, 2, '#f0c24b'); r(33, 45, 2, 2, '#c99a35'); break;
    case 'cape': r(18, 37, 12, 11, '#f4efe6'); r(10, 35, 7, 5, Tm); r(31, 35, 7, 5, shade(Tm, .75)); r(13, 38, 5, 10, A); r(30, 38, 5, 10, Ad); r(16, 38, 2, 10, Tm); r(30, 38, 2, 10, shade(Tm, .7)); break;
    case 'suit': case 'tweed': r(18, 38, 12, 10, '#f4efe6'); r(13, 37, 5, 11, A); r(30, 37, 5, 11, Ad); r(17, 40, 2, 8, Al); r(29, 40, 2, 8, shade(A, .55)); if (L.kind === 'tweed') { for (let i = 0; i < 14; i++) r(6 + (i * 11) % 34, 41 + (i * 3) % 7, 1, 1, i % 2 ? Al : Ad); r(18, 43, 12, 5, Tm); r(23, 43, 1, 5, shade(Tm, .7)); } break;
    case 'jacket': r(18, 38, 12, 10, '#e8dcc8'); r(12, 37, 6, 11, A); r(30, 37, 6, 11, Ad); r(10, 38, 6, 4, shade(A, 1.3)); r(32, 38, 6, 4, Tm); break;
    case 'dress': r(15, 37, 18, 4, k); r(17, 41, 14, 2, k); r(30, 37, 3, 5, ks); r(11, 42, 26, 2, Tm); r(13, 39, 3, 3, A); r(32, 39, 3, 3, Ad); break;
    case 'apron': r(17, 38, 14, 10, '#fbf9f3'); r(28, 38, 3, 10, '#d9d5ca'); r(12, 38, 5, 10, L.hat === 'nurse' ? A : '#8a5340'); r(31, 38, 5, 10, L.hat === 'nurse' ? Ad : '#6b3e30'); r(5, 43, 7, 5, L.hat === 'nurse' ? A : '#8a5340'); r(8, 40, 4, 4, L.hat === 'nurse' ? A : '#8a5340'); r(36, 40, 4, 4, L.hat === 'nurse' ? Ad : '#6b3e30'); r(36, 43, 7, 5, L.hat === 'nurse' ? Ad : '#6b3e30'); if (L.hat === 'nurse') { r(23, 41, 2, 6, '#d8434a'); r(21, 43, 6, 2, '#d8434a'); } break;
    case 'overalls': r(5, 38, 38, 10, '#a5583a'); r(33, 38, 10, 10, '#823f28'); r(15, 42, 18, 6, A); r(14, 37, 4, 11, A); r(30, 37, 4, 11, Ad); r(15, 42, 2, 2, '#f0c24b'); r(31, 42, 2, 2, '#f0c24b'); for (let i = 0; i < 5; i++) r(7 + i * 8, 40, 1, 8, '#7a3a26'); break;
    case 'uniform': r(16, 36, 16, 3, Tm); r(23, 39, 2, 9, Ad); for (let i = 0; i < 3; i++) { r(19, 40 + i * 3, 2, 2, Tm); r(27, 40 + i * 3, 2, 2, Tm); } r(7, 40, 6, 2, Tm); r(35, 40, 6, 2, Tm); break;
    case 'robe': if (L.hat === 'habit') { r(13, 34, 22, 9, '#fff'); r(29, 34, 6, 9, '#d6d6e0'); r(23, 41, 2, 7, L.pendant); r(21, 43, 6, 2, L.pendant); } else { r(17, 37, 14, 3, Tm); r(22, 41, 4, 4, Tm); r(23, 42, 2, 2, '#8fd6d9'); } break;
    case 'turtle': r(18, 33, 12, 6, A); r(18, 33, 12, 1, Al); r(18, 36, 12, 1, Ad); break;
    case 'cardigan': r(19, 38, 10, 10, Tm); r(23, 40, 1, 8, shade(Tm, .75)); r(17, 38, 2, 10, Ad); r(29, 38, 2, 10, Ad); r(18, 36, 5, 3, Tm); r(25, 36, 5, 3, shade(Tm, .85)); break;
    case 'vest': r(13, 39, 8, 9, Tm); r(27, 39, 8, 9, shade(Tm, .8)); r(18, 37, 5, 3, '#fff'); r(25, 37, 5, 3, '#ddd8cc'); break;
  }
  if (KINDX[L.kind]) KINDX[L.kind].p(K);
  if (L.bow) { r(18, 38, 5, 4, L.bow); r(25, 38, 5, 4, shade(L.bow, .8)); r(22, 39, 4, 2, shade(L.bow, .65)); }
  if (L.tie) { r(22, 38, 4, 3, L.tie); r(22, 41, 4, 7, shade(L.tie, .8)); }
  if (L.scarf) { r(15, 35, 18, 5, L.scarf); r(27, 36, 6, 4, shade(L.scarf, .78)); r(17, 36, 6, 1, shade(L.scarf, 1.4)); r(28, 40, 5, 8, shade(L.scarf, .88)); }
  if (L.pearls) for (let i = 0; i < 7; i++) r(16 + i * 2 + (i > 3 ? 1 : 0), 38 + [0, 1, 2, 2, 2, 1, 0][i], 2, 2, i % 2 ? '#fff' : '#e3dcea');
  // head
  const rows = [[18, 12], [16, 16], [15, 18]]; r(18, 13, 12, 1, k); r(16, 14, 16, 1, k); r(15, 15, 18, 12, k); r(16, 27, 16, 3, k); r(17, 30, 14, 1, k); r(19, 31, 10, 1, k); r(20, 32, 8, 1, ks);
  r(30, 15, 3, 12, ks); r(29, 27, 3, 3, ks); r(27, 30, 4, 1, ks); r(17, 16, 5, 2, kl);
  if (L.hat !== 'habit') { r(13, 20, 2, 5, k); r(33, 20, 2, 5, ks); r(14, 22, 1, 2, ks); }
  // face
  const ey = 21, scared = mood === 'dead';
  if (scared) { for (const q of [18, 26]) { r(q, 21, 1, 1, '#2a1522'); r(q + 1, 22, 2, 1, '#2a1522'); r(q + 3, 21, 1, 1, '#2a1522'); r(q, 23, 1, 1, '#2a1522'); r(q + 3, 23, 1, 1, '#2a1522'); } }
  else for (const [q, m] of [[18, 0], [26, 1]]) { r(q, ey + 1, 4, 3, '#fff'); r(q, ey, 4, 1, '#2a1522'); r(q + (m ? 0 : 3) + (m ? -1 : 1) * 0, ey, 1, 1, '#2a1522'); r(q + 1, ey + 1, 2, 3, '#2a1522'); r(q + 1, ey + 1, 1, 1, '#fff'); r(q, ey + 4, 4, 1, ks); if (L.lips) { r(m ? q + 4 : q - 1, ey, 1, 1, '#2a1522'); r(q, ey - 1, 4, 1, shade(L.lips, .9)); } }
  const bc = hs === 'none' && L.hat !== 'habit' ? '#2a2a2a' : shade(H, .75);
  if (L.brow === 'sharp') { r(17, 19, 2, 1, bc); r(18, 18, 0, 1, bc); r(19, 19, 3, 1, bc); r(17, 18, 2, 1, bc); r(26, 19, 3, 1, bc); r(29, 18, 2, 1, bc); }
  else if (L.brow === 'thick') { r(17, 18, 5, 2, bc); r(26, 18, 5, 2, bc); } else { r(18, 18, 4, 1, bc); r(26, 18, 4, 1, bc); }
  r(23, 23, 1, 4, ks); r(24, 25, 2, 2, ks); r(23, 27, 3, 1, kd); r(16, 26, 2, 1, shade(k, .9)); if (L.lips) { r(16, 26, 3, 1, shade(k, .87)); r(29, 26, 3, 1, shade(k, .74)); }
  if (L.lips) { r(21, 29, 6, 1, L.lips); r(22, 28, 4, 1, shade(L.lips, 1.15)); r(22, 30, 4, 1, shade(L.lips, .8)); } else { r(21, 29, 6, 1, shade(k, .5)); r(22, 30, 4, 1, ks); }
  if (L.mole) r(28, 28, 1, 1, '#2a1522');
  // beards
  if (L.beard === 'full') { r(14, 24, 3, 6, H); r(31, 24, 3, 6, Hd); r(15, 27, 18, 5, H); r(17, 32, 14, 3, H); r(19, 35, 10, 2, H); r(28, 28, 5, 6, Hd); r(18, 26, 12, 2, H); r(21, 29, 6, 1, shade(k, .5)); r(17, 29, 1, 4, Hl); r(20, 31, 1, 4, Hl); r(24, 32, 1, 4, Hd); }
  if (L.beard === 'walrus') { r(17, 27, 14, 3, H); r(16, 29, 4, 2, H); r(28, 29, 4, 2, Hd); r(18, 27, 5, 1, Hl); r(23, 28, 1, 2, Hd); }
  if (L.beard === 'handlebar') { r(18, 27, 12, 2, H); r(15, 26, 3, 2, H); r(30, 26, 3, 2, Hd); r(14, 25, 1, 2, H); r(33, 25, 1, 2, Hd); }
  if (L.beard === 'goatee') { r(19, 27, 4, 1, H); r(25, 27, 4, 1, H); r(18, 28, 1, 1, H); r(29, 28, 1, 1, H); r(22, 31, 4, 3, H); r(23, 34, 2, 1, H); }
  if (L.beard === 'thin') { r(20, 27, 8, 1, H); }
  if (L.beard === 'long') { r(14, 24, 3, 6, H); r(31, 24, 3, 6, Hd); r(15, 27, 18, 6, H); r(16, 33, 15, 6, H); r(19, 39, 10, 5, H); r(22, 44, 5, 3, H); r(28, 28, 5, 9, Hd); r(17, 26, 14, 2, H); r(21, 29, 6, 1, shade(k, .5)); r(18, 31, 1, 7, Hl); r(22, 34, 1, 8, Hl); r(25, 35, 1, 8, Hd); }
  // front hair
  const top = (y2, w) => { r(17, 9, 14, 2, H); r(14, 11, 20, y2 - 11, H); r(13, 13, 2, w, H); r(33, 13, 2, w, Hd); r(18, 10, 7, 1, Hl); r(29, 11, 5, y2 - 11, Hd); };
  if (hs === 'bob') { top(16, 10); r(11, 13, 4, 18, H); r(33, 13, 4, 18, Hd); r(12, 31, 5, 2, H); r(31, 31, 5, 2, Hd); r(15, 16, 9, 2, H); r(15, 18, 4, 1, H); r(24, 16, 6, 1, H); r(12, 16, 1, 12, Hl); r(17, 12, 9, 1, Hl); }
  if (hs === 'short') { top(15, 7); r(15, 15, 5, 1, H); r(23, 15, 7, 1, H); }
  if (hs === 'updo') { top(15, 6); r(15, 15, 7, 2, H); r(14, 17, 2, 3, H); r(26, 15, 7, 1, H); r(12, 20, 1, 8, H); }
  if (hs === 'bun') { top(15, 6); r(15, 15, 8, 1, H); r(25, 15, 8, 1, Hd); r(23, 11, 1, 4, Hd); }
  if (hs === 'slick') { top(14, 7); r(21, 14, 6, 1, H); r(23, 15, 2, 1, H); for (let i = 0; i < 4; i++) r(16 + i * 4, 10, 1, 4, Hl); }
  if (hs === 'side') { top(14, 8); r(20, 14, 14, 2, H); r(28, 16, 5, 1, H); r(19, 10, 1, 4, Hd); r(22, 11, 8, 1, Hl); }
  if (hs === 'puff') { r(14, 10, 20, 4, H); r(15, 14, 4, 1, H); r(22, 14, 3, 1, H); r(29, 14, 4, 1, Hd); }
  if (hs === 'balding') { r(12, 17, 3, 9, H); r(33, 17, 3, 9, Hd); r(11, 19, 2, 5, H); r(35, 19, 2, 5, Hd); r(16, 13, 16, 2, k); r(18, 12, 12, 1, k); r(20, 13, 5, 1, kl); }
  if (hs === 'flapper') { top(16, 12); r(12, 14, 3, 12, H); r(33, 14, 3, 12, Hd); r(14, 25, 4, 2, H); r(30, 25, 4, 2, Hd); r(17, 26, 2, 1, H); r(29, 26, 2, 1, H); r(15, 16, 18, 1, H); r(17, 12, 8, 1, Hl); }
  if (hs === 'wavy' || hs === 'long') { top(15, 12); r(15, 15, 6, 3, H); r(15, 18, 2, 4, H); r(27, 15, 6, 2, H); r(31, 17, 2, 5, Hd); }
  if (hs === 'curls') { top(15, 8); r(16, 15, 4, 2, H); r(21, 15, 5, 1, H); r(27, 15, 5, 2, Hd); r(17, 12, 3, 1, Hl); r(24, 11, 3, 1, Hl); }
  if (hs === 'curly') { top(14, 7); for (let i = 0; i < 5; i++) { r(14 + i * 4, 7 + (i % 2), 4, 3, H); r(15 + i * 4, 7 + (i % 2), 2, 1, Hl); } for (let i = 0; i < 4; i++) r(15 + i * 5, 14, 3, 2, i > 2 ? Hd : H); }
  if (hs === 'none' && L.hat !== 'habit' && !L.robot) { r(18, 11, 12, 2, k); r(16, 13, 16, 2, k); r(29, 12, 3, 4, ks); r(19, 12, 5, 1, kl); }
  if (HAIRX[hs]) HAIRX[hs].p(K, top);
  FACEX.p(K);
  // glasses
  if (L.glasses && !['monocle', 'mirror', 'visor'].includes(L.glasses)) { const g = L.glasses === 'cat' ? '#8a1f43' : L.glasses === 'round' ? '#c99a35' : '#17171d'; for (const q of [16, 25]) { r(q, 20, 7, 1, g); r(q, 25, 7, 1, g); r(q, 20, 1, 6, g); r(q + 6, 20, 1, 6, g); r(q + 1, 21, 1, 1, '#dff3f7'); r(q + 5, 24, 1, 1, '#dff3f7'); } r(23, 22, 2, 1, g); if (L.glasses === 'cat') { r(14, 19, 3, 1, g); r(31, 19, 3, 1, g); } }
  if (L.glasses === 'monocle') { r(25, 20, 7, 1, '#e0b04a'); r(25, 25, 7, 1, '#e0b04a'); r(25, 20, 1, 6, '#e0b04a'); r(31, 20, 1, 6, '#e0b04a'); r(32, 25, 1, 12, '#c99a35'); r(26, 21, 1, 1, '#dff3f7'); }
  if (L.earring) { r(13, 26, 2, 3, L.earring); r(33, 26, 2, 3, shade(L.earring, .8)); }
  // hats
  if (HATX[L.hat]) HATX[L.hat].p(K);
  switch (L.hat) {
    case 'captain': r(13, 12, 22, 3, h); r(10, 3, 28, 7, '#f7f4ec'); r(13, 1, 22, 2, '#fff'); r(12, 10, 24, 2, '#e2ddd0'); r(32, 3, 6, 7, '#d3cdbd'); r(13, 15, 22, 2, '#120d18'); r(15, 17, 18, 1, '#120d18'); r(15, 15, 8, 1, '#4a4258'); r(21, 7, 6, 6, '#f0c24b'); r(23, 8, 2, 4, '#fff0b0'); break;
    case 'veil': r(3, 11, 42, 4, h); r(6, 10, 36, 1, hl); r(6, 15, 36, 1, hd); r(13, 2, 22, 9, h); r(15, 1, 18, 1, h); r(30, 2, 5, 9, hd); r(13, 8, 22, 3, '#efd8ff'); r(30, 0, 8, 6, '#efd8ff'); r(33, 1, 4, 4, '#c9a4ea'); x.globalAlpha = .55; for (let j = 0; j < 5; j++) for (let i = 0; i < 9; i++) r(14 + i * 2 + (j % 2), 16 + j * 2, 1, 1, '#2a1240'); x.globalAlpha = 1; break;
    case 'top': r(13, 0, 22, 12, h); r(29, 0, 6, 12, hd); r(15, 0, 2, 9, hl); r(13, 8, 22, 4, L.hatb); r(29, 8, 6, 4, shade(L.hatb, .7)); r(8, 12, 32, 2, h); r(10, 14, 28, 1, '#0e0a14'); break;
    case 'goggles': r(13, 13, 22, 3, '#3a2416'); for (const q of [15, 25]) { r(q, 11, 9, 6, '#c98b3a'); r(q + 1, 12, 7, 4, '#7ec6da'); r(q + 1, 12, 3, 1, '#e8fbff'); r(q + 5, 15, 3, 1, '#4a93a8'); } break;
    case 'band': r(12, 13, 24, 3, h); r(12, 13, 24, 1, hl); r(30, 13, 6, 3, hd); r(31, 11, 5, 6, '#fff4c2'); r(32, 12, 3, 3, '#d23b4a'); for (let i = 0; i < 9; i++) { r(35 + (i > 4 ? 1 : 0), 10 - i, 2, 1, '#fff4c2'); r(37 + (i > 2 ? 1 : 0), 9 - i, 2, 1, '#e9d48a'); } break;
    case 'chef': r(12, 9, 24, 5, '#fff'); r(31, 9, 5, 5, '#d9d6cf'); r(9, 0, 30, 9, '#fff'); r(33, 0, 6, 9, '#d9d6cf'); r(16, 3, 1, 6, '#e6e3dc'); r(24, 2, 1, 7, '#e6e3dc'); break;
    case 'straw': r(3, 12, 42, 3, h); r(5, 15, 38, 1, hd); r(13, 3, 22, 9, h); r(15, 2, 18, 1, hl); r(30, 3, 5, 9, hd); r(13, 9, 22, 3, '#8a3a2a'); for (let i = 0; i < 9; i++) r(5 + i * 4, 13, 2, 1, hl); break;
    case 'nurse': r(13, 7, 22, 6, '#fff'); r(15, 5, 18, 2, '#fff'); r(30, 7, 5, 6, '#d8dde6'); r(23, 6, 2, 6, '#d8434a'); r(21, 8, 6, 2, '#d8434a'); break;
    case 'pillbox': r(14, 3, 20, 10, h); r(29, 3, 5, 10, hd); r(14, 10, 20, 3, '#f0c24b'); r(14, 3, 20, 1, hl); r(23, 5, 3, 3, '#f0c24b'); break;
    case 'habit': r(12, 5, 24, 8, h); r(10, 8, 5, 26, h); r(33, 8, 5, 26, hd); r(14, 12, 20, 3, '#fff'); r(13, 14, 2, 18, '#fff'); r(33, 14, 2, 18, '#d6d6e0'); r(14, 31, 5, 4, '#fff'); r(29, 31, 5, 4, '#d6d6e0'); break;
    case 'press': r(6, 11, 36, 3, h); r(8, 14, 32, 1, hd); r(12, 2, 24, 9, h); r(15, 1, 8, 1, h); r(26, 1, 8, 1, h); r(31, 2, 5, 9, hd); r(12, 8, 24, 3, '#3a2d20'); r(28, 3, 8, 7, '#fff'); r(29, 5, 6, 1, '#b8424c'); r(29, 7, 5, 1, '#8b8fa3'); break;
    case 'stars': r(12, 4, 24, 11, h); r(15, 2, 18, 2, h); r(10, 8, 5, 26, h); r(33, 8, 5, 26, hd); r(30, 4, 6, 11, hd); r(14, 14, 20, 2, '#f0d060'); for (const [a, b] of [[17, 6], [24, 4], [30, 8], [20, 10], [11, 18], [35, 22], [12, 28]]) { r(a, b, 1, 1, '#fff6c8'); r(a - 1, b, 3, 1, '#f0d060'); r(a, b - 1, 1, 3, '#f0d060'); } r(22, 13, 4, 4, '#8fd6d9'); break;
    case 'tiara': r(14, 10, 20, 2, h); for (const [a, b] of [[16, 8], [20, 7], [23, 4], [27, 7], [31, 8]]) r(a, b, 2, 11 - b, h); r(23, 6, 2, 2, '#8fd6d9'); r(20, 9, 2, 1, '#d8436a'); r(27, 9, 2, 1, '#d8436a'); break;
  }
  return PORTRAITS[key] = outline(c);
}

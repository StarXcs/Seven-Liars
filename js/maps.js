// Three maps. Rooms are rectangles plus a furniture list.
// Furniture line: "type dx dy" (offset from the room's top-left floor tile). Add "*name" to make it searchable.
const FSIZE = { bookcase: [2, 1], desk: [2, 1], roundtable: [2, 2], sofa: [2, 1], piano: [3, 2], fireplace: [2, 1], flowerbed: [2, 1], fountain: [2, 2],
  display: [2, 1], pew: [3, 1], altar: [2, 1], organ: [2, 1], winerack: [2, 1], stove: [2, 1], counter: [2, 1], island: [3, 1], billiard: [3, 2],
  bed: [2, 2], wardrobe: [2, 1], radio: [2, 1], roulette: [2, 2], cardtable: [2, 2], engine: [3, 2], gauge: [2, 1], bigcrate: [2, 2], pool: [8, 3],
  lounger: [1, 2], telescope: [4, 3], console: [2, 1], labbench: [2, 1], gondola: [3, 2], saunabench: [3, 1], bench: [2, 1], cabinet: [2, 1], bar: [2, 1],
  vanity: [2, 1], coal: [2, 1], charttable: [2, 1], potting: [2, 1], longtable: [6, 2], stairs: [3, 2], rug: [4, 3], bigrug: [6, 4], cot: [1, 2], lifeboat: [2, 3], messtable: [3, 1], sideboard: [2, 1] };
const FLAT = { rug: 1, bigrug: 1 }, CALLERS = { phone: 1 };
Object.assign(FSIZE, { pond: [5, 3] });

const MAPS = {
  manor: {
    theme: 'classic', name: 'Hollowmere Manor', w: 38, h: 34, sky: 'rain', out: 'garden', outR: 9, passage: 'secret passage',
    blurb: 'A rain-lashed mansion with ten rooms around a great hall. Hidden passages link the far corners.',
    hubName: 'Grand Hall', hub: [14, 12, 10, 8], start: [18, 18], body: [18, 15],
    halls: [[11, 2, 2, 31], [25, 2, 2, 31], [11, 9, 16, 2], [11, 21, 16, 2]],
    residue: { paper: 'paper dust', wax: 'candle wax', soil: 'damp soil', soot: 'coal soot' },
    zones: { w: 'the west wing', c: 'the middle of the house', e: 'the east wing' },
    hubFurn: ['bigrug 2 2', 'clock 0 0', 'phone 9 0', 'pillar 1 1', 'pillar 8 1', 'pillar 1 6', 'pillar 8 6', 'plant 0 7', 'plant 9 7'],
    rooms: {
      library: { n: 'Library', r: [1, 2, 9, 7], fl: 'wood', wl: 'green', z: 'w', res: 'paper', hatch: [7, 5], f: ['rug 3 3', 'bookcase 0 0 *Tall bookcase', 'bookcase 2 0', 'fireplace 4 0', 'bookcase 6 0 *Ladder shelf', 'clock 8 0', 'desk 4 4 *Reading desk', 'armchair 1 3', 'armchair 1 5', 'globe 0 6 *Old globe', 'plant 8 6'] },
      smoking: { n: 'Smoking Room', r: [1, 10, 9, 6], fl: 'carpetred', wl: 'brown', z: 'w', res: 'soot', hatch: [6, 4], f: ['bar 0 0 *Drinks cabinet', 'fireplace 3 0', 'bookcase 6 0', 'armchair 2 2', 'sidetable 3 2 *Chess table', 'armchair 4 2', 'humidor 0 4 *Cigar humidor', 'sofa 3 5', 'plant 8 5'] },
      chapel: { n: 'Chapel', r: [1, 17, 9, 6], fl: 'stone', wl: 'grey', z: 'w', res: 'wax', hatch: [4, 5], f: ['booth 0 0 *Confession booth', 'candles 2 0', 'altar 3 0 *Altar', 'candles 5 0', 'organ 7 0 *Pipe organ', 'pew 0 3', 'pew 5 3', 'pew 0 5', 'pew 5 5'] },
      conservatory: { n: 'Conservatory', r: [1, 24, 9, 9], fl: 'tilegreen', wl: 'glass', z: 'w', res: 'soil', hatch: [6, 1], f: ['flowerbed 0 0 *Orchid bed', 'flowerbed 3 0', 'palm 6 0', 'palm 8 0', 'palm 0 3', 'fountain 3 3 *Lily fountain', 'birdcage 8 5 *Birdcage', 'potting 5 6 *Potting bench', 'flowerbed 0 6', 'bench 2 8', 'palm 8 8', 'plant 0 8'] },
      gallery: { n: 'Gallery', r: [14, 2, 10, 6], fl: 'marble', wl: 'plum', z: 'c', res: 'paper', hatch: [6, 4], f: ['vase 0 0 *Porcelain vase', 'statue 2 1 *Marble statue', 'display 4 2 *Display case', 'statue 7 1', 'vase 9 0', 'easel 0 4 *Covered easel', 'bench 7 4', 'plant 9 5'] },
      dining: { n: 'Dining Hall', r: [14, 24, 10, 8], fl: 'wood', wl: 'red', z: 'c', res: 'wax', hatch: [1, 6], f: ['sideboard 0 0 *Sideboard', 'candles 2 0', 'candles 7 0', 'cabinet 8 0 *China cabinet', 'longtable 2 3 *Banquet table', 'chair 2 2', 'chair 4 2', 'chair 6 2', 'chair 3 5', 'chair 5 5', 'chair 7 5', 'plant 0 7', 'cart 8 7 *Serving cart'] },
      music: { n: 'Music Room', r: [28, 2, 9, 7], fl: 'woodlight', wl: 'blue', z: 'e', res: 'paper', hatch: [2, 5], f: ['cabinet 1 0 *Sheet music cabinet', 'gramophone 4 0', 'harp 7 0 *Harp', 'rug 3 2', 'piano 4 2 *Grand piano', 'candles 8 4', 'sofa 4 6', 'plant 8 6'] },
      trophy: { n: 'Trophy Room', r: [28, 10, 9, 6], fl: 'carpetgreen', wl: 'brown', z: 'e', res: 'soot', hatch: [2, 4], f: ['armor 0 0 *Suit of armour', 'fireplace 2 0', 'display 5 0 *Trophy case', 'armor 8 0', 'billiard 3 3 *Billiard table', 'bear 8 3 *Stuffed bear', 'plant 0 5'] },
      cellar: { n: 'Wine Cellar', r: [28, 17, 9, 6], fl: 'dirt', wl: 'stone', z: 'e', res: 'soil', hatch: [6, 5], f: ['winerack 1 0 *Dusty wine rack', 'winerack 4 0', 'barrel 7 0', 'barrel 8 0', 'barrel 8 2 *Oak barrel', 'messtable 3 3', 'crate 1 5 *Straw crate', 'crate 2 5', 'crate 8 5'] },
      kitchen: { n: 'Kitchen', r: [28, 24, 9, 9], fl: 'checker', wl: 'cream', z: 'e', res: 'soot', hatch: [6, 6], f: ['stove 0 0 *Cast-iron stove', 'counter 2 0', 'sink 4 0', 'counter 5 0', 'icebox 8 0 *Icebox', 'island 3 4 *Butcher block', 'pantry 0 7 *Pantry shelf', 'barrel 8 8', 'crate 7 8', 'plant 8 4'] }
    },
    doors: [[10, 5], [10, 12], [10, 19], [10, 27], [18, 8], [19, 8], [18, 11], [19, 11], [18, 20], [19, 20], [13, 15], [13, 16], [24, 15], [24, 16], [18, 23], [19, 23], [13, 28], [24, 28], [27, 5], [27, 12], [27, 19], [27, 27]]
  },

  liner: {
    theme: 'classic', outName: 'Open deck', jam: 'A bulkhead slams shut', name: 'SS Corvina', w: 26, h: 51, sky: 'night', out: 'sea', outR: 8, passage: 'crew hatch',
    blurb: 'An ocean liner a thousand miles from land. Long and narrow, with open decks and crew hatches below.',
    hubName: 'Grand Atrium', hub: [4, 18, 18, 6], start: [12, 22], body: [12, 20],
    halls: [[12, 11, 2, 7], [12, 24, 2, 19]],
    deck: [[10, 1, 6], [8, 2, 10], [7, 3, 12], [5, 4, 16], [4, 5, 18], [3, 6, 20], [3, 7, 20], [2, 8, 22], [2, 9, 22], [1, 10, 24], ...Array.from({ length: 36 }, (_, i) => [1, 11 + i, 24]), [2, 47, 22], [3, 48, 20], [5, 49, 16]],
    residue: { grease: 'engine grease', salt: 'sea salt', lint: 'carpet lint', powder: 'white powder' },
    zones: { f: 'the bow end', m: 'amidships', a: 'the stern end' },
    hubFurn: ['bigrug 6 1', 'stairs 1 0', 'stairs 14 0', 'phone 5 0', 'clock 12 0', 'sofa 1 5', 'sofa 15 5', 'plant 0 5', 'plant 17 5', 'pillar 5 4', 'pillar 12 4'],
    rooms: {
      bridge: { n: 'Bridge', r: [9, 5, 8, 4], fl: 'woodlight', wl: 'white', z: 'f', res: 'salt', hatch: [1, 3], f: ['console 0 0 *Control console', 'helm 3 0', 'console 5 0', 'charttable 0 2 *Chart table', 'telegraph 7 2 *Engine telegraph'] },
      radio: { n: 'Radio Room', r: [4, 12, 7, 5], fl: 'steel', wl: 'navy', z: 'f', res: 'grease', hatch: [3, 4], f: ['radio 0 0 *Wireless set', 'radio 2 0', 'filecab 5 0 *Signal cabinet', 'filecab 6 0', 'desk 1 2 *Operator desk', 'crate 0 4', 'plant 6 4'] },
      captain: { n: "Captain's Quarters", r: [15, 12, 7, 5], fl: 'carpetblue', wl: 'wood', z: 'f', res: 'lint', hatch: [4, 3], f: ['desk 0 0 *Captain desk', 'bookcase 2 0', 'bed 5 0', 'seachest 0 4 *Sea chest', 'globe 2 4 *Brass globe', 'plant 6 4'] },
      casino: { n: 'Casino', r: [4, 25, 7, 5], fl: 'carpetred', wl: 'plum', z: 'm', res: 'lint', hatch: [4, 3], f: ['slot 0 0 *Slot machine', 'slot 1 0', 'slot 2 0', 'bar 4 0 *Casino bar', 'roulette 1 3 *Roulette table', 'plant 6 0', 'stool 5 4'] },
      infirmary: { n: 'Infirmary', r: [15, 25, 7, 5], fl: 'tilewhite', wl: 'mint', z: 'm', res: 'powder', hatch: [3, 3], f: ['medcab 0 0 *Medicine cabinet', 'cot 2 0', 'cot 4 0 *Unmade cot', 'medcab 6 0', 'cart 1 4 *Instrument tray', 'desk 5 4 *Nurse desk'] },
      galley: { n: 'Galley', r: [4, 31, 7, 5], fl: 'checker', wl: 'cream', z: 'm', res: 'powder', hatch: [5, 3], f: ['stove 0 0 *Galley range', 'counter 2 0', 'sink 4 0', 'icebox 6 0 *Cold locker', 'island 1 3 *Chopping counter', 'barrel 0 4', 'crate 6 4'] },
      suite: { n: 'First-Class Suite', r: [15, 31, 7, 5], fl: 'carpetgold', wl: 'rose', z: 'm', res: 'lint', hatch: [3, 2], f: ['bed 0 0', 'wardrobe 3 0 *Travelling wardrobe', 'vanity 5 0 *Vanity mirror', 'seachest 0 4 *Steamer trunk', 'sofa 2 4', 'plant 6 4'] },
      engine: { n: 'Engine Room', r: [4, 37, 7, 5], fl: 'steel', wl: 'rust', z: 'a', res: 'grease', hatch: [4, 3], f: ['engine 0 0 *Main engine', 'gauge 4 0 *Gauge panel', 'pipes 6 0', 'toolbox 0 4 *Toolbox', 'coal 2 4 *Coal bin'] },
      cargo: { n: 'Cargo Hold', r: [15, 37, 7, 5], fl: 'steel', wl: 'rust', z: 'a', res: 'grease', hatch: [3, 3], f: ['bigcrate 0 0 *Netted cargo', 'crate 3 0', 'crate 4 0 *Marked crate', 'barrel 5 0', 'barrel 6 0', 'crate 1 4', 'seachest 5 4 *Locked trunk', 'barrel 6 4'] },
      sundeck: { n: 'Sun Deck', r: [1, 43, 24, 7], open: 1, fl: 'deck', wl: 'white', z: 'a', res: 'salt', hatch: [5, 1], f: ['lifeboat 2 1 *Lifeboat', 'pool 8 2', 'lounger 6 2', 'lounger 17 2', 'umbrella 18 2', 'bar 20 1 *Pool bar', 'cart 6 5 *Towel cart', 'lounger 20 3'] }
    },
    doors: [[12, 9], [13, 9], [11, 14], [14, 14], [22, 14], [3, 20], [22, 20], [11, 27], [3, 27], [14, 27], [11, 33], [14, 33], [22, 33], [11, 39], [14, 39]]
  },

  peak: {
    theme: 'classic', name: 'Frostpeak Observatory', w: 40, h: 38, sky: 'snow', out: 'snow', outR: 6, passage: 'ice tunnel', prints: 1,
    blurb: 'A snowed-in mountain station. Ten buildings, one blizzard, and footprints that last a few turns.',
    hubName: 'Great Lodge', hub: [14, 15, 12, 7], start: [19, 20], body: [19, 17],
    halls: [], snow: [1, 2, 38, 35],
    outFurn: ['lamppost 12 12', 'lamppost 27 12', 'lamppost 11 21', 'lamppost 27 21', 'lamppost 12 32', 'pine 26 9', 'pine 27 4', 'pine 13 5', 'pine 12 9', 'pine 10 13', 'rock 28 14', 'sled 28 18', 'pond 30 32', 'snowman 28 33', 'rock 36 21', 'pine 36 32', 'pine 37 34', 'pine 25 34', 'pine 16 35', 'rock 22 33', 'pine 20 34'],
    residue: { ink: 'star-chart ink', ash: 'wood ash', water: 'meltwater', oil: 'machine oil' },
    zones: { w: 'the west slope', c: 'the middle of the station', e: 'the east slope' },
    hubFurn: ['bigrug 3 1', 'clock 0 0', 'fireplace 2 0', 'phone 11 0', 'bookcase 8 0', 'sofa 1 5', 'armchair 9 5', 'armchair 10 5', 'plant 0 6', 'plant 11 6'],
    rooms: {
      dome: { n: 'Telescope Dome', r: [15, 4, 10, 8], cut: 1, fl: 'marbleblue', wl: 'navy', z: 'c', res: 'ink', hatch: [2, 6], f: ['console 2 0 *Tracking console', 'console 4 0', 'bookcase 6 0 *Star-chart shelf', 'telescope 3 2 *Great telescope', 'globe 9 3 *Star globe', 'stool 1 5'] },
      lab: { n: 'Laboratory', r: [3, 4, 8, 6], fl: 'tilewhite', wl: 'mint', z: 'w', res: 'oil', hatch: [6, 4], f: ['labbench 0 0 *Lab bench', 'tank 2 0 *Specimen tank', 'tank 3 0', 'filecab 5 0', 'pantry 7 0 *Chemical shelf', 'labbench 1 3', 'stool 1 4', 'crate 0 5'] },
      archive: { n: 'Archive', r: [29, 4, 8, 6], fl: 'wood', wl: 'green', z: 'e', res: 'ink', hatch: [1, 4], f: ['bookcase 0 0 *Weather records', 'bookcase 2 0', 'bookcase 4 0', 'filecab 6 0', 'filecab 7 0 *Map drawers', 'desk 5 3 *Archivist desk', 'bookcase 2 2', 'globe 0 5', 'plant 7 5'] },
      greenhouse: { n: 'Greenhouse', r: [2, 14, 7, 6], fl: 'tilegreen', wl: 'glass', z: 'w', res: 'water', hatch: [5, 4], f: ['flowerbed 0 0 *Alpine bed', 'flowerbed 3 0', 'palm 6 0', 'potting 1 2 *Potting bench', 'flowerbed 0 5', 'flowerbed 3 5', 'barrel 6 5 *Water barrel', 'plant 0 3'] },
      cable: { n: 'Cable Car Station', r: [31, 14, 6, 6], fl: 'steel', wl: 'rust', z: 'e', res: 'oil', hatch: [1, 4], f: ['winch 0 0 *Winch', 'gauge 1 0', 'gondola 3 0 *Cable car', 'toolbox 5 3 *Toolbox', 'crate 5 5', 'barrel 0 5'] },
      dorm: { n: 'Dormitory', r: [2, 24, 9, 6], fl: 'woodlight', wl: 'wood', z: 'w', res: 'ash', hatch: [4, 3], f: ['bed 0 0 *Rumpled bed', 'locker 2 0 *Locker', 'potstove 5 0', 'bed 7 0', 'bed 0 4', 'seachest 3 5 *Footlocker', 'bed 7 4', 'plant 8 3'] },
      boiler: { n: 'Boiler Room', r: [29, 24, 8, 6], fl: 'steel', wl: 'rust', z: 'e', res: 'ash', hatch: [3, 4], f: ['pipes 0 0', 'gauge 1 0 *Pressure gauges', 'engine 5 0 *Boiler', 'coal 0 4 *Coal heap', 'toolbox 7 4 *Tool chest', 'barrel 7 5', 'pipes 4 0'] },
      mess: { n: 'Mess Hall', r: [14, 26, 7, 6], fl: 'checker', wl: 'cream', z: 'c', res: 'ash', hatch: [1, 4], f: ['stove 0 0 *Mess stove', 'icebox 6 0 *Icebox', 'sink 5 0', 'messtable 2 2 *Long table', 'messtable 2 4', 'pantry 6 5 *Pantry shelf', 'stool 1 2', 'stool 5 4', 'barrel 0 5'] },
      sauna: { n: 'Sauna', r: [22, 26, 5, 5], fl: 'woodred', wl: 'wood', z: 'c', res: 'water', hatch: [1, 2], f: ['towels 0 0 *Towel rack', 'stones 4 0 *Hot stones', 'saunabench 0 4', 'bucket 4 4 *Water bucket', 'plant 0 2'] },
      cave: { n: 'Ice Cave', r: [3, 32, 8, 4], fl: 'ice', wl: 'ice', z: 'w', res: 'water', hatch: [4, 2], f: ['crystal 0 0', 'crystal 1 0 *Ice crystals', 'seachest 3 0 *Frozen chest', 'crystal 5 0', 'pack 6 0 *Climber pack', 'crystal 0 3', 'crystal 7 3', 'crystal 3 3'] }
    },
    doors: [[19, 12], [20, 12], [11, 7], [6, 10], [28, 7], [33, 10], [9, 16], [19, 14], [20, 14], [13, 18], [26, 18], [19, 22], [20, 22], [30, 16], [11, 26], [6, 23], [32, 23], [17, 25], [24, 25], [11, 33]]
  }
};

const T_VOID = 0, T_FLOOR = 1, T_WALL = 2, T_DOOR = 3;
function buildMap(id) {
  const D = MAPS[id], W = D.w, H = D.h, N = W * H;
  const t = new Uint8Array(N), region = new Array(N).fill(null), solid = new Uint8Array(N), out = new Uint8Array(N);
  const at = (x, y) => y * W + x, ok = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
  const rect = (r, fn) => { for (let y = r[1]; y < r[1] + r[3]; y++) for (let x = r[0]; x < r[0] + r[2]; x++) fn(x, y); };
  // open air first
  if (D.deck) for (const [x0, y, w] of D.deck) for (let x = x0; x < x0 + w; x++) { t[at(x, y)] = T_FLOOR; region[at(x, y)] = 'out'; out[at(x, y)] = 1; }
  const yard = D.snow || D.yard;
  if (yard) rect(yard, (x, y) => { t[at(x, y)] = T_FLOOR; region[at(x, y)] = 'out'; out[at(x, y)] = 1; });
  const blocks = [];
  const cutAt = (R, x, y) => { if (!R.cut) return false; const a = x - R.r[0], b = y - R.r[1], c = R.r[2] - 1 - a, d = R.r[3] - 1 - b; return Math.min(a, c) + Math.min(b, d) < 2 && !(b === 0 && a > 1 && c > 1); };
  if (D.deck || yard) { // carve wall rings out of the open air
    for (const R of Object.values(D.rooms)) if (!R.open) blocks.push(R.r);
    if (!D.hubOpen) blocks.push(D.hub);
    for (const r of blocks) rect([r[0] - 1, r[1] - 1, r[2] + 2, r[3] + 2], (x, y) => { t[at(x, y)] = T_WALL; region[at(x, y)] = null; out[at(x, y)] = 0; });
    if (D.deck) for (const h of D.halls) rect([h[0] - 1, h[1], h[2] + 2, h[3]], (x, y) => { t[at(x, y)] = T_WALL; region[at(x, y)] = null; out[at(x, y)] = 0; });
  }
  for (const r of D.halls) rect(r, (x, y) => { t[at(x, y)] = T_FLOOR; region[at(x, y)] = 'corr'; out[at(x, y)] = 0; });
  rect(D.hub, (x, y) => { t[at(x, y)] = T_FLOOR; region[at(x, y)] = 'hub'; if (D.hubOpen) out[at(x, y)] = 1; });
  for (const [k, R] of Object.entries(D.rooms)) rect(R.r, (x, y) => {
    if (cutAt(R, x, y)) { t[at(x, y)] = T_WALL; return; }
    if (R.open) { if (t[at(x, y)] === T_FLOOR) region[at(x, y)] = k; return; }
    t[at(x, y)] = T_FLOOR; region[at(x, y)] = k; out[at(x, y)] = 0;
  });
  if (!D.deck && !yard) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (t[at(x, y)] === T_VOID) {
    let near = false; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) if (ok(x + a, y + b) && t[at(x + a, y + b)] === T_FLOOR) near = true;
    if (near) t[at(x, y)] = 9;
  }
  // a curtain wall around the open yard
  if (D.ringWall) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (t[at(x, y)] === T_VOID) for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) if (ok(x + a, y + b) && out[at(x + a, y + b)]) t[at(x, y)] = 9;
  for (let i = 0; i < N; i++) if (t[i] === 9) t[i] = T_WALL;
  const doors = [];
  for (const [x, y] of D.doors) {
    t[at(x, y)] = T_DOOR; out[at(x, y)] = 0;
    const horiz = t[at(x, y - 1)] === T_FLOOR && t[at(x, y + 1)] === T_FLOOR;   // walk through vertically
    const sides = horiz ? [region[at(x, y - 1)], region[at(x, y + 1)]] : [region[at(x - 1, y)], region[at(x + 1, y)]];
    const rooms = sides.filter(s => s && s !== 'corr' && s !== 'out');
    doors.push({ x, y, horiz, sides, rooms });
    region[at(x, y)] = 'door';
  }
  const furn = [], spots = {}, rooms = {};
  const place = (key, ox, oy, line) => {
    const [head, spotName] = line.split(' *'), [type, dx, dy] = head.split(' ');
    const [w, h] = FSIZE[type] || [1, 1], f = { type, x: ox + +dx, y: oy + +dy, w, h, room: key };
    if (!FLAT[type]) rect([f.x, f.y, w, h], (x, y) => { solid[at(x, y)] = 1; });
    if (spotName) { const id2 = key + ':' + (spots[key] || (spots[key] = [])).length; f.spot = id2; spots[key].push({ id: id2, name: spotName, room: key, x: f.x, y: f.y, w, h }); }
    furn.push(f);
  };
  for (const l of D.hubFurn) place('hub', D.hub[0], D.hub[1], l);
  for (const l of D.outFurn || []) place('out', 0, 0, l);
  rooms.hub = { id: 'hub', name: D.hubName, r: D.hub, floor: D.hubFl || 'hub', wall: D.hubWl || 'hub', open: D.hubOpen };
  for (const [k, R] of Object.entries(D.rooms)) {
    rooms[k] = { id: k, name: R.n, r: R.r, floor: R.fl, wall: R.wl, zone: R.z, res: R.res, hatch: [R.r[0] + R.hatch[0], R.r[1] + R.hatch[1]], open: R.open };
    for (const l of R.f) place(k, R.r[0], R.r[1], l);
  }
  const phone = furn.find(f => CALLERS[f.type]);
  const walk = i => (t[i] === T_FLOOR || t[i] === T_DOOR) && !solid[i];
  // drop open-air tiles nobody can reach
  const seen = new Uint8Array(N), q = [at(...D.start)]; seen[q[0]] = 1;
  while (q.length) { const i = q.pop(); for (const d of [1, -1, W, -W]) { const j = i + d; if (j >= 0 && j < N && !seen[j] && walk(j)) { seen[j] = 1; q.push(j); } } }
  for (let i = 0; i < N; i++) if (out[i] && walk(i) && !seen[i]) { t[i] = T_VOID; out[i] = 0; region[i] = null; }
  const free = {};
  for (let i = 0; i < N; i++) if (t[i] === T_FLOOR && !solid[i] && region[i]) {
    const x = i % W, y = (i / W) | 0; let nearDoor = false;
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (ok(x + a, y + b) && t[at(x + a, y + b)] === T_DOOR) nearDoor = true;
    if (!nearDoor) (free[region[i]] || (free[region[i]] = [])).push([x, y]);
  }
  return { id, D, W, H, t, region, solid, out, doors, furn, spots, rooms, roomIds: Object.keys(D.rooms), free, phone, at, ok, walk, start: D.start, body: D.body };
}

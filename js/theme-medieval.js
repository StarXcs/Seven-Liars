// Medieval theme: cast, side characters, weapons, wording and three maps.
Object.assign(FSIZE, { throne: [2, 1], tapestry: [2, 1], weaponrack: [2, 1], forge: [2, 1], alembic: [2, 1], scrolls: [2, 1], strawbed: [2, 1], canopy: [2, 2], loom: [2, 1], bell: [2, 2], vat: [2, 2], horse: [2, 2], trough: [2, 1],
  millstone: [2, 2], oven: [2, 1], spit: [2, 1], well: [2, 2], stall: [3, 2], stocks: [2, 1], tomb: [2, 1], ossuary: [2, 1], lances: [2, 1], medbar: [3, 1], meddesk: [2, 1], cartwag: [3, 2], oak: [2, 2], royalrug: [6, 4] });
Object.assign(FLAT, { royalrug: 1 }); CALLERS.perch = 1;

addTheme('medieval', {
  name: 'Medieval', blurb: 'Castles, monks and torchlight. No police for a hundred miles.',
  SLOTS: ['9 bells', '10 bells', '11 bells'], SLOT_WORDS: ['nine bells', 'ten bells', 'eleven bells'],
  CAST: {
    isolde: { name: 'Isolde Fenn', short: 'Isolde', job: 'Village healer', color: '#4fa38a', pk: 'autopsy', perk: 'Healer', perkText: 'One look at a body tells you everything. Others need three.',
      look: { skin: '#efc8a4', hair: '#b5452a', hs: 'wavy', hat: 'hood', hatc: '#2f6f5e', top: '#35806c', trim: '#e6d9a8', kind: 'robe', lips: '#b24a48' }, hi: ['Hold still. You are bleeding. No? Good.', 'I mend people. I do not unmend them.', 'Ask quickly, the poultice is cooling.'] },
    aldous: { name: 'Sir Aldous Thorne', short: 'Aldous', job: 'Knight errant', color: '#5b7fc4', pk: 'stride', perk: 'Long March', perkText: '20 steps a turn instead of 15.',
      look: { skin: '#e2ac84', hair: '#6b4a2c', hs: 'short', hat: 'helm', hatc: '#a9b3c4', beard: 'thin', top: '#a9b3c4', trim: '#3b62b0', kind: 'plate', brow: 'thick', scar: 1 }, hi: ['By my sword, I speak plainly.', 'I have fought dragons. Small ones.', 'Honour asks. Honour answers.'] },
    maribel: { name: 'Countess Maribel Vane', short: 'Maribel', job: 'Countess', color: '#b04a78', pk: 'charm', perk: 'Noble Charm', perkText: 'Your first question to each person is free.',
      look: { skin: '#7a4a30', hair: '#201418', hs: 'long', hat: 'crown', hatc: '#f0c24b', top: '#9a2f5e', trim: '#f0c24b', kind: 'dress', lips: '#c23a58', pearls: 1, earring: '#f0c24b' }, hi: ['You may approach. That is close enough.', 'I outlived two husbands and one dragon scare.', 'Do sit. No, not on that.'] },
    fenwick: { name: 'Fenwick Jape', short: 'Fenwick', job: 'Court jester', color: '#d9592f', pk: 'trap', perk: "Fool's Doors", perkText: 'You know every hidden passage and use them for free.',
      look: { skin: '#f4d6bc', hair: '#c98a3a', hs: 'short', hat: 'jester', hatc: '#c8402c', hatb: '#e8bf4c', top: '#c8402c', trim: '#e8bf4c', kind: 'motley', brow: 'sharp', lips: '#a83a3a' }, hi: ['A riddle! What has six liars and one corpse?', 'I am paid to be a fool. What is your excuse?', 'Knock knock. Never mind, everyone is dead serious.'] },
    wren: { name: 'Wren Ashby', short: 'Wren', job: 'Poacher', color: '#7fa03c', pk: 'hands', perk: 'Light Fingers', perkText: 'The first search in every room is free.',
      look: { skin: '#c98a5e', hair: '#3a2418', hs: 'braids', hat: 'feather', hatc: '#4d6b2a', top: '#5f7a34', trim: '#8a5a33', kind: 'tunic', lips: '#a14a3c', scarf: '#8a5a33' }, hi: ['Those deer were like that when I found them.', 'I heard you coming three rooms ago.', 'Pockets? What pockets?'] },
    magnus: { name: 'Magnus Orrel', short: 'Magnus', job: 'Alchemist', color: '#7a5ad0', pk: 'eye', perk: "Alchemist's Eye", perkText: 'Spots that still hide something glint at you.',
      look: { skin: '#f0cdb0', hair: '#e8e6ee', hs: 'balding', hat: 'wizard', hatc: '#43348f', glasses: 'round', beard: 'long', top: '#4a3a9c', trim: '#f0d060', kind: 'robe' }, hi: ['Lead into gold? Any day now.', 'Do not touch that. Or that. Especially that.', 'The stars said you would be late.'] },
    lark: { name: 'Lark Donnelly', short: 'Lark', job: 'Minstrel', color: '#e0a83a', pk: 'pitch', perk: 'Keen Ear', perkText: 'You always hear which room everyone is in. Check the map.',
      look: { skin: '#f6d8bc', hair: '#e0b050', hs: 'bob', hat: 'softcap', hatc: '#b8742a', top: '#d08a2c', trim: '#fff1c8', kind: 'tunic', lips: '#c4483c', mole: 1 }, hi: ['I shall put you in a song. A short one.', 'Every lie has a rhythm. Yours limps.', 'Requests cost a copper.'] }
  },
  EXTRAS: {
    tobin: { name: 'Brother Tobin', short: 'Tobin', job: 'Monk', color: '#8a6a44', look: { skin: '#eac09c', hair: '#5a3a24', hs: 'tonsure', top: '#6b4a2e', trim: '#d8c8a0', kind: 'robe', pendant: '#c99a35' }, hi: ['Forgive me, I was at prayer. And at cheese.', 'Silence is a virtue. I am not good at it.'] },
    hilda: { name: 'Hilda Brand', short: 'Hilda', job: 'Blacksmith', color: '#b8553a', look: { skin: '#d99a72', hair: '#8a3b22', hs: 'braids', hat: 'bandana', hatc: '#7a2a22', top: '#e0d2b8', trim: '#7a2a22', kind: 'apron', brow: 'thick', soot: 1 }, hi: ['Talk while I hammer. Louder.', 'Steel is honest. That is why I like it.'] },
    gwen: { name: 'Old Gwen', short: 'Gwen', job: 'Washerwoman', color: '#7fa0b8', look: { skin: '#e6bfa2', hair: '#d8d4d0', hs: 'none', hat: 'wimple', hatc: '#c9d6de', top: '#5f7f96', trim: '#f1ede2', kind: 'apron' }, hi: ['You would not believe what comes out in the wash.', 'Blood needs cold water, dear. Just saying.'] },
    cedric: { name: 'Cedric Pell', short: 'Cedric', job: 'Squire', color: '#5f8fb0', look: { skin: '#f4d2b4', hair: '#c9923a', hs: 'curly', top: '#3f6f94', trim: '#e6d9a8', kind: 'tunic' }, hi: ['I polish the armour. I see who scratches it.', 'Sir says I talk too much. I do.'] },
    ysmay: { name: 'Abbess Ysmay', short: 'Ysmay', job: 'Abbess', color: '#5a5f8a', look: { skin: '#9a6242', hair: '#2a2a38', hs: 'none', hat: 'habit', hatc: '#2f3358', top: '#2f3358', trim: '#ffffff', kind: 'robe', pendant: '#f0c24b' }, hi: ['The truth, child. I have heard all the lies.', 'I keep the keys and the secrets.'] },
    corbet: { name: 'Baron Hugh Corbet', short: 'Corbet', job: 'Baron', color: '#8e2f44', look: { skin: '#f1bfa2', hair: '#6a3420', hs: 'balding', hat: 'circlet', hatc: '#d8a83a', beard: 'full', top: '#7a2436', trim: '#e8dcc0', kind: 'fur', brow: 'thick' }, hi: ['Have you any idea what this costs me?', 'My taxes are fair. Ask anyone I pay.'] },
    dunstan: { name: 'Dunstan Mell', short: 'Dunstan', job: 'Miller', color: '#d8cba0', look: { skin: '#f0c8a8', hair: '#b08a5a', hs: 'short', hat: 'softcap', hatc: '#e8dfc4', beard: 'walrus', top: '#d8cba0', trim: '#a08a5a', kind: 'apron' }, hi: ['Flour gets everywhere. So do footprints.', 'The mill turns. I listen.'] },
    rosalind: { name: 'Rosalind Oatley', short: 'Rosalind', job: 'Baker', color: '#e0a08a', look: { skin: '#fad6bc', hair: '#c4522c', hs: 'bun', hat: 'bandana', hatc: '#e8d8c0', top: '#d8785a', trim: '#fff4dc', kind: 'apron', lips: '#c8504a' }, hi: ['Bun? No? Suspicious.', 'I am up before the birds. I see things.'] },
    bram: { name: 'Bram Holt', short: 'Bram', job: 'Guard captain', color: '#6f7a8a', look: { skin: '#c98f6a', hair: '#2a2020', hs: 'short', hat: 'coif', hatc: '#8a94a6', beard: 'full', top: '#7a2a2a', trim: '#8a94a6', kind: 'plate', brow: 'thick' }, hi: ['Move along. Oh, it is you.', 'I had two men on the gate. Two.'] },
    elspeth: { name: 'Elspeth Grey', short: 'Elspeth', job: 'Seer', color: '#6a5a9a', look: { skin: '#f2d8cc', hair: '#cfc8dc', hs: 'long', hat: 'circlet', hatc: '#b8a8e0', top: '#4c3f78', trim: '#b8a8e0', kind: 'robe', lips: '#8a4a7a' }, hi: ['I saw this in the tea. And the soup.', 'You have a long road ahead. Mind the third step.'] },
    piers: { name: 'Piers Quill', short: 'Piers', job: 'Scribe', color: '#4f8a94', look: { skin: '#edc6a6', hair: '#4a3324', hs: 'side', glasses: 'round', top: '#2f6470', trim: '#e6d9a8', kind: 'robe' }, hi: ['I am writing this down. All of it.', 'Is that with one L or two?'] },
    nestor: { name: 'Nestor Vance', short: 'Nestor', job: 'Spice merchant', color: '#c98a2e', look: { skin: '#a56a40', hair: '#241a18', hs: 'none', hat: 'softcap', hatc: '#8a2f5a', beard: 'goatee', top: '#8a2f5a', trim: '#f0c24b', kind: 'fur', earring: '#f0c24b' }, hi: ['Saffron? Pepper? A small secret?', 'Everything has a price. Even silence.'] },
    tilda: { name: 'Tilda Rook', short: 'Tilda', job: 'Falconer', color: '#8a7a4a', look: { skin: '#e0a880', hair: '#2f2420', hs: 'bun', hat: 'feather', hatc: '#5a4a3a', top: '#6f5a38', trim: '#c9b88a', kind: 'tunic' }, hi: ['Birds notice everything. So do I.', 'Hush. You are upsetting the hawk.'] },
    godwin: { name: 'Godwin Moss', short: 'Godwin', job: 'Gravedigger', color: '#6a7a5a', look: { skin: '#cfae94', hair: '#8a8a84', hs: 'short', hat: 'hood', hatc: '#4a4a40', beard: 'thin', top: '#565648', trim: '#8a8a70', kind: 'robe' }, hi: ['Business is good. Too good.', 'They all come to me in the end.'] }
  },
  WEAPONS: {
    mace: { name: 'Iron Mace', group: 'struck' }, hammer: { name: "Smith's Hammer", group: 'struck' }, gargoyle: { name: 'Stone Gargoyle', group: 'struck' },
    dagger: { name: 'Silver Dagger', group: 'stabbed' }, spear: { name: 'Hunting Spear', group: 'stabbed' }, axe: { name: 'Battle Axe', group: 'stabbed' },
    bowstring: { name: 'Bowstring', group: 'silent' }, bellrope: { name: 'Bell Rope', group: 'silent' }, chalice: { name: 'Poisoned Chalice', group: 'silent' }
  },
  GROUPS: { struck: { label: 'Struck', text: 'One heavy blow. The weapon was blunt.' }, stabbed: { label: 'Cut', text: 'A single clean wound. The weapon had an edge.' }, silent: { label: 'Silent', text: 'No wound at all, but blue lips. Strangled or poisoned.' } },
  TRAITS: {
    hand: TRAITS.hand,
    shoe: { label: 'Boot', vals: ['small', 'medium', 'large'], show: v => v + ' boots', trace: v => 'A muddy print from a ' + v + ' boot.' },
    scent: { label: 'Scent', vals: ['woodsmoke', 'incense', 'mead'], show: v => 'smells of ' + v, trace: v => 'A dropped glove that smells of ' + v + '.' },
    cloth: { label: 'Cloth', vals: ['linen', 'leather', 'fur'], show: v => 'wears ' + v, trace: v => 'A torn scrap of ' + v + ', snagged on a splinter.' }
  },
  MOTIVES: {
    blackmail: { label: 'Blackmail', doc: (x, v) => `A sealed letter. ${v} was bleeding ${x} dry.`, talk: (x, v) => `${v} knew something about ${x}. Silver changed hands every month.` },
    debt: { label: 'Debt', doc: (x, v) => `A tally stick. ${x} owed ${v} more than a farm.`, talk: (x, v) => `${x} owed ${v} a heavy purse, and the debt was due.` },
    will: { label: 'Inheritance', doc: (x, v) => `A deed. ${x} gets the land if ${v} dies.`, talk: (x, v) => `${v} had just named ${x} as heir.` },
    love: { label: 'Jealousy', doc: (x, v) => `A love poem. ${v} stole the heart ${x} wanted.`, talk: (x, v) => `${x} and ${v} loved the same person. It got ugly.` },
    revenge: { label: 'Revenge', doc: (x, v) => `A burnt banner. ${v} ruined the family of ${x} years ago.`, talk: (x, v) => `${x} never forgave ${v} for what happened in the war.` },
    past: { label: 'False name', doc: (x, v) => `A wanted notice. ${v} knew ${x} under another name.`, talk: (x, v) => `${v} said ${x} was living under a false name.` }
  },
  SECRETS: [{ item: 'Sack of stolen candlesticks', did: 'pocketing the silver' }, { item: 'Bundle of love letters', did: 'meeting a secret sweetheart' }, { item: 'Pair of loaded dice', did: 'running a crooked dice game' }, { item: 'Keg of untaxed ale', did: 'hiding smuggled ale' }, { item: 'Map to a dragon hoard', did: 'digging for a dragon hoard' }, { item: 'Costume of a ghost', did: 'planning a prank that now looks terrible' }],
  TOOLS: { lantern: { name: 'Oil lamp', text: 'You can see when the torches go out.' }, coffee: { name: 'Herbal tonic', text: '+1 action for the next 4 turns.' }, glass: { name: 'Reading stone', text: 'Each search now tells you how many finds are left in the room.' }, key: { name: 'Iron key', text: 'It opens any locked door.' } },
  TWISTS: { ...TWISTS, storm: { name: 'Failing Torches', text: 'The wind will blow the torches out again and again. The killer likes the dark.' }, short: { name: 'Short Night', text: "The king's guard rides in early. Five fewer turns." }, restless: { name: 'Restless Halls', text: 'Nobody stays put. People change rooms almost every turn.' } },
  tx: {
    sharp: '', clock: (h, m) => (h || 12) + ':' + m, scene: 'Scattered rushes, a broken clasp, a hurried clean-up.', watch: 'A candle clock, snuffed in the fall.',
    law: "the king's guard arrives", lawEnd: "The king's guard arrives, the gates open, and the killer rides out among the crowd.", lost: 'Nobody believes you any more. The killer walks out through the front gate.',
    call: 'Letter', callIcon: 'raven', callDo: "Read the raven's letter", callMap: 'raven!', callIn: 'A raven has landed', callEnd: ['The raven flies off', 'It took the letter with it.'],
    callClear: (p, t) => `The gatekeeper swears ${p} was at the gate with him at ${t}. It was not ${p}.`, callWeapon: w => `The royal physician has read your notes on the wound. The ${w} does not match.`, callNone: 'The sheriff has nothing new, but the kind words help. +1 action.', clearedBy: "Cleared by the gatekeeper's letter.", labBy: 'Ruled out by the royal physician.',
    dark: ['The torches blow out', 'You can barely see your own hands. Three turns of this.', 'Your oil lamp holds back the dark.'], darkName: 'Torches out', light: ['The torches are lit again', 'Someone finally found the flint.'],
    gong: ['The second bell', 'The fourth bell'], jam: 'A door jams', note: 'A scrap of parchment in your pocket'
  },
  MAPS: {
    castle: {
      name: 'Ravenmoor Castle', w: 44, h: 41, sky: 'moat', out: 'yard', outR: 8, passage: 'secret stair', outName: 'Courtyard', yard: [4, 5, 36, 32], ringWall: 1, outFl: 'cobble', outWl: 'castle', hubFl: 'flag', hubWl: 'banner', doorFl: 'flag',
      blurb: 'Four towers, a moat and a cobbled yard around the great hall. Hidden stairs run inside the walls.',
      hubName: 'Great Hall', hub: [16, 16, 12, 8], start: [21, 21], body: [21, 19], halls: [],
      residue: { straw: 'loose straw', gilt: 'gold leaf', soot: 'hearth soot', tallow: 'candle tallow' }, zones: { w: 'the west wall', c: 'the heart of the castle', e: 'the east wall' },
      hubFurn: ['royalrug 3 2', 'armor 0 0', 'fireplace 2 0', 'weaponrack 8 0', 'perch 11 0', 'brazier 1 5', 'brazier 10 5', 'barrel 0 7', 'barrel 11 7'],
      outFurn: ['torchpost 13 13', 'torchpost 30 13', 'torchpost 13 27', 'torchpost 30 27', 'haybale 14 5', 'haybale 13 5', 'crate 30 5', 'barrel 29 5', 'crate 16 36'],
      rooms: {
        alchemist: { n: "Alchemist's Tower", r: [4, 5, 8, 7], cut: 1, fl: 'wood', wl: 'castle', z: 'w', res: 'soot', hatch: [5, 2], f: ['potions 2 0 *Potion shelf', 'alembic 3 0 *Alembic bench', 'potions 5 0', 'cauldron 3 3 *Bubbling cauldron', 'lectern 5 4', 'globe 1 5'] },
        throne: { n: 'Throne Room', r: [16, 5, 12, 6], fl: 'marble', wl: 'banner', z: 'c', res: 'gilt', hatch: [1, 3], f: ['royalrug 3 1', 'throne 5 0 *Royal throne', 'armor 3 0', 'armor 8 0', 'tapestry 0 0 *Faded tapestry', 'tapestry 10 0', 'brazier 2 3', 'brazier 9 3', 'chest 0 5 *Tribute chest', 'statue 11 5 *Stone saint'] },
        scriptorium: { n: 'Scriptorium', r: [32, 5, 8, 7], cut: 1, fl: 'woodlight', wl: 'castle', z: 'e', res: 'gilt', hatch: [5, 5], f: ['scrolls 2 0 *Scroll rack', 'scrolls 4 0', 'lectern 2 3 *Copying desk', 'lectern 4 3 *Gilding desk', 'candles 6 2', 'stool 2 4', 'stool 4 4', 'chest 3 6'] },
        armoury: { n: 'Armoury', r: [4, 15, 8, 5], fl: 'flag', wl: 'castle', z: 'w', res: 'soot', hatch: [3, 2], f: ['weaponrack 0 0 *Spear rack', 'weaponrack 2 0', 'armor 5 0 *Dented armour', 'armor 6 0', 'dummy 2 3 *Straw dummy', 'grindstone 5 3 *Grindstone', 'crate 0 4', 'barrel 7 4'] },
        dungeon: { n: 'Dungeon', r: [4, 21, 8, 5], fl: 'dirt', wl: 'dungeon', z: 'w', res: 'straw', hatch: [5, 3], f: ['cage 0 0 *Iron cage', 'chains 1 0', 'chains 2 0', 'strawbed 4 0 *Straw bed', 'stocks 2 3 *Stocks', 'bucket 7 0', 'barrel 0 4', 'crate 6 4'] },
        chamber: { n: 'Royal Chamber', r: [32, 15, 8, 5], fl: 'carpetroyal', wl: 'banner', z: 'e', res: 'tallow', hatch: [6, 3], f: ['wardrobe 0 0 *Oak wardrobe', 'canopy 3 0 *Canopy bed', 'candles 5 0', 'tapestry 6 0', 'loom 1 4 *Loom', 'chest 7 4 *Dowry chest'] },
        crypt: { n: 'Crypt', r: [32, 21, 8, 5], fl: 'stone', wl: 'dungeon', z: 'e', res: 'tallow', hatch: [4, 2], f: ['candles 0 0', 'tomb 1 0 *Stone tomb', 'ossuary 3 0 *Bone shelf', 'tomb 5 0', 'candles 7 0', 'tomb 2 3 *Cracked tomb', 'tomb 5 3', 'statue 0 4'] },
        treasury: { n: 'Treasury', r: [4, 29, 8, 7], cut: 1, fl: 'flag', wl: 'castle', z: 'w', res: 'gilt', hatch: [4, 5], f: ['gold 2 0 *Coin pile', 'chest 3 0', 'chest 4 0 *Iron chest', 'armor 5 0', 'display 3 3 *Crown jewels', 'gold 1 4', 'gold 5 5'] },
        kitchen2: { n: 'Castle Kitchen', r: [16, 29, 12, 6], fl: 'flag', wl: 'timber', z: 'c', res: 'soot', hatch: [10, 2], f: ['oven 0 0 *Bread oven', 'spit 2 0 *Roasting spit', 'pantry 4 0', 'cauldron 8 0 *Soup cauldron', 'trough 9 0', 'barrel 11 0', 'island 2 3 *Carving table', 'messtable 7 4', 'sacks 0 5', 'sacks 1 5', 'crate 11 5'] },
        ravens: { n: 'Raven Tower', r: [32, 29, 8, 7], cut: 1, fl: 'wood', wl: 'castle', z: 'e', res: 'straw', hatch: [5, 4], f: ['ravencage 2 0 *Raven cage', 'ravencage 3 0', 'scrolls 4 0 *Letter rack', 'meddesk 2 4 *Letter desk', 'haybale 6 2', 'haybale 4 6', 'ravencage 6 5'] }
      },
      doors: [[12, 8], [21, 11], [22, 11], [31, 8], [12, 17], [12, 23], [31, 17], [31, 23], [12, 32], [21, 28], [22, 28], [31, 32], [21, 15], [22, 15], [21, 24], [22, 24], [15, 19], [15, 20], [28, 19], [28, 20]]
    },
    abbey: {
      name: 'Thornwick Abbey', w: 38, h: 35, sky: 'forest', out: 'garden', outR: 9, passage: 'priest hole', hubOpen: 1, hubFl: 'grass', hubWl: 'castle', corrFl: 'flag', corrWl: 'castle', doorFl: 'flag', fly: 1,
      blurb: 'Ten quiet rooms around a cloister garden. The monks swear silence. Somebody broke it.',
      hubName: 'Cloister Garden', hub: [12, 12, 14, 12], start: [18, 22], body: [18, 20], halls: [[10, 10, 18, 2], [10, 24, 18, 2], [10, 12, 2, 12], [26, 12, 2, 12]],
      residue: { tallow: 'candle tallow', malt: 'barley malt', straw: 'loose straw', petal: 'dried petals' }, zones: { w: 'the west range', c: 'the church side of the cloister', e: 'the east range' },
      hubFurn: ['well 6 4', 'pillar 0 0', 'pillar 13 0', 'pillar 0 11', 'pillar 13 11', 'hedge 2 2', 'hedge 3 2', 'hedge 2 3', 'hedge 10 2', 'hedge 11 2', 'hedge 11 3', 'hedge 2 9', 'hedge 2 8', 'hedge 3 9', 'hedge 11 9', 'hedge 10 9', 'hedge 11 8', 'oak 3 5', 'oak 9 5', 'beehive 5 1', 'perch 8 1', 'torchpost 5 9', 'torchpost 8 9'],
      rooms: {
        nave: { n: 'Abbey Church', r: [10, 2, 18, 7], fl: 'marble', wl: 'castle', z: 'c', res: 'tallow', hatch: [2, 5], f: ['statue 1 0', 'organ 3 0 *Pipe organ', 'candles 7 0', 'altar 8 0 *High altar', 'candles 10 0', 'booth 13 0 *Confession booth', 'statue 16 0 *Saint statue', 'pew 4 2', 'pew 11 2', 'pew 4 5', 'pew 11 5'] },
        bell: { n: 'Bell Tower', r: [1, 2, 8, 6], fl: 'wood', wl: 'castle', z: 'w', res: 'straw', hatch: [1, 3], f: ['bell 3 1 *Great bell', 'ropes 6 0 *Bell pull', 'crate 0 0 *Old crate', 'barrel 0 5', 'chest 5 5 *Relic chest', 'sacks 7 5'] },
        books: { n: 'Abbey Library', r: [1, 9, 8, 6], fl: 'woodlight', wl: 'timber', z: 'w', res: 'petal', hatch: [5, 5], f: ['scrolls 0 0 *Scroll rack', 'bookcase 2 0', 'bookcase 4 0 *Chained books', 'bookcase 6 0', 'lectern 2 3 *Reading stand', 'lectern 4 3', 'stool 2 4', 'candles 0 5'] },
        ward: { n: 'Sick Ward', r: [1, 16, 8, 5], fl: 'flag', wl: 'timber', z: 'w', res: 'straw', hatch: [6, 3], f: ['strawbed 0 0 *Sick bed', 'strawbed 3 0', 'potions 5 0 *Medicine shelf', 'potions 6 0', 'cauldron 1 3 *Broth pot', 'strawbed 3 4', 'bucket 0 4'] },
        brewery: { n: 'Brewery', r: [1, 22, 8, 6], fl: 'flag', wl: 'timber', z: 'w', res: 'malt', hatch: [5, 3], f: ['vat 0 0 *Ale vat', 'vat 3 0 *Bubbling vat', 'barrel 6 0', 'barrel 0 5 *Cask of ale', 'barrel 1 5', 'sacks 4 5 *Hop sacks', 'crate 7 5'] },
        study: { n: "Abbess's Study", r: [29, 9, 8, 6], fl: 'carpetroyal', wl: 'timber', z: 'e', res: 'tallow', hatch: [2, 5], f: ['scrolls 0 0 *Letter rack', 'meddesk 2 0 *Writing desk', 'tapestry 4 0', 'candles 6 0', 'chest 7 0 *Strongbox', 'armchair 3 3', 'lectern 6 4 *Prayer stand', 'plant 7 5'] },
        cells: { n: "Monks' Cells", r: [29, 16, 8, 5], fl: 'flag', wl: 'castle', z: 'e', res: 'straw', hatch: [6, 3], f: ['candles 0 0', 'strawbed 1 0 *Straw bed', 'strawbed 4 0', 'chest 7 0 *Monk chest', 'strawbed 1 4', 'strawbed 4 4 *Unmade bed', 'chest 7 4'] },
        herbs: { n: 'Herb House', r: [29, 22, 8, 6], fl: 'tilegreen', wl: 'glass', z: 'e', res: 'petal', hatch: [5, 3], f: ['flowerbed 0 0 *Herb bed', 'flowerbed 3 0', 'herbrack 6 0 *Drying rack', 'herbrack 7 0', 'potting 2 3 *Potting bench', 'flowerbed 0 5', 'flowerbed 3 5', 'beehive 7 5'] },
        refectory: { n: 'Refectory', r: [10, 27, 18, 6], fl: 'wood', wl: 'timber', z: 'c', res: 'malt', hatch: [9, 4], f: ['oven 0 0 *Bread oven', 'barrel 2 0', 'spit 4 0 *Roasting spit', 'messtable 3 3 *Long table', 'stool 4 4', 'stool 3 2', 'messtable 12 3', 'stool 13 4', 'cauldron 13 0', 'pantry 16 0 *Pantry', 'sacks 17 0', 'crate 0 5', 'barrel 17 5'] },
        crypt2: { n: 'Old Crypt', r: [29, 2, 8, 6], fl: 'stone', wl: 'dungeon', z: 'e', res: 'tallow', hatch: [1, 5], f: ['tomb 0 0 *Stone tomb', 'tomb 3 0', 'candles 5 0', 'ossuary 6 0 *Bone shelf', 'tomb 2 4 *Cracked tomb', 'tomb 5 4', 'statue 7 5'] }
      },
      doors: [[18, 9], [19, 9], [9, 5], [28, 5], [9, 12], [9, 18], [9, 24], [28, 12], [28, 18], [28, 24], [18, 26], [19, 26]]
    },
    village: {
      name: 'Kingsfair Village', w: 42, h: 39, sky: 'forest', out: 'grass', outR: 7, passage: 'root cellar', outName: 'Village lane', yard: [1, 2, 40, 35], outFl: 'grass', outWl: 'timber', hubOpen: 1, hubFl: 'cobble', hubWl: 'timber', doorFl: 'wood', leaves: 1,
      blurb: 'Market day is over. Ten cottages, one square, and nobody has gone to bed.',
      hubName: 'Market Square', hub: [14, 14, 13, 9], start: [20, 21], body: [18, 20], halls: [],
      residue: { ash: 'forge ash', flour: 'mill flour', tallow: 'candle tallow', straw: 'loose straw' }, zones: { w: 'the west lane', c: 'the houses by the square', e: 'the east lane' },
      hubFurn: ['well 5 3', 'stall 0 0', 'stall 10 0', 'perch 12 5', 'torchpost 3 4', 'torchpost 9 4', 'crate 4 0', 'barrel 9 0', 'haybale 12 8', 'stocks 9 7', 'barrel 0 8', 'crate 0 7'],
      outFurn: ['torchpost 12 12', 'torchpost 29 12', 'torchpost 12 24', 'torchpost 30 24', 'cartwag 32 33', 'scarecrow 38 32', 'oak 29 34', 'oak 1 11', 'oak 28 2', 'bush 12 3', 'haybale 36 35', 'oak 1 35', 'beehive 39 22', 'bush 14 24', 'bush 26 24', 'bush 11 35', 'bush 20 35'],
      rooms: {
        smithy: { n: 'Smithy', r: [3, 4, 7, 6], fl: 'flag', wl: 'castle', z: 'w', res: 'ash', hatch: [5, 2], f: ['barrel 0 0', 'forge 1 0 *Forge', 'weaponrack 4 0 *Sword rack', 'grindstone 0 3', 'anvil 2 3 *Anvil', 'trough 4 4 *Quench trough', 'crate 0 5'] },
        tavern: { n: 'Goose Tavern', r: [14, 4, 13, 6], fl: 'wood', wl: 'timber', z: 'c', res: 'ash', hatch: [5, 4], f: ['medbar 0 0 *Ale counter', 'barrel 3 0', 'barrel 4 0', 'fireplace 6 0', 'tapestry 9 0', 'chest 12 0 *Lost property', 'stool 1 3', 'roundtable 2 3 *Dice table', 'stool 4 3', 'roundtable 9 3 *Card table', 'stool 11 4'] },
        mill: { n: 'Windmill', r: [31, 4, 8, 7], cut: 1, fl: 'woodlight', wl: 'timber', z: 'e', res: 'flour', hatch: [4, 5], f: ['sacks 2 0 *Flour sacks', 'sacks 3 0', 'barrel 5 0', 'millstone 3 2 *Millstone', 'gear 6 3 *Mill gears', 'crate 2 5', 'sacks 5 5'] },
        apothecary: { n: 'Apothecary', r: [3, 14, 7, 6], fl: 'woodlight', wl: 'timber', z: 'w', res: 'tallow', hatch: [5, 2], f: ['potions 0 0 *Potion shelf', 'potions 1 0', 'alembic 3 0 *Alembic bench', 'herbrack 6 0 *Herb rack', 'cauldron 1 3', 'meddesk 3 4 *Shop counter', 'plant 0 5'] },
        guild: { n: 'Guildhall', r: [32, 15, 7, 6], fl: 'carpetroyal', wl: 'banner', z: 'e', res: 'tallow', hatch: [2, 5], f: ['tapestry 0 0', 'scrolls 3 0 *Guild ledgers', 'candles 5 0', 'chest 6 0 *Guild chest', 'messtable 2 3 *Council table', 'barrel 0 5', 'armor 6 5'] },
        stables: { n: 'Stables', r: [3, 23, 8, 6], fl: 'dirt', wl: 'timber', z: 'w', res: 'straw', hatch: [4, 4], f: ['horse 0 0 *Horse stall', 'horse 3 0', 'trough 5 0 *Feed trough', 'bucket 7 0', 'haybale 0 5 *Hay bales', 'haybale 1 5', 'haybale 7 5'] },
        bakery: { n: 'Bakery', r: [14, 27, 6, 6], fl: 'flag', wl: 'timber', z: 'c', res: 'flour', hatch: [4, 4], f: ['oven 0 0 *Stone oven', 'pantry 5 0', 'island 1 3 *Kneading table', 'sacks 0 5 *Flour sacks', 'barrel 5 5'] },
        chapel2: { n: 'Village Chapel', r: [22, 27, 7, 6], fl: 'stone', wl: 'castle', z: 'c', res: 'tallow', hatch: [5, 4], f: ['candles 0 0', 'statue 1 0 *Saint statue', 'booth 5 0 *Confession booth', 'pew 0 2', 'pew 4 2', 'altar 2 5 *Altar', 'candles 6 5'] },
        tent: { n: 'Tourney Tent', r: [32, 24, 7, 6], fl: 'carpetred', wl: 'canvas', z: 'e', res: 'straw', hatch: [5, 3], f: ['lances 0 0 *Lance rack', 'armor 5 0 *Tourney armour', 'armor 6 0', 'dummy 1 3', 'strawbed 3 5', 'barrel 0 5', 'chest 6 5 *Prize chest'] },
        hut: { n: "Hermit's Hut", r: [4, 31, 6, 4], fl: 'dirt', wl: 'timber', z: 'w', res: 'ash', hatch: [3, 2], f: ['herbrack 0 0', 'cauldron 1 0 *Black cauldron', 'potions 3 0 *Jar shelf', 'ravencage 5 0', 'strawbed 1 3 *Straw bed'] }
      },
      doors: [[10, 7], [6, 10], [20, 10], [30, 7], [10, 17], [31, 18], [11, 26], [17, 26], [25, 26], [35, 23], [10, 33]]
    }
  }
});

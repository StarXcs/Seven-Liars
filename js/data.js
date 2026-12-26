// Seven Liars - cast, items, traits and text for the original theme, plus the difficulty levels.
// The lists are "let" because themes.js swaps them when you play another theme.
let SLOTS = ['9 PM', '10 PM', '11 PM'];
let SLOT_WORDS = ['nine', 'ten', 'eleven'];

// The seven leads. You play one, the other six are the suspects.
let CAST = {
  vex: { name: 'Dr. Imogen Vex', short: 'Vex', job: 'Surgeon', color: '#2fa39a',
    pk: 'autopsy', perk: 'Autopsy', perkText: 'One look at a body tells you everything. Others need three.',
    look: { skin: '#f0cfae', hair: '#dfe4ee', hs: 'bob', top: '#1f7f7a', trim: '#e8f4f0', kind: 'coat', lips: '#a8323e', brow: 'sharp', earring: '#ffe08a' },
    hi: ['Make it quick. I have steady hands and little patience.', 'You look pale. Sit, or ask.', 'I have seen worse nights. Not many.'] },
  hale: { name: 'Captain Rourke Hale', short: 'Hale', job: 'Retired sea captain', color: '#4169c4',
    pk: 'stride', perk: 'Long Stride', perkText: '22 steps a turn instead of 18.',
    look: { skin: '#e0a583', hair: '#f1efe8', hs: 'short', hat: 'captain', hatc: '#22356e', beard: 'full', top: '#22356e', trim: '#f0c24b', kind: 'coat', brow: 'thick' },
    hi: ['Speak up, the wind took half my hearing.', 'I have buried better men at sea.', 'Aye? Out with it.'] },
  odette: { name: 'Lady Odette Marlowe', short: 'Odette', job: 'Widowed socialite', color: '#9a5bd0',
    pk: 'charm', perk: 'Charm', perkText: 'Your first question to each person is free.',
    look: { skin: '#8a5636', hair: '#2a1a1e', hs: 'updo', hat: 'veil', hatc: '#6a35a0', top: '#7a3fb5', trim: '#e9d6ff', kind: 'dress', lips: '#c23a68', pearls: 1, earring: '#fff' },
    hi: ['Darling, you do ask the dullest things.', 'Three husbands, and never a night like this.', 'Come closer. The walls gossip.'] },
  crane: { name: 'Silas Crane', short: 'Crane', job: 'Stage magician', color: '#d23b4a',
    pk: 'trap', perk: 'Trapdoors', perkText: 'You know every hidden passage and use them for free.',
    look: { skin: '#f3dcc6', hair: '#1c1720', hs: 'slick', hat: 'top', hatc: '#211b2b', hatb: '#c22f40', beard: 'goatee', top: '#211b2b', trim: '#c22f40', kind: 'cape', brow: 'sharp', bow: '#fff' },
    hi: ['Watch my hands, detective, not my face.', 'I only make cards disappear.', 'Every trick has a trapdoor.'] },
  bix: { name: 'Beatrix Okafor', short: 'Bix', job: 'Stunt pilot', color: '#e07a2e',
    pk: 'hands', perk: 'Quick Hands', perkText: 'The first search in every room is free.',
    look: { skin: '#6b4028', hair: '#1f1512', hs: 'puff', hat: 'goggles', hatc: '#8a4b22', top: '#8a4b22', trim: '#f2a24a', kind: 'jacket', lips: '#a14a3c', scarf: '#f2a24a' },
    hi: ['If this were a plane I would have bailed out by now.', 'Go on, I am an open cockpit.', 'You have the look of a crash landing.'] },
  anton: { name: 'Anton Bellweather', short: 'Anton', job: 'Botanist', color: '#5f9a45',
    pk: 'eye', perk: 'Trained Eye', perkText: 'Spots that still hide something glint at you.',
    look: { skin: '#f2c9a5', hair: '#b86a34', hs: 'balding', glasses: 'round', beard: 'walrus', top: '#5d7a3c', trim: '#d8c38a', kind: 'tweed', bow: '#a53c2e' },
    hi: ['Ah! Mind the ferns. Oh, there are none. Pity.', 'I was cataloguing in my head. Do go on.', 'Nightshade blooms at this hour, you know.'] },
  juno: { name: 'Juno Sparrow', short: 'Juno', job: 'Jazz singer', color: '#e8bc3a',
    pk: 'pitch', perk: 'Perfect Pitch', perkText: 'You always hear which room everyone is in. Check the map.',
    look: { skin: '#f0c79c', hair: '#17131f', hs: 'flapper', hat: 'band', hatc: '#e8bc3a', top: '#d9a52c', trim: '#fff1b8', kind: 'dress', lips: '#c4283c', mole: 1, earring: '#fff1b8' },
    hi: ['Sugar, I sing for my supper, not for the law.', 'Everyone has a tune. Yours is nervous.', 'Buy a girl a drink first.'] }
};

// Fourteen side characters. Each case draws seven: one victim and six witnesses.
let EXTRAS = {
  pemberton: { name: 'Pemberton', short: 'Pemberton', job: 'Butler', color: '#8b8fa3',
    look: { skin: '#efd3bb', hair: '#a9abb5', hs: 'slick', top: '#23232e', trim: '#ffffff', kind: 'suit', bow: '#23232e', brow: 'thick' }, hi: ['One does not gossip. One merely notices.', 'Will there be anything else?'] },
  mags: { name: 'Mags Tully', short: 'Mags', job: 'Cook', color: '#e8e2d4',
    look: { skin: '#f4c4a4', hair: '#c4522c', hs: 'bun', hat: 'chef', hatc: '#ffffff', top: '#f4f1e8', trim: '#c4522c', kind: 'apron' }, hi: ['My soup is burning, so be quick.', 'I hear everything through the dumbwaiter.'] },
  finch: { name: 'Old Finch', short: 'Finch', job: 'Groundskeeper', color: '#b08a4a',
    look: { skin: '#d49a6e', hair: '#7a5a3a', hs: 'short', hat: 'straw', hatc: '#d8b45c', beard: 'full', top: '#4f6a8f', trim: '#8a6a3a', kind: 'overalls' }, hi: ['Eh? Roses do not lie. People do.', 'My knees said a storm was coming.'] },
  coral: { name: 'Nurse Coral Webb', short: 'Coral', job: 'Nurse', color: '#7fc4e0',
    look: { skin: '#f7d7bd', hair: '#e9c25a', hs: 'bun', hat: 'nurse', hatc: '#ffffff', top: '#8cc6de', trim: '#ffffff', kind: 'apron', lips: '#d0555a' }, hi: ['Breathe slowly. Good. Now, what is it?', 'I count pills and I count people.'] },
  tobias: { name: 'Tobias Reed', short: 'Tobias', job: 'Bellhop', color: '#c0392b',
    look: { skin: '#a9704a', hair: '#231712', hs: 'short', hat: 'pillbox', hatc: '#b3302a', top: '#b3302a', trim: '#f0c24b', kind: 'uniform' }, hi: ['I carry bags, I do not look in them. Much.', 'Is this going to affect my tips?'] },
  agnes: { name: 'Sister Agnes', short: 'Agnes', job: 'Nun', color: '#5a5f78',
    look: { skin: '#f0d0b4', hair: '#2a2a38', hs: 'none', hat: 'habit', hatc: '#262636', top: '#262636', trim: '#ffffff', kind: 'robe', pendant: '#f0c24b' }, hi: ['Confession is good for the soul, child.', 'I pray with my eyes open.'] },
  percival: { name: 'Lord Percival Ashdown', short: 'Percival', job: 'Old money', color: '#8e2f44',
    look: { skin: '#f3c9b0', hair: '#e4e0da', hs: 'balding', glasses: 'monocle', beard: 'handlebar', top: '#7d2338', trim: '#e0b04a', kind: 'suit' }, hi: ['Do you know who I am? I ask because I forget.', 'In my day we were murdered politely.'] },
  ivy: { name: 'Ivy Lockhart', short: 'Ivy', job: 'Reporter', color: '#c9a878',
    look: { skin: '#f2cdb0', hair: '#8a3b22', hs: 'wavy', hat: 'press', hatc: '#8d7350', top: '#b8935f', trim: '#6d5638', kind: 'coat', lips: '#b8424c' }, hi: ['Off the record? Nothing is off the record.', 'This is a front page if I ever saw one.'] },
  hugo: { name: 'Hugo Brandt', short: 'Hugo', job: 'Art dealer', color: '#5a6a72',
    look: { skin: '#eec2a0', hair: '#2a2a2a', hs: 'none', glasses: 'square', top: '#2b3036', trim: '#4a525a', kind: 'turtle' }, hi: ['The lighting in here is criminal.', 'I value things. People are harder.'] },
  zeph: { name: 'Madame Zephyrine', short: 'Zephyrine', job: 'Stage medium', color: '#4c58b8',
    look: { skin: '#c98d66', hair: '#3a2440', hs: 'long', hat: 'stars', hatc: '#343f96', top: '#3a46a0', trim: '#f0d060', kind: 'robe', lips: '#9a3a6a', earring: '#f0d060' }, hi: ['I foresaw this question. And the next one.', 'The spirits are chatty tonight.'] },
  dmitri: { name: 'Dmitri Volkov', short: 'Dmitri', job: 'Chess champion', color: '#7a7f8a',
    look: { skin: '#f0d2b8', hair: '#17171d', hs: 'side', top: '#5a5f6b', trim: '#c5c9d2', kind: 'suit', brow: 'thick', tie: '#2a3550' }, hi: ['You are three moves behind.', 'A quiet move is still a move.'] },
  constance: { name: 'Constance Pike', short: 'Constance', job: 'Archivist', color: '#c79a35',
    look: { skin: '#b57a50', hair: '#4a3324', hs: 'bun', glasses: 'cat', top: '#c1922e', trim: '#f4e4b4', kind: 'cardigan' }, hi: ['Shh. Fine, but whisper.', 'I keep records of everything. Everything.'] },
  felix: { name: 'Felix Moreau', short: 'Felix', job: 'Bartender', color: '#4a9a7a',
    look: { skin: '#dba67c', hair: '#3a231a', hs: 'curly', beard: 'thin', top: '#f1ede2', trim: '#2c5a48', kind: 'vest', bow: '#2c5a48' }, hi: ['What will it be? Truth, neat?', 'People tell their glass before they tell a friend.'] },
  eleanor: { name: 'Eleanor Wynn', short: 'Eleanor', job: 'Heiress', color: '#e888b0',
    look: { skin: '#fadcc6', hair: '#f2d272', hs: 'curls', hat: 'tiara', hatc: '#fff2b0', top: '#e07aa4', trim: '#ffe3ee', kind: 'dress', lips: '#d8436a' }, hi: ['Is it over? Can we have the lights on?', 'Daddy will be furious about the carpet.'] }
};
const PEOPLE = { ...CAST, ...EXTRAS };

// Nine weapons in three wound groups.
let WEAPONS = {
  poker: { name: 'Fire Poker', group: 'struck' },
  bust: { name: 'Marble Bust', group: 'struck' },
  mallet: { name: 'Croquet Mallet', group: 'struck' },
  opener: { name: 'Letter Opener', group: 'stabbed' },
  shears: { name: 'Garden Shears', group: 'stabbed' },
  sabre: { name: 'Antique Sabre', group: 'stabbed' },
  wire: { name: 'Piano Wire', group: 'silent' },
  cord: { name: 'Curtain Cord', group: 'silent' },
  vial: { name: 'Nightshade Vial', group: 'silent' }
};
let GROUPS = {
  struck: { label: 'Struck', text: 'One heavy blow. The weapon was blunt.' },
  stabbed: { label: 'Stabbed', text: 'A single clean wound. The weapon had an edge.' },
  silent: { label: 'Silent', text: 'No wound at all, but blue lips. Strangled or poisoned.' }
};

// Traits are dealt out fresh every case, so nobody can be memorised.
let TRAITS = {
  hand: { label: 'Hand', vals: ['left', 'right'], show: v => v + '-handed',
    trace: v => 'Scratches slant one way. The killer is ' + v + '-handed.' },
  shoe: { label: 'Shoe', vals: ['small', 'medium', 'large'], show: v => v + ' shoes',
    trace: v => 'A smudged print from a ' + v + ' shoe.' },
  scent: { label: 'Scent', vals: ['tobacco', 'lavender', 'brandy'], show: v => 'smells of ' + v,
    trace: v => 'A dropped glove that smells of ' + v + '.' },
  cloth: { label: 'Cloth', vals: ['silk', 'wool', 'velvet'], show: v => 'wears ' + v,
    trace: v => 'A torn scrap of ' + v + ', snagged on a nail.' }
};

let MOTIVES = {
  blackmail: { label: 'Blackmail', doc: (x, v) => `A blackmail letter. ${v} was bleeding ${x} dry.`, talk: (x, v) => `${v} had something on ${x}. Money changed hands every month.` },
  debt: { label: 'Debt', doc: (x, v) => `An IOU. ${x} owed ${v} more than a house.`, talk: (x, v) => `${x} owed ${v} a fortune, and the note was due.` },
  will: { label: 'Inheritance', doc: (x, v) => `A will. ${x} inherits everything if ${v} dies.`, talk: (x, v) => `${v} had just written ${x} into the will.` },
  love: { label: 'Jealousy', doc: (x, v) => `A love letter. ${v} stole the heart ${x} wanted.`, talk: (x, v) => `${x} and ${v} loved the same person. It got ugly.` },
  revenge: { label: 'Revenge', doc: (x, v) => `A clipping. ${v} ruined the family of ${x} years ago.`, talk: (x, v) => `${x} never forgave ${v} for what happened years ago.` },
  past: { label: 'False name', doc: (x, v) => `A photograph. ${v} knew ${x} under another name.`, talk: (x, v) => `${v} said ${x} was living under a false name.` }
};

// Why an innocent person lies about where they were.
let SECRETS = [
  { item: 'Bag of silver spoons', did: 'pocketing the good silver' },
  { item: 'Bundle of love notes', did: 'meeting a secret sweetheart' },
  { item: 'Marked deck of cards', did: 'running a crooked card game' },
  { item: 'Box of smuggled cigars', did: 'hiding smuggled cigars' },
  { item: 'Hand-drawn treasure map', did: 'digging for a rumoured treasure' },
  { item: 'Half-written ransom joke', did: 'planning a prank that now looks terrible' }
];

let TOOLS = {
  lantern: { name: 'Lantern', text: 'You can see in a blackout.' },
  coffee: { name: 'Strong coffee', text: '+1 action for the next 4 turns.' },
  glass: { name: 'Magnifying glass', text: 'Each search now tells you how many finds are left in the room.' },
  key: { name: 'Brass key', text: 'It opens any locked door.' }
};

// House rules that change from case to case. Always announced at the start.
let TWISTS = {
  storm: { name: 'Failing Lights', text: 'The power will cut out again and again. The killer likes the dark.' },
  frame: { name: 'The Frame-Up', text: 'One clue was planted to blame someone innocent. Planted clues look too neat.' },
  bought: { name: 'Bought Silence', text: 'One witness was paid to back up the killer. Somewhere there is proof.' },
  serial: { name: 'Not Finished', text: 'The killer strikes sooner and more often. Lone witnesses are in danger.' },
  sealed: { name: 'The Sealed Room', text: 'One room is locked. The key is hidden somewhere else.' },
  clean: { name: 'Clean Hands', text: 'The killer destroys evidence whenever nobody is watching.' },
  web: { name: 'Web of Lies', text: 'Two innocent suspects are lying about where they were, not just one.' },
  short: { name: 'Short Night', text: 'The police arrive early. Five fewer turns.' },
  restless: { name: 'Restless House', text: 'Nobody stays put. People change rooms almost every turn.' }
};

const LEVELS = {
  easy: { name: 'Amateur', turns: 36, turns2: 42, acc: 3, twists: 0, kills: 1, grace: 9, auto: true, mult: 1, text: '42 turns, 3 accusations, no twist. Your case file marks proof for you.',
    v3: { need: 3, chases: 2, text: '42 turns, 3 accusations, no twist. Your case file marks proof for you, and three good pieces of proof win the finale.' } },
  normal: { name: 'Inspector', turns: 30, turns2: 34, acc: 2, twists: 1, kills: 2, grace: 5, auto: true, mult: 1.5, text: '34 turns, 2 accusations, 1 random twist.',
    v3: { turns2: 28, need: 4, chases: 1, text: '28 turns, 2 accusations, 1 random twist. You need four good pieces of proof in the finale.' },
    v4: { turns2: 27, text: '27 turns, 2 accusations, 1 random twist. You need four good pieces of proof in the finale.' } },
  hard: { name: 'Legend', turns: 26, turns2: 30, acc: 1, twists: 2, kills: 3, grace: 4, auto: false, mult: 2.5, text: '30 turns, 1 accusation, 2 twists. You mark the case file yourself.',
    v3: { turns2: 25, need: 4, chases: 1, text: '25 turns, 1 accusation, 2 twists. You mark the case file yourself.' },
    v4: { turns2: 24, text: '24 turns, 1 accusation, 2 twists. You mark the case file yourself.' } }
};
// The newer rules (v 3 and up) adjust the levels. Older cases keep the numbers they were made with.
const levelOf = (d, v) => v >= 3 ? { ...LEVELS[d], ...LEVELS[d].v3, ...(v >= 4 ? LEVELS[d].v4 : {}) } : LEVELS[d];

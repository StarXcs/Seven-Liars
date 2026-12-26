// Cyberpunk theme: cast, side characters, weapons, wording and three maps.
Object.assign(FSIZE, { dronepad: [2, 2], workbench: [2, 1], dronerack: [2, 1], battery: [2, 1], execdesk: [3, 1], aquarium: [2, 1], monitors: [2, 1], holotable: [2, 2], couch: [2, 1], cybdesk: [2, 1], hydro: [2, 1], surgery: [1, 2], implants: [2, 1], neonbar: [3, 1], djbooth: [2, 1],
  dancefloor: [4, 3], ramen: [3, 1], generator: [2, 2], capsules: [2, 1], moto: [2, 1], hovercar: [3, 2], seats: [3, 1], holoscreen: [4, 1], holofount: [2, 2], stallc: [3, 2], navconsole: [3, 1], reactorcore: [3, 3], shuttle: [5, 3], elevator: [2, 1], holoring: [6, 4] });
Object.assign(FLAT, { dancefloor: 1, holoring: 1 }); CALLERS.terminal = 1;

addTheme('cyber', {
  name: 'Cyberpunk', blurb: 'Neon, chrome and rain. Everyone has something to delete.',
  SLOTS: ['21:00', '22:00', '23:00'], SLOT_WORDS: ['21:00', '22:00', '23:00'],
  CAST: {
    nova: { name: 'Dr. Nova Reyes', short: 'Nova', job: 'Street surgeon', color: '#34c0b0', pk: 'autopsy', perk: 'Body Scan', perkText: 'One look at a body tells you everything. Others need three.',
      look: { skin: '#c98a62', hair: '#2fd0c0', hs: 'undercut', top: '#dfe9ee', trim: '#34c0b0', kind: 'coat', lips: '#a8405a', eye: '#4dffe0' }, hi: ['Cash or credits. Then we talk.', 'I put people back together. Mostly.', 'You have a pulse. Lucky you.'] },
    kade: { name: 'Kade Mercer', short: 'Kade', job: 'Courier', color: '#4a7cf0', pk: 'stride', perk: 'Hover Boots', perkText: '22 steps a turn instead of 18.',
      look: { skin: '#8a5638', hair: '#f0f4ff', hs: 'short', hat: 'cap', hatc: '#2f57d0', top: '#2a3a6e', trim: '#58d0ff', kind: 'neon', brow: 'sharp' }, hi: ['Clock is ticking. It always is.', 'I deliver. I do not open the box.', 'Fastest legs in the sector. Ask them.'] },
    vesper: { name: 'Vesper Lane', short: 'Vesper', job: 'Fixer', color: '#e0409a', pk: 'charm', perk: 'Smooth Talk', perkText: 'Your first question to each person is free.',
      look: { skin: '#f2d0c0', hair: '#ff5ab0', hs: 'bob', top: '#2a1430', trim: '#ff5ab0', kind: 'dress', lips: '#ff3a8a', earring: '#58f0ff', glasses: 'mirror', glassc: '#ff8ad0' }, hi: ['Everyone owes me. Even you, soon.', 'Darling, I sell answers.', 'I never raise my voice. Only my price.'] },
    cipher: { name: 'Milo Cipher', short: 'Cipher', job: 'Hacker', color: '#58d048', pk: 'trap', perk: 'Backdoors', perkText: 'You know every hidden shaft and use them for free.',
      look: { skin: '#f0d8c0', hair: '#1a2420', hs: 'side', hat: 'hoodie', hatc: '#1c2a24', top: '#1c2a24', trim: '#6cff5a', kind: 'neon', glasses: 'visor', glassc: '#6cff5a' }, hi: ['Your password is your birthday. Fix that.', 'Every lock is a suggestion.', 'I was never here. Neither were you.'] },
    zuri: { name: 'Zuri Volt', short: 'Zuri', job: 'Scrap mechanic', color: '#f08a2a', pk: 'hands', perk: 'Magnet Gloves', perkText: 'The first search in every room is free.',
      look: { skin: '#5a3624', hair: '#ff9a2a', hs: 'mohawk', hat: 'goggles', hatc: '#5a4a3a', top: '#c86a1a', trim: '#ffd23a', kind: 'jacket', scarf: '#3a3a44', mark: '#ffd23a' }, hi: ['If it is broken I can fix it. If not, wait.', 'Hands off the drone. She bites.', 'You sound like you need oil.'] },
    sable: { name: 'Sable Nine', short: 'Sable', job: 'Android detective', color: '#a8b8d0', pk: 'eye', perk: 'Scanner Eyes', perkText: 'Spots that still hide something glint at you.',
      look: { skin: '#c9d3e0', hair: '#26283a', hs: 'flapper', top: '#3a4058', trim: '#8fe8ff', kind: 'plated', eye: '#8fe8ff', mark: '#6fb8d8', lips: '#7a8aa8' }, hi: ['I am required to say this is not personal.', 'Your heart rate is noted.', 'I do not sleep. I observe.'] },
    echo: { name: 'Echo Marlow', short: 'Echo', job: 'Sound artist', color: '#a868f0', pk: 'pitch', perk: 'Audio Tap', perkText: 'You always hear which room everyone is in. Check the map.',
      look: { skin: '#e6b48c', hair: '#8a4af0', hs: 'dreads', hat: 'phones', hatc: '#2a2a3a', top: '#4a2a86', trim: '#ffe04a', kind: 'neon', lips: '#8a3a6a' }, hi: ['Shh. The air vent is in B flat.', 'I sampled your footsteps. Nice loop.', 'You are louder than you think.'] }
  },
  EXTRAS: {
    voss: { name: 'Director Harlan Voss', short: 'Voss', job: 'Executive', color: '#8a90a0', look: { skin: '#f0cdb8', hair: '#cfd4de', hs: 'slick', top: '#1c2030', trim: '#c9a84a', kind: 'suit', tie: '#c9a84a', eye: '#ffcf4a' }, hi: ['You have ninety seconds.', 'I own the building. And the air in it.'] },
    pixel: { name: 'Pixel Adeyemi', short: 'Pixel', job: 'Graffiti artist', color: '#ff6a5a', look: { skin: '#6a4028', hair: '#ff6a5a', hs: 'puff', top: '#f0e04a', trim: '#ff6a5a', kind: 'neon', lips: '#c8405a', mark: '#58f0ff' }, hi: ['Every wall talks. I just add colour.', 'If you see wet paint, it was not me.'] },
    tank: { name: 'Tank Kowalski', short: 'Tank', job: 'Bouncer', color: '#c04a3a', look: { skin: '#e2ac8a', hair: '#2a2020', hs: 'none', beard: 'full', top: '#2a2a32', trim: '#c04a3a', kind: 'vestarmor', brow: 'thick', scar: 1, haircol: 1 }, hi: ['You are on the list. For now.', 'I count who goes in. And who comes out.'] },
    meilin: { name: 'Mei-Lin Zhou', short: 'Mei-Lin', job: 'Noodle chef', color: '#f0a0a0', look: { skin: '#f6d6b4', hair: '#1f1a24', hs: 'bun', hat: 'bandana', hatc: '#d8404a', top: '#e8574a', trim: '#fff4dc', kind: 'apron', lips: '#d0504a' }, hi: ['Eat first. Questions after.', 'I see every face on this block.'] },
    kay: { name: 'Unit K-12', short: 'K-12', job: 'Service robot', color: '#e0e6f0', look: { skin: '#e4eaf2', hair: '#8a96ac', hs: 'none', hat: 'antenna', hatc: '#8a96ac', glasses: 'visor', glassc: '#4ad0ff', top: '#cfd8e6', trim: '#4ad0ff', kind: 'plated', robot: 1 }, hi: ['Greetings, guest. Would you like a towel?', 'My memory is 94 percent intact.'] },
    ozzy: { name: 'Ozzy Flint', short: 'Ozzy', job: 'Arcade champion', color: '#4ad07a', look: { skin: '#f4d0b0', hair: '#4ad07a', hs: 'curly', hat: 'cap', hatc: '#c02a5a', top: '#5a2a8a', trim: '#4ad07a', kind: 'neon' }, hi: ['Hang on. Boss level. Okay, go.', 'I have the high score on everything here.'] },
    nadia: { name: 'Nadia Cross', short: 'Nadia', job: 'Lawyer', color: '#5a80a8', look: { skin: '#b07850', hair: '#17131f', hs: 'long', top: '#223a5a', trim: '#e8eef4', kind: 'suit', glasses: 'square', lips: '#a83a4a', tie: '#5ab0e0' }, hi: ['My client is me, and I decline to answer. Fine, go on.', 'Everything is admissible if you say it nicely.'] },
    lux: { name: 'Lux Moretti', short: 'Lux', job: 'Fashion designer', color: '#f0d84a', look: { skin: '#f2cdb0', hair: '#fff07a', hs: 'mohawk', top: '#1a1a24', trim: '#f0d84a', kind: 'cape', lips: '#e0409a', glasses: 'mirror', glassc: '#f0d84a' }, hi: ['That coat. On purpose?', 'I dress half the suspects. I know their sizes.'] },
    hex: { name: 'Hex Donovan', short: 'Hex', job: 'Tattooist', color: '#8a5ad0', look: { skin: '#eac8b0', hair: '#3a1a5a', hs: 'undercut', beard: 'goatee', top: '#26202e', trim: '#8a5ad0', kind: 'vestarmor', mark: '#8a5ad0' }, hi: ['Skin tells stories. Yours is short.', 'Hold still. Sorry, habit.'] },
    ines: { name: 'Ines Duarte', short: 'Ines', job: 'Security chief', color: '#3a90c0', look: { skin: '#a8704a', hair: '#1f1a20', hs: 'bun', hat: 'phones', hatc: '#30465a', top: '#22384e', trim: '#4ad0ff', kind: 'vestarmor', lips: '#8a3a3a', brow: 'sharp' }, hi: ['State your business. Oh. This business.', 'My cameras blinked tonight. Cameras do not blink.'] },
    bolt: { name: 'Grandpa Bolt', short: 'Bolt', job: 'Retired prizefighter', color: '#c0a070', look: { skin: '#d8a884', hair: '#e8e6e0', hs: 'balding', beard: 'handlebar', top: '#8a3a2a', trim: '#e0c890', kind: 'jacket', eye: '#ff5a4a' }, hi: ['Lost the eye in round nine. Won in ten.', 'Speak into the good ear, kid.'] },
    tamsin: { name: 'Tamsin Blythe', short: 'Tamsin', job: 'Streamer', color: '#ff8ac0', look: { skin: '#fbdcc8', hair: '#7ad8ff', hs: 'curls', hat: 'phones', hatc: '#ff8ac0', top: '#ffb0d8', trim: '#ffffff', kind: 'neon', lips: '#e85a9a' }, hi: ['Say hi to chat! Forty thousand of them.', 'I clipped something weird earlier.'] },
    orion: { name: 'Orion Banks', short: 'Orion', job: 'Shuttle pilot', color: '#e07a3a', look: { skin: '#7a4c32', hair: '#241a18', hs: 'short', hat: 'goggles', hatc: '#3a4a5a', beard: 'thin', top: '#e8743a', trim: '#f4f4f4', kind: 'uniform' }, hi: ['I fly, I land, I mind my own business.', 'Traffic was murder. Bad phrase.'] },
    juniper: { name: 'Juniper Sato', short: 'Juniper', job: 'Gene gardener', color: '#7ac05a', look: { skin: '#efc8a0', hair: '#5a9a3a', hs: 'wavy', top: '#e6f0e0', trim: '#7ac05a', kind: 'cardigan', glasses: 'cat', lips: '#b8504a' }, hi: ['The ferns are upset. They heard something.', 'I grow oxygen. You are welcome.'] }
  },
  WEAPONS: {
    bat: { name: 'Chrome Bat', group: 'struck' }, wrench: { name: 'Hydro Wrench', group: 'struck' }, award: { name: 'Glass Award', group: 'struck' },
    cutter: { name: 'Plasma Cutter', group: 'stabbed' }, blade: { name: 'Neon Blade', group: 'stabbed' }, chipknife: { name: 'Ceramic Knife', group: 'stabbed' },
    fibre: { name: 'Fibre Cable', group: 'silent' }, glove: { name: 'Shock Glove', group: 'silent' }, patch: { name: 'Toxin Patch', group: 'silent' }
  },
  GROUPS: { struck: { label: 'Struck', text: 'One heavy blow. The weapon was blunt.' }, stabbed: { label: 'Cut', text: 'A single clean wound. The weapon had an edge.' }, silent: { label: 'Silent', text: 'No wound at all, but blue lips. Choked, shocked or poisoned.' } },
  TRAITS: {
    hand: TRAITS.hand,
    shoe: { label: 'Boot', vals: ['small', 'medium', 'large'], show: v => v + ' boots', trace: v => 'A wet print from a ' + v + ' boot.' },
    scent: { label: 'Scent', vals: ['ozone', 'synth-rose', 'machine oil'], show: v => 'smells of ' + v, trace: v => 'A dropped glove that smells of ' + v + '.' },
    cloth: { label: 'Cloth', vals: ['neoprene', 'mesh', 'faux leather'], show: v => 'wears ' + v, trace: v => 'A torn scrap of ' + v + ', snagged on a vent.' }
  },
  MOTIVES: {
    blackmail: { label: 'Blackmail', doc: (x, v) => `A chat log. ${v} was bleeding ${x} dry.`, talk: (x, v) => `${v} had files on ${x}. Credits moved every month.` },
    debt: { label: 'Debt', doc: (x, v) => `A loan contract. ${x} owed ${v} more than a skyline flat.`, talk: (x, v) => `${x} owed ${v} a fortune, and the timer had run out.` },
    will: { label: 'Inheritance', doc: (x, v) => `A smart contract. ${x} gets every share if ${v} dies.`, talk: (x, v) => `${v} had just signed everything over to ${x}.` },
    love: { label: 'Jealousy', doc: (x, v) => `Deleted messages. ${v} stole the heart ${x} wanted.`, talk: (x, v) => `${x} and ${v} loved the same person. It got ugly.` },
    revenge: { label: 'Revenge', doc: (x, v) => `An old news clip. ${v} ruined the family of ${x} years ago.`, talk: (x, v) => `${x} never forgave ${v} for the factory shutdown.` },
    past: { label: 'False ID', doc: (x, v) => `A face scan. ${v} knew ${x} under another identity.`, talk: (x, v) => `${v} said ${x} was running on a fake ID.` }
  },
  SECRETS: [{ item: 'Case of stolen chips', did: 'stealing company chips' }, { item: 'Encrypted love notes', did: 'meeting a secret sweetheart' }, { item: 'Rigged card deck', did: 'running a crooked card game' }, { item: 'Crate of black-market plums', did: 'smuggling real fruit' }, { item: 'Map of the old subway', did: 'hunting for a lost subway car' }, { item: 'Box of prank drones', did: 'planning a prank that now looks terrible' }],
  TOOLS: { lantern: { name: 'Night lens', text: 'You can see in a grid failure.' }, coffee: { name: 'Triple espresso', text: '+1 action for the next 4 turns.' }, glass: { name: 'Hand scanner', text: 'Each search now tells you how many finds are left in the room.' }, key: { name: 'Master keycard', text: 'It opens any locked door.' } },
  TWISTS: { ...TWISTS, storm: { name: 'Failing Grid', text: 'The power grid will drop again and again. The killer likes the dark.' }, short: { name: 'Short Night', text: 'City security arrives early. Five fewer turns.' }, sealed: { name: 'The Sealed Room', text: 'One room is locked. The keycard is hidden somewhere else.' }, restless: { name: 'Restless Night', text: 'Nobody stays put. People change rooms almost every turn.' } },
  tx: {
    sharp: ' sharp', clock: (h, m) => String(h).padStart(2, '0') + ':' + m, scene: 'Scuffed floor, a cracked data shard, a hurried clean-up.', watch: 'A frozen pulse implant.',
    law: 'city security arrives', lawEnd: 'City security arrives, the doors unlock, and the killer vanishes into the crowd.', lost: 'Nobody believes you any more. The killer walks out into the neon.',
    call: 'Message', callIcon: 'holo', callDo: 'Take the secure call', callMap: 'call!', callIn: 'A secure call is coming in', callEnd: ['The call drops', 'Whoever it was gave up.'],
    callClear: (p, t) => `The network has ${p} logged in on the far side of town at ${t}. It was not ${p}.`, callWeapon: w => `The forensic AI has compared the wound. The ${w} does not match.`, callNone: 'Dispatch has nothing new, but the pep talk helps. +1 action.', clearedBy: 'Cleared by the network logs.', labBy: 'Ruled out by the forensic AI.',
    dark: ['The grid goes down', 'You can barely see your own hands. Three turns of this.', 'Your night lens cuts through the dark.'], darkName: 'Grid down', light: ['The grid is back', 'Every sign on the block flickers on.'],
    gong: ['The 02:00 ID scan', 'The 04:00 ID scan'], jam: 'A door locks down', note: 'An anonymous message'
  },
  MAPS: {
    tower: {
      name: 'Helix Tower', w: 40, h: 32, sky: 'city', out: 'city', outR: 9, passage: 'service shaft', hubFl: 'gridcyan', hubWl: 'chrome', corrFl: 'carbon', corrWl: 'chrome', doorFl: 'carbon', neon: 1,
      blurb: 'Floor 88 of a corporate tower. Glass, servers and a lounge that never closes.',
      hubName: 'Sky Lobby', hub: [13, 13, 14, 7], start: [19, 18], body: [19, 16], halls: [[1, 10, 38, 2], [1, 21, 38, 2], [10, 12, 2, 9], [28, 12, 2, 9]],
      residue: { solder: 'solder beads', frost: 'coolant frost', glitter: 'neon glitter', lint: 'carpet fibre' }, zones: { w: 'the west wing', c: 'the middle of the floor', e: 'the east wing' },
      hubFurn: ['holoring 4 1', 'terminal 0 0', 'elevator 2 0', 'elevator 10 0', 'kiosk 13 0', 'couch 1 5', 'couch 11 5', 'holotree 0 6', 'holotree 13 6'],
      rooms: {
        drone: { n: 'Drone Bay', r: [1, 2, 9, 7], fl: 'panel', wl: 'hull', z: 'w', res: 'solder', hatch: [7, 4], f: ['dronepad 0 1 *Drone pad', 'dronerack 3 0 *Drone rack', 'dronepad 5 0', 'battery 7 0 *Battery wall', 'workbench 0 5 *Repair bench', 'cybercrate 8 5', 'cybercrate 8 6'] },
        exec: { n: 'Executive Suite', r: [11, 2, 12, 7], fl: 'carpetdark', wl: 'chrome', z: 'c', res: 'lint', hatch: [4, 4], f: ['aquarium 1 0 *Fish tank', 'execdesk 4 1 *Executive desk', 'monitors 8 0', 'safe 11 0 *Wall safe', 'couch 1 4', 'holotable 9 3 *Holo table', 'bonsai 0 6', 'bonsai 11 6'] },
        vault: { n: 'Server Vault', r: [24, 2, 7, 7], fl: 'gridcyan', wl: 'data', z: 'c', res: 'frost', hatch: [5, 5], f: ['server 0 0 *Server rack', 'server 1 0', 'server 2 0', 'server 4 0', 'server 5 0 *Cold server', 'server 6 0', 'server 1 3', 'server 2 3 *Blinking server', 'server 4 3', 'server 5 3', 'cybdesk 0 5'] },
        holog: { n: 'Hologarden', r: [32, 2, 7, 7], fl: 'grass', wl: 'glass', z: 'e', res: 'glitter', hatch: [4, 5], f: ['holotree 0 0', 'holotree 2 0 *Glass tree', 'holotree 5 0', 'holofount 2 2 *Light fountain', 'bonsai 6 3 *Bonsai', 'hydro 0 4 *Moss wall', 'bench 5 6', 'holotree 0 6'] },
        clinic: { n: 'Cyber Clinic', r: [1, 13, 8, 7], fl: 'tilewhite', wl: 'chrome', z: 'w', res: 'frost', hatch: [6, 4], f: ['implants 0 0 *Implant case', 'robotarm 2 2', 'surgery 3 1 *Surgery chair', 'medcab 5 0 *Medicine locker', 'scanner 6 0', 'cot 0 3', 'cybdesk 4 5 *Doctor desk', 'toxic 7 6'] },
        security: { n: 'Security Hub', r: [31, 13, 8, 7], fl: 'carbon', wl: 'hull', z: 'e', res: 'lint', hatch: [5, 2], f: ['monitors 1 0 *Camera wall', 'monitors 3 0', 'gunlocker 6 0 *Gear locker', 'gunlocker 7 0', 'cybdesk 2 3 *Guard desk', 'cage 7 6', 'bench 3 6'] },
        datalab: { n: 'Data Lab', r: [1, 24, 9, 7], fl: 'gridcyan', wl: 'data', z: 'w', res: 'solder', hatch: [6, 5], f: ['server 0 0', 'server 1 0 *Data core', 'labbench 6 0 *Lab bench', 'tank 8 0', 'holotable 3 3 *Holo model', 'cybdesk 0 4', 'robotarm 8 4 *Robot arm', 'cybercrate 0 6'] },
        lounge: { n: 'Neon Lounge', r: [11, 24, 12, 7], fl: 'gridpink', wl: 'neonwall', z: 'c', res: 'glitter', hatch: [9, 3], f: ['dancefloor 4 2', 'neonbar 0 0 *Neon bar', 'vending 3 0', 'djbooth 8 0 *DJ booth', 'arcade 11 0 *Arcade cabinet', 'stool 1 2', 'couch 1 5 *Velvet couch', 'couch 9 5', 'holotree 0 6'] },
        noodle: { n: 'Noodle Bar', r: [24, 24, 7, 7], fl: 'checker', wl: 'neonwall', z: 'c', res: 'glitter', hatch: [5, 3], f: ['stove 0 0 *Steam cooker', 'icebox 5 0 *Cold box', 'vending 6 0', 'ramen 0 2 *Noodle counter', 'stool 0 3', 'stool 1 3', 'stool 2 3', 'messtable 2 5', 'cybercrate 6 6'] },
        robot: { n: 'Robot Workshop', r: [32, 24, 7, 7], fl: 'panel', wl: 'hull', z: 'e', res: 'solder', hatch: [3, 5], f: ['androidpod 0 0 *Android pod', 'androidpod 1 0', 'robotarm 5 0', 'generator 0 3', 'workbench 4 3 *Workbench', 'toolbox 6 5 *Toolbox', 'cybercrate 0 6'] }
      },
      doors: [[5, 9], [17, 9], [27, 9], [35, 9], [19, 12], [20, 12], [19, 20], [20, 20], [12, 16], [27, 16], [9, 16], [30, 16], [5, 23], [16, 23], [17, 23], [27, 23], [35, 23]]
    },
    alley: {
      name: 'Neon Alley', w: 42, h: 38, sky: 'roofs', out: 'street', outR: 8, passage: 'sewer hatch', outName: 'Wet street', yard: [3, 3, 36, 32], ringWall: 1, outFl: 'asphalt', outWl: 'neonwall', hubOpen: 1, hubFl: 'plaza', hubWl: 'neonwall', doorFl: 'carbon', neon: 1,
      blurb: 'Ten back doors on one rain-soaked block. The signs buzz. So do the rumours.',
      hubName: 'Neon Plaza', hub: [14, 13, 14, 12], start: [21, 23], body: [21, 21], halls: [],
      residue: { grease: 'engine grease', glitter: 'neon glitter', frost: 'coolant frost', broth: 'noodle broth' }, zones: { w: 'the west side of the block', c: 'the middle of the block', e: 'the east side of the block' },
      hubFurn: ['holofount 6 4', 'neonsign 1 1', 'neonsign 12 1', 'terminal 13 5', 'hovercar 9 1', 'stallc 1 8', 'stallc 10 8', 'holotree 2 4', 'bin 0 6', 'neonlamp 4 1', 'neonlamp 4 10', 'neonlamp 9 10'],
      outFurn: ['neonlamp 12 9', 'neonlamp 29 17', 'neonlamp 12 25', 'neonlamp 29 26', 'cybercrate 28 3', 'bin 29 3', 'bin 12 34', 'toxic 13 34', 'vending 13 3', 'cybercrate 29 34', 'bin 3 25', 'toxic 4 25'],
      rooms: {
        ramenbar: { n: 'Noodle Shop', r: [3, 3, 8, 5], fl: 'checker', wl: 'neonwall', z: 'w', res: 'broth', hatch: [6, 3], f: ['stove 0 0 *Steam cooker', 'pantry 2 0', 'icebox 3 0 *Cold box', 'vending 7 0', 'ramen 1 2 *Noodle counter', 'stool 1 3', 'stool 2 3', 'stool 3 3'] },
        chop: { n: 'Chop Clinic', r: [3, 10, 8, 6], fl: 'tilewhite', wl: 'concrete', z: 'w', res: 'frost', hatch: [1, 4], f: ['implants 0 0 *Implant case', 'medcab 4 0 *Pill locker', 'scanner 6 0', 'robotarm 2 2', 'surgery 3 2 *Surgery chair', 'cybdesk 5 5 *Front desk', 'toxic 0 5'] },
        arcaderoom: { n: 'Arcade', r: [3, 18, 8, 6], fl: 'gridpink', wl: 'neonwall', z: 'w', res: 'glitter', hatch: [6, 4], f: ['arcade 0 0 *Arcade cabinet', 'arcade 1 0', 'arcade 2 0', 'arcade 4 0 *Broken cabinet', 'arcade 5 0', 'vending 7 0 *Vending machine', 'arcade 0 3', 'arcade 1 3', 'cybdesk 3 5 *Prize desk', 'neonsign 7 5'] },
        capsule: { n: 'Capsule Hotel', r: [3, 27, 8, 7], fl: 'carbon', wl: 'chrome', z: 'w', res: 'broth', hatch: [5, 2], f: ['capsules 0 0 *Sleep capsule', 'capsules 2 0', 'capsules 4 0 *Open capsule', 'capsules 6 0', 'gunlocker 1 4 *Guest locker', 'gunlocker 2 4', 'couch 4 5', 'vending 7 6'] },
        hacker: { n: 'Hacker Den', r: [31, 3, 8, 7], fl: 'gridcyan', wl: 'data', z: 'e', res: 'frost', hatch: [6, 3], f: ['monitors 1 0 *Screen wall', 'server 4 0 *Home server', 'server 5 0', 'arcade 7 0', 'cybdesk 2 3 *Hacker desk', 'couch 4 5', 'cybercrate 0 6 *Parts crate', 'bin 7 6'] },
        pawn: { n: 'Pawn Shop', r: [31, 12, 8, 5], fl: 'wood', wl: 'concrete', z: 'e', res: 'grease', hatch: [6, 2], f: ['display 1 0 *Glass case', 'implants 4 0 *Implant shelf', 'safe 7 0 *Pawn safe', 'execdesk 3 3', 'moto 0 4', 'cybercrate 7 4'] },
        cinema: { n: 'Holo Cinema', r: [31, 19, 8, 6], fl: 'carpetdark', wl: 'neonwall', z: 'e', res: 'glitter', hatch: [7, 1], f: ['vending 0 0', 'holoscreen 2 0 *Holo screen', 'seats 1 2', 'seats 4 2', 'seats 1 4 *Back row', 'seats 4 4', 'projector 7 5 *Projector'] },
        power: { n: 'Power Station', r: [31, 27, 8, 7], fl: 'panel', wl: 'hull', z: 'e', res: 'grease', hatch: [3, 4], f: ['battery 0 0', 'generator 2 1 *Main generator', 'coil 5 0 *Arc coil', 'coil 6 0', 'pipes 7 0', 'toolbox 1 5 *Tool chest', 'battery 4 6 *Battery stack', 'toxic 7 6'] },
        club: { n: 'Club Static', r: [15, 3, 12, 7], fl: 'gridpink', wl: 'neonwall', z: 'c', res: 'glitter', hatch: [9, 4], f: ['dancefloor 4 2', 'neonbar 0 0 *Neon bar', 'speaker 4 0', 'djbooth 5 0 *DJ booth', 'speaker 7 0', 'gunlocker 11 0 *Coat locker', 'stool 0 2', 'stool 2 2', 'holotable 10 2', 'couch 0 5 *VIP couch', 'couch 10 6'] },
        garage: { n: 'Hover Garage', r: [15, 28, 12, 6], fl: 'panel', wl: 'concrete', z: 'c', res: 'grease', hatch: [4, 4], f: ['hovercar 0 1 *Hover car', 'moto 8 1 *Hover bike', 'moto 8 3', 'workbench 10 0 *Workbench', 'cybercrate 0 5', 'toxic 1 5', 'toolbox 11 5 *Tool chest'] }
      },
      doors: [[11, 5], [11, 13], [11, 21], [11, 30], [30, 6], [30, 14], [30, 22], [30, 30], [20, 10], [21, 10], [20, 27], [21, 27]]
    },
    ring: {
      name: 'Halcyon Ring', w: 42, h: 40, sky: 'space', out: 'space', outR: 9, passage: 'vent shaft', hubFl: 'gridviolet', hubWl: 'chrome', corrFl: 'panel', corrWl: 'hull', doorFl: 'panel', jam: 'An airlock seals', neon: 1,
      blurb: 'An orbital hotel for the very rich. No way out, and the shuttle leaves at dawn.',
      hubName: 'Star Atrium', hub: [14, 15, 14, 11], start: [20, 23], body: [20, 20], halls: [[2, 12, 38, 2], [2, 27, 38, 2], [11, 14, 2, 13], [29, 14, 2, 13]],
      residue: { moon: 'moon dust', frost: 'coolant frost', gel: 'nutrient gel', glitter: 'neon glitter' }, zones: { w: 'the port arm', c: 'the spine of the station', e: 'the starboard arm' },
      hubFurn: ['holoring 4 3', 'terminal 0 0', 'kiosk 13 0', 'elevator 2 0', 'elevator 10 0', 'couch 1 3', 'couch 11 3', 'couch 1 8', 'couch 11 8', 'holotree 4 8', 'holotree 9 8', 'vending 0 10', 'bonsai 13 10'],
      rooms: {
        medbay: { n: 'Med Bay', r: [3, 6, 8, 5], fl: 'tilewhite', wl: 'chrome', z: 'w', res: 'gel', hatch: [6, 3], f: ['medcab 0 0 *Medicine locker', 'surgery 2 0 *Med bed', 'surgery 4 0', 'scanner 6 0 *Body scanner', 'cybdesk 0 4', 'toxic 7 4'] },
        command: { n: 'Command Deck', r: [13, 2, 16, 9], cut: 1, fl: 'gridcyan', wl: 'data', z: 'c', res: 'frost', hatch: [4, 6], f: ['monitors 3 0', 'navconsole 6 1 *Nav console', 'monitors 11 0 *Star map', 'pilot 7 3 *Captain chair', 'cybdesk 1 4 *Crew console', 'cybdesk 13 4', 'holotable 10 4 *Holo chart', 'server 2 0', 'server 13 0'] },
        hydrobay: { n: 'Hydroponics', r: [31, 6, 8, 5], fl: 'tilegreen', wl: 'glass', z: 'e', res: 'gel', hatch: [6, 2], f: ['hydro 0 0 *Grow rack', 'hydro 2 0', 'hydro 4 0 *Seed rack', 'hydro 6 0', 'watertank 7 3 *Water tank', 'flowerbed 0 3', 'bonsai 5 3'] },
        reactor: { n: 'Reactor', r: [2, 15, 8, 5], fl: 'panel', wl: 'hull', z: 'w', res: 'frost', hatch: [6, 3], f: ['gauge 0 0 *Pressure panel', 'reactorcore 2 1 *Reactor core', 'pipes 6 0', 'toolbox 0 4 *Toolbox', 'coil 7 4'] },
        comms: { n: 'Comms Room', r: [2, 21, 8, 5], fl: 'carbon', wl: 'data', z: 'w', res: 'frost', hatch: [4, 3], f: ['monitors 0 0 *Signal wall', 'console 3 0 *Dish control', 'server 6 0 *Relay server', 'server 7 0', 'cybdesk 1 3', 'cybercrate 0 4'] },
        orbcasino: { n: 'Orbit Casino', r: [32, 15, 8, 5], fl: 'gridpink', wl: 'neonwall', z: 'e', res: 'glitter', hatch: [6, 3], f: ['slot 1 0 *Slot machine', 'slot 2 0', 'slot 3 0', 'neonbar 5 0 *Neon bar', 'roulette 2 3 *Roulette table', 'couch 4 4'] },
        observe: { n: 'Observation Deck', r: [32, 21, 8, 5], fl: 'carpetdark', wl: 'glass', z: 'e', res: 'glitter', hatch: [6, 3], f: ['aquarium 0 0 *Jellyfish tank', 'scope 3 0 *Star scope', 'holotable 5 0 *Star globe', 'couch 1 4 *Window seat', 'couch 4 4', 'bonsai 7 4'] },
        pods: { n: 'Crew Pods', r: [3, 30, 8, 5], fl: 'carbon', wl: 'chrome', z: 'w', res: 'glitter', hatch: [3, 3], f: ['capsules 0 0 *Crew pod', 'capsules 2 0', 'capsules 6 0 *Open pod', 'gunlocker 0 3 *Locker', 'gunlocker 1 3', 'couch 5 4', 'vending 7 4'] },
        dock: { n: 'Docking Bay', r: [13, 30, 16, 8], cut: 1, fl: 'panel', wl: 'hull', z: 'c', res: 'moon', hatch: [11, 5], f: ['suitlocker 3 0 *Suit locker', 'suitlocker 4 0', 'robotarm 12 1', 'shuttle 5 3 *Shuttle', 'workbench 1 4 *Repair bench', 'cybercrate 13 2', 'cybercrate 13 3 *Freight crate', 'cybercrate 12 3'] },
        cargobay: { n: 'Cargo Bay', r: [31, 30, 8, 5], fl: 'panel', wl: 'hull', z: 'e', res: 'moon', hatch: [5, 3], f: ['cybercrate 0 0', 'cybercrate 1 0 *Marked crate', 'bigcrate 5 0 *Netted cargo', 'toxic 7 0', 'dronepad 0 3 *Cargo drone', 'cybercrate 4 4', 'cybercrate 7 4'] }
      },
      doors: [[7, 11], [20, 11], [21, 11], [34, 11], [10, 17], [10, 23], [31, 17], [31, 23], [7, 29], [20, 29], [21, 29], [34, 29], [20, 14], [21, 14], [20, 26], [21, 26], [13, 20], [28, 20]]
    }
  }
});

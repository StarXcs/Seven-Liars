// Themes. Each one brings its own cast, side characters, weapons, traits, wording and maps.
// setTheme() swaps them in, so the rules in engine.js stay the same for all of them.
const THEMES = {
  classic: {
    name: 'Roaring Twenties', blurb: 'Tail coats, telephones and a storm outside.', skin: 'classic',
    SLOTS, SLOT_WORDS, CAST, EXTRAS, WEAPONS, GROUPS, TRAITS, MOTIVES, SECRETS, TOOLS, TWISTS,
    tx: {
      sharp: ' sharp', clock: (h, m) => (h || 12) + ':' + m + ' AM', scene: 'Scuffed floor, a broken cufflink, a hurried clean-up.', watch: 'A stopped watch.',
      law: 'the police arrive', lawEnd: 'The police arrive, everyone goes home, and the killer goes with them.', lost: 'Nobody believes you any more. The killer walks out through the front door.',
      call: 'Call', callIcon: 'phone', callDo: 'Answer the phone', callMap: 'phone!', callIn: 'A telephone is ringing', callEnd: ['The phone stops ringing', 'Whoever it was gave up.'],
      callClear: (p, t) => `The exchange has ${p} on a long call at ${t}. It was not ${p}.`, callWeapon: w => `The police lab has compared the wound. The ${w} does not match.`, callNone: 'The inspector has nothing new, but the pep talk helps. +1 action.', clearedBy: 'Cleared by the phone exchange.', labBy: 'Ruled out by the police lab.',
      dark: ['The lights go out', 'You can barely see your own hands. Three turns of this.', 'Your lantern holds back the dark.'], darkName: 'Blackout', light: ['The lights are back', 'The generator coughs to life.'],
      gong: ['The 2 AM head count', 'The 4 AM head count'], jam: 'A door jams', note: 'A note in your pocket'
    }
  }
};
let THEME = THEMES.classic;
function setTheme(id) { const T = THEMES[id] || THEMES.classic; THEME = T; ({ SLOTS, SLOT_WORDS, CAST, EXTRAS, WEAPONS, GROUPS, TRAITS, MOTIVES, SECRETS, TOOLS, TWISTS } = T); return T; }
function addTheme(id, T) { THEMES[id] = T; T.skin = id; Object.assign(PEOPLE, T.CAST, T.EXTRAS); for (const k in T.MAPS) { T.MAPS[k].theme = id; MAPS[k] = T.MAPS[k]; } }
const mapsOf = id => Object.keys(MAPS).filter(k => MAPS[k].theme === id);
const perkOf = id => PEOPLE[id].pk;

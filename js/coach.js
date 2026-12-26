// The guided first case: one step at a time in a bar at the top, with the next button outlined.
const Coach = {
  begin(G) { G.S.coach = 0; G.S.coachSaw = {}; },
  saw(k) { const G = App.G; if (G && G.S.coach != null) { G.S.coachSaw[k] = 1; this.update(); } },
  chip: k => document.querySelector(`#chips .chip[data-k=${k}]:not(:disabled)`),
  inSheet: t => [...document.querySelectorAll('#sheet button:not(:disabled)')].find(b => b.textContent.startsWith(t)),
  // text: what to do now. sheet: what to do while a panel is open. at: the button to outline. next: wait for a tap.
  steps: [
    { act: 1, text: G => `This is ${P(G.C.victim)}. Tap "Examine ${P(G.C.victim)}" below. It ${G.flow ? 'takes 2 minutes' : 'costs 1 action'}.`, at: () => Coach.chip('body'), done: G => G.S.bodies[0].exam > 0 },
    { act: 1, text: G => `A body holds three facts: how, when and which rooms fit. Get the other ${3 - G.S.bodies[0].exam}.`, at: () => Coach.chip('body'), done: G => G.S.bodies[0].exam > 2 },
    { kind: 'file', text: () => 'Now see what that ruled out. Open the case file.', sheet: () => 'Look under What and Where. Crossed-out entries cannot be right. Then close it with the red corner button.', at: () => $('b-file'), inAt: () => document.querySelector('.tabs .x'), enter: G => { G.S.coachSaw = {}; }, done: G => G.S.coachSaw.shut },
    { act: 1, kind: 'talk', map: 'Tap a room that shows a face.', text: () => Coach.chip('person') ? 'Tap a person to talk to them.' : 'Nobody is here. Open the map and walk to a room with a face on it.', sheet: () => 'Ask where they were tonight. Their answer goes into your case file.', at: () => Coach.chip('person') || $('b-map'), inAt: () => Coach.inSheet('Where were you'), done: G => Object.values(G.S.asked).some(a => a.w) },
    { act: 1, kind: 'talk', map: 'Tap a room that shows a face.', text: () => Coach.chip('person') ? 'Talk to them again. You have two more questions.' : 'Find someone to talk to. The map shows where you last saw people.', sheet: () => 'Ask both of the other questions. Some clues, and every motive, come from talking.', at: () => Coach.chip('person') || $('b-map'), inAt: () => ['Did you notice', 'What do you know'].map(Coach.inSheet).find(b => b && !/heard/.test(b.textContent)), done: G => { const a = Object.values(G.S.asked); return a.some(x => x.o) && a.some(x => x.g); } },
    { kind: 'map', text: G => { const r = G.M.roomIds.filter(r => !G.S.cleared['r:' + r]).map(r => G.M.rooms[r].name); return `The dust on the body fits only: ${r.join(', ')}. Open the map and tap one.`; }, sheet: () => 'Tap one of the rooms that is not crossed out.' + (App.G.flow ? '' : ' If you run out of steps, end the turn to keep walking.'), at: () => App.trip ? $('b-end') : $('b-map'), done: G => G.M.roomIds.includes(Engine.here(G)) },
    { act: 1, text: () => 'Search something. Use a button below, or tap furniture with a marker twice.', at: () => Coach.chip('spot'), done: G => Object.keys(G.S.searched).length > 0 },
    { next: 1, text: () => 'Look for signs of a struggle. One sign is only a hint. Two signs in the same room prove where it happened.' },
    { text: G => G.flow ? 'Time only moves when you do. Tap Wait to let five minutes pass. Everyone else moves too, and so does the killer.' : G.S.acts && G.S.steps ? `You have ${G.S.acts} action${G.S.acts > 1 ? 's' : ''} left. Use them, or tap End turn when you are ready.` : `Tap ${App.trip ? 'Keep walking' : 'End turn'}. Everyone else moves too, and so does the killer.`, at: () => $('b-end'), enter: G => { G.S.coachTurn = G.S.turn; G.S.waited = 0; }, done: G => G.S.turn > G.S.coachTurn || G.S.waited },
    { next: 1, text: G => Engine.tt(G, 'If you hear a noise in a room, get there within 3 turns for fresh tracks. Anyone with a red ! has something to tell you.') + (G.v3 ? ' And once you find something, show it to people and watch how they take it.' : '') },
    { kind: 'file', text: () => 'One more thing. Open the case file and look at Alibis.', sheet: () => 'Tap Alibis. \u2713 means someone confirms it, \u2717 means somebody is lying. Then close the case file.', at: () => $('b-file'), inAt: G => G.S.coachSaw.alibi ? document.querySelector('.tabs .x') : [...document.querySelectorAll('.tabs button')].find(b => b.textContent === 'Alibis'), enter: G => { G.S.coachSaw = {}; }, done: G => G.S.coachSaw.alibi && G.S.coachSaw.shut },
    { next: 1, last: 1, text: G => 'That is everything. To win, name who, what, where and why with Accuse.' + (G.v3 ? ' Then prove it in front of everyone.' : '') + ' The Lead line keeps telling you what to do next. Good luck.' }
  ],
  update() {
    const G = App.G, bar = $('coach'), old = document.querySelector('.coachme'), S = G && G.S; if (old) old.classList.remove('coachme');
    if (!S || S.coach == null || S.over) { if (!bar.hidden) { bar.hidden = true; document.body.classList.remove('coached'); View.resize(); } return; }
    const open = !$('modal').hidden; if (!open && Object.keys(S.coachSaw).length) S.coachSaw.shut = 1;
    let st = this.steps[S.coach]; while (st.done && st.done(G)) { S.coach++; st = this.steps[S.coach]; if (st.enter) st.enter(G); }
    const spent = st.act && !S.acts, tired = !open && (spent || (!S.steps && (st.act || st.kind === 'map'))), kind = App.kind, fits = open && st.kind === kind, asked = fits && kind === 'talk' && !S.acts;
    const text = tired ? spent ? 'You are out of actions. Tap End turn to get more.' : `You are out of steps. Tap ${App.trip ? 'Keep walking' : 'End turn'} to get more.` : asked ? 'You are out of actions. Leave, then end the turn to get more.' : fits ? st.sheet(G) : !open ? st.text(G) : kind === 'card' ? 'Read this, then tap the red button.' : kind === 'map' && st.map ? st.map : 'Close this panel to go on.';
    bar.innerHTML = ''; const t = el('div', '', `<b>Step ${S.coach + 1} of ${this.steps.length}</b>${text}`), b = el('div', 'cbtns');
    if (st.next) b.append(App.btn(st.last ? 'Done' : 'Next', () => { if (st.last) S.coach = null; else { S.coach++; const n = this.steps[S.coach]; if (n.enter) n.enter(G); } this.update(); App.save(); }, 'red small'));
    if (!st.last) b.append(App.btn('Skip', () => { S.coach = null; this.update(); App.save(); }, 'small')); bar.append(t, b);
    const was = bar.hidden, h = bar.style.height; bar.hidden = false; document.body.classList.add('coached'); const H = bar.offsetHeight; if (was || this.h !== H) { this.h = H; document.documentElement.style.setProperty('--ch', H + 'px'); View.resize(); }
    const at = tired ? $('b-end') : asked ? this.inSheet('Leave') : fits ? st.inAt && st.inAt(G) : !open ? st.at && st.at(G) : kind === 'card' ? document.querySelector('#sheet .btn.red') : kind === 'map' && st.map ? null : document.querySelector('.tabs .x') || this.inSheet('Leave') || this.inSheet('Close'); if (at) at.classList.add('coachme');
  }
};

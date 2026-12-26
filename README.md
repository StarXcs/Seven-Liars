<img width="1623" height="1149" alt="Screenshot 2026-12-24 224123" src="https://github.com/user-attachments/assets/f2f0101c-a08e-4bf2-90d2-ac046c27800e" />
# Seven Liars

A top-down pixel art murder mystery that runs in the browser. Play it turn by turn, or with time that only moves when you do. Every case is generated fresh, so the killer, weapon, room, alibis, friendships and clues change each time.

Plain HTML, CSS and JavaScript. No build step, no libraries, no image files: all art is drawn in code.

## Run it

Open `index.html` in a browser.

To host it on GitHub Pages: push this folder to a repo, then go to **Settings > Pages**, choose **Deploy from a branch**, and pick `main` and `/ (root)`.

## How to play

Name the **killer**, the **weapon**, the **room** and the **motive** before time runs out. All four must be right.

New here? Pick **Guided case** on the title screen for a step-by-step first game.

- **Walk:** tap the floor, or use the arrow keys or WASD.
- **Search:** tap furniture with a marker. Costs 1 action.
- **Question:** tap a person. Each question costs 1 action. Some clues only come from people.
- **Prove the room:** one sign of a struggle is a hint. Two signs in the same room are proof.
- **Catch the killer:** if you hear a noise in a room, get there within 3 turns to find fresh tracks. Anyone with a red `!` saw something.
- **Show evidence:** put what you found in front of people. Witnesses may know something about it. Suspects react, and enough pressure makes them crack. The first thing you show each person is free.
- **Friends and rivals:** friends protect each other until you press them. Rivals point fingers. When somebody dies, their friend wants to talk.
- **End turn** or **Wait:** everyone else moves, including the killer.
- **Case file:** logs clues, compares alibis and lets you rule things out.
- **The finale:** accuse someone and everybody gathers in the hall. The accused argues back five times, and you answer with proof. If your proof is thin, they run and you have to cut them off.

Keyboard shortcuts: `E` end turn, `C` case file, `M` map, `Esc` close.

Objects never lie. People might.

## What's in it

- **3 themes:** Roaring Twenties, Medieval, Cyberpunk
- **9 maps:** 3 per theme, 10 rooms each
- **63 characters:** 7 playable leads and 14 side characters per theme
- **27 weapons:** 9 per theme
- **2 ways to play:** turn by turn, or time moves when you do
- **1 house rule per theme:** the telephone exchange (Twenties), trial by the crowd (Medieval), hacked cameras (Cyberpunk)
- **9 random twists**, plus **4 you unlock** and pick yourself
- **3 difficulty levels** and **3 text sizes**
- **7 ranks, 18 badges** and a list of past cases you can replay
- Autosave, and a case code to replay or share any case. Codes with a `4`, like `MN4-VEX-1A2B3C`, use the current rules. Older codes still work and keep the rules they were made with.

## Code layout

| File | What it does |
|---|---|
| `index.html`, `css/style.css` | Page, layout and theme colours |
| `js/data.js` | Original theme's characters, weapons, traits, twists; difficulty levels |
| `js/maps.js` | Original theme's maps, and the map builder |
| `js/themes.js` | Theme switching and shared wording |
| `js/theme-medieval.js`, `js/theme-cyber.js` | Characters, weapons, wording and maps for each new theme |
| `js/dialogue.js` | Greetings, reactions and clue lines |
| `js/case.js` | Generates each mystery |
| `js/engine.js` | Rules, turns, events and the killer's behaviour |
| `js/rules3.js` | Current rules: showing evidence, friends and rivals, the finale, house rules, unlockable twists, and time that moves with you |
| `js/art-*.js` | Characters, furniture, rooms, icons and title scenes |
| `js/view.js` | Camera, lighting, weather and animation |
| `js/ui.js` | Screens, buttons and the flow of a turn |
| `js/finale.js` | The finale and chase screens |
| `js/career.js` | Ranks, badges and past cases |
| `js/coach.js` | The guided first case |
| `js/audio.js` | Sound cues and optional music |

The scripts load in the order listed in `index.html`. Keep that order.

## Common edits

- **Characters or weapons:** edit `js/data.js` or the matching `js/theme-*.js` file.
- **What people say:** edit `js/dialogue.js`.
- **Difficulty:** edit `LEVELS` in `js/data.js`. New cases use the numbers under `v3`, and those under `v4` where there are any.
- **Balance:** edit `TUNE` at the top of `js/rules3.js` for steps per turn, how fast time runs, the crowd vote and proud suspects.
- **Rooms and furniture:** edit the `rooms` list of a map. Each furniture line is `type x y`. Add ` *Name` to make it searchable. Every room needs at least 3 searchable spots.

Changing characters, weapons, maps or clue lines can change what existing case codes produce.

## Credits

Title font: Pixelify Sans, SIL Open Font License (`fonts/OFL.txt`). The text font, `liar.woff`, was made for this game.

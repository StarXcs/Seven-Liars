<img width="1623" height="1149" alt="Screenshot 2026-12-24 224123" src="https://github.com/user-attachments/assets/f2f0101c-a08e-4bf2-90d2-ac046c27800e" />
# Seven Liars

A turn-based, top-down pixel art murder mystery that runs in the browser. Every case is generated fresh, so the killer, weapon, room, alibis and clues change each time.

Plain HTML, CSS and JavaScript. No build step, no libraries, no image files: all art is drawn in code.

## Run it

Open `index.html` in a browser.

To host it on GitHub Pages: push this folder to a repo, then go to **Settings > Pages**, choose **Deploy from a branch**, and pick `main` and `/ (root)`.

## How to play

Name the **killer**, the **weapon** and the **room** before time runs out. All three must be right.

- **Walk:** tap the floor, or use the arrow keys or WASD.
- **Search:** tap furniture with a marker. Costs 1 action.
- **Question:** tap a person. Each question costs 1 action.
- **End turn:** everyone else moves, including the killer.
- **Case file:** logs clues, compares alibis and lets you rule things out.

Keyboard shortcuts: `E` end turn, `C` case file, `M` map, `Esc` close.

Objects never lie. People might.

## What's in it

- **3 themes:** Roaring Twenties, Medieval, Cyberpunk
- **9 maps:** 3 per theme, 10 rooms each
- **63 characters:** 7 playable leads and 14 side characters per theme
- **27 weapons:** 9 per theme
- **9 twists** and **3 difficulty levels**
- Autosave, and a case code to replay or share any case

## Code layout

| File | What it does |
|---|---|
| `index.html`, `css/style.css` | Page, layout and theme colours |
| `js/data.js` | Original theme's characters, weapons, traits, twists; difficulty levels |
| `js/maps.js` | Original theme's maps, and the map builder |
| `js/themes.js` | Theme switching and shared wording |
| `js/theme-medieval.js`, `js/theme-cyber.js` | Characters, weapons, wording and maps for each new theme |
| `js/case.js` | Generates each mystery |
| `js/engine.js` | Rules, turns, events and the killer's behaviour |
| `js/art-*.js` | Characters, furniture, rooms, icons and title scenes |
| `js/view.js` | Camera, lighting, weather and animation |
| `js/ui.js` | Screens, buttons and the flow of a turn |
| `js/audio.js` | Sound cues and optional music |

The scripts load in the order listed in `index.html`. Keep that order.

## Common edits

- **Characters, weapons or text:** edit `js/data.js` or the matching `js/theme-*.js` file.
- **Difficulty:** edit `LEVELS` in `js/data.js`.
- **Rooms and furniture:** edit the `rooms` list of a map. Each furniture line is `type x y`. Add ` *Name` to make it searchable. Every room needs at least 3 searchable spots.

Changing characters, weapons or maps can change what existing case codes produce.

## Credits

Title font: Pixelify Sans, SIL Open Font License (`fonts/OFL.txt`). The text font, `liar.woff`, was made for this game.

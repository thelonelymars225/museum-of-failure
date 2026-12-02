# Museum of Failure

The world's finest collection of things that did not work out. A 2000s-style static site, hosted on GitHub Pages.

## How it works

- `exhibits.mjs` holds every exhibit: title, date, origin, medium, curator's note.
- `style.css` is the stylesheet.
- `images/` holds the exhibit photos.
- `node build.mjs` generates the site into `docs/`, which GitHub Pages serves.

No dependencies, just Node.

## Adding a photo

1. Save the photo in `images/`, named after the exhibit (lowercase): `foot-lettuce.jpg`. Any of .jpg, .jpeg, .png, .webp or .gif works.
2. Optionally add `credit: "Photographer, year"` to that exhibit in `exhibits.mjs`.
3. Run `node build.mjs`, then commit and push.

Exhibits without a photo show "Photograph pending acquisition".

## Adding an exhibit

Add an entry to `exhibits.mjs` in the wing you want, then rebuild. Numbering, counts and previous/next links update on their own.

## Photo checklist

### Food Court of Broken Promises

| File | Photo to find | Have it? |
|---|---|---|
| `fyre-sandwich.jpg` | Two slices of cheese on bread with a side salad in a foam box | yes |
| `foot-lettuce.jpg` | Shoes standing in two bins of lettuce |  |
| `bitcoin-pizza.jpg` | The two Papa John's pizzas |  |
| `miliband-bacon-sandwich.jpg` | Ed Miliband mid-bite |  |
| `glue-pizza.jpg` | Screenshot of the AI answer recommending glue |  |
| `will-smith-spaghetti.jpg` | A frame from the AI video |  |

### Hall of Events That Did Not Happen

| File | Photo to find | Have it? |
|---|---|---|
| `dashcon-ball-pit.jpg` | The small inflatable ball pit |  |

### Screening Room

| File | Photo to find | Have it? |
|---|---|---|
| `ugly-sonic.jpg` | The original Sonic design, teeth visible |  |
| `cats-2019.jpg` | Any still of the cast in digital fur |  |

### Live Demo Wing

| File | Photo to find | Have it? |
|---|---|---|
| `diablo-immortal.jpg` | The developer on stage during the Q&A |  |
| `cybertruck-window.jpg` | The Cybertruck on stage with both windows cracked |  |
| `windows-98-crash.jpg` | Bill Gates next to the blue screen |  |
| `galaxy-note-7.jpg` | A burnt Galaxy Note 7 |  |
| `google-glass-shower.jpg` | The Google Glass shower selfie |  |
| `metaverse-selfie.jpg` | Zuckerberg's avatar selfie with the Eiffel Tower |  |
| `chevy-chatbot.jpg` | Screenshot of the chatbot accepting the $1 offer |  |

### Archive Room

| File | Photo to find | Have it? |
|---|---|---|
| `dewey-defeats-truman.jpg` | Truman holding up the newspaper |  |
| `brazil-germany.jpg` | The 1-7 scoreboard |  |
| `maguire-signing.jpg` | Harry Maguire holding up the United shirt |  |
| `brexit-bus.jpg` | The red Vote Leave bus with the NHS slogan |  |
| `ever-given.jpg` | The ship wedged in the canal, tiny excavator in front |  |
| `tesla-roadster.jpg` | Elon Musk on stage with the red Roadster |  |

### Gallery of Restored Masterpieces

| File | Photo to find | Have it? |
|---|---|---|
| `ecce-homo.jpg` | The restored fresco, ideally next to the original |  |
| `ronaldo-bust.jpg` | The Ronaldo bust |  |
| `scary-lucy.jpg` | The original Lucille Ball statue |  |
| `st-george-estella.jpg` | The repainted statue |  |

### Engineering & Transport

| File | Photo to find | Have it? |
|---|---|---|
| `leaning-tower.jpg` | The Leaning Tower of Pisa |  |
| `corvette-sinkhole.jpg` | The sinkhole with the cars inside |  |
| `walkie-scorchie.jpg` | The melted car, or the building |  |
| `bush-segway.jpg` | George W. Bush mid-fall from the Segway |  |
| `sinclair-c5.jpg` | A Sinclair C5 on the road |  |
| `pontiac-aztek.jpg` | A Pontiac Aztek, tent attached if possible |  |
| `starship.jpg` | The Starship explosion |  |

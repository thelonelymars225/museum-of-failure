# Museum of Failure

The world's finest collection of things that did not work out. A 2000s-style static site, hosted on GitHub Pages.

Live at https://thelonelymars225.github.io/museum-of-failure/

## How it works

- `exhibits.mjs` holds every exhibit: title, date, origin, medium, curator's note.
- `style.css` is the stylesheet.
- `images/` holds the exhibit photos.
- `node build.mjs` generates the site into `docs/`, which GitHub Pages serves.

No dependencies, just Node.

## Adding a photo

1. Save the photo in `images/`, named after the exhibit's slug from the checklist below, e.g. `foot-lettuce.jpg`. Any of .jpg, .jpeg, .png, .webp or .gif works, in any letter case. iPhone HEIC photos must be exported as JPG first.
2. Optionally add `credit: "Photographer, year"` to that exhibit in `exhibits.mjs`.
3. Run `node build.mjs`. It warns about any photo it couldn't match.
4. Publish:

   ```bash
   git add -A && git commit -m "Add photos" && git push
   ```

   The live site updates 1 to 2 minutes later.

Exhibits without a photo show "Photograph pending acquisition".

## Adding an exhibit

Add an entry to `exhibits.mjs` in the wing you want, then rebuild. Numbering, counts and previous/next links update on their own.

## Photo checklist

Updated on every build.

<!-- checklist:start -->

### Food Court of Broken Promises

| Name the file | Photo to find | Status |
|---|---|---|
| `fyre-sandwich` | Two slices of cheese on bread with a side salad in a foam box | added |
| `foot-lettuce` | Shoes standing in two bins of lettuce | missing |
| `bitcoin-pizza` | The two Papa John's pizzas | missing |
| `miliband-bacon-sandwich` | Ed Miliband mid-bite | missing |
| `glue-pizza` | Screenshot of the AI answer recommending glue | missing |
| `will-smith-spaghetti` | A frame from the AI video | missing |

### Hall of Events That Did Not Happen

| Name the file | Photo to find | Status |
|---|---|---|
| `dashcon-ball-pit` | The small inflatable ball pit | missing |

### Screening Room

| Name the file | Photo to find | Status |
|---|---|---|
| `ugly-sonic` | The original Sonic design, teeth visible | missing |
| `cats-2019` | Any still of the cast in digital fur | missing |

### Live Demo Wing

| Name the file | Photo to find | Status |
|---|---|---|
| `diablo-immortal` | The developer on stage during the Q&A | missing |
| `cybertruck-window` | The Cybertruck on stage with both windows cracked | missing |
| `windows-98-crash` | Bill Gates next to the blue screen | missing |
| `galaxy-note-7` | A burnt Galaxy Note 7 | missing |
| `google-glass-shower` | The Google Glass shower selfie | missing |
| `metaverse-selfie` | Zuckerberg's avatar selfie with the Eiffel Tower | missing |
| `chevy-chatbot` | Screenshot of the chatbot accepting the $1 offer | missing |

### Archive Room

| Name the file | Photo to find | Status |
|---|---|---|
| `dewey-defeats-truman` | Truman holding up the newspaper | missing |
| `brazil-germany` | The 1-7 scoreboard | missing |
| `maguire-signing` | Harry Maguire holding up the United shirt | missing |
| `brexit-bus` | The red Vote Leave bus with the NHS slogan | missing |
| `ever-given` | The ship wedged in the canal, tiny excavator in front | missing |
| `tesla-roadster` | Elon Musk on stage with the red Roadster | missing |

### Gallery of Restored Masterpieces

| Name the file | Photo to find | Status |
|---|---|---|
| `ecce-homo` | The restored fresco, ideally next to the original | missing |
| `ronaldo-bust` | The Ronaldo bust | missing |
| `scary-lucy` | The original Lucille Ball statue | missing |
| `st-george-estella` | The repainted statue | missing |

### Engineering & Transport

| Name the file | Photo to find | Status |
|---|---|---|
| `leaning-tower` | The Leaning Tower of Pisa | missing |
| `corvette-sinkhole` | The sinkhole with the cars inside | missing |
| `walkie-scorchie` | The melted car, or the building | missing |
| `bush-segway` | George W. Bush mid-fall from the Segway | missing |
| `sinclair-c5` | A Sinclair C5 on the road | missing |
| `pontiac-aztek` | A Pontiac Aztek, tent attached if possible | missing |
| `starship` | The Starship explosion | missing |

<!-- checklist:end -->

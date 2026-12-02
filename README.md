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
| `foot-lettuce` | Shoes standing in two bins of lettuce | added |
| `bitcoin-pizza` | The two Papa John's pizzas | missing |
| `miliband-bacon-sandwich` | Ed Miliband mid-bite | added |
| `glue-pizza` | Screenshot of the AI answer recommending glue | missing |
| `will-smith-spaghetti` | A frame from the AI video | added |
| `juicero` | A Juicero bag squeezed by hand, next to the press | added |

### Hall of Events That Did Not Happen

| Name the file | Photo to find | Status |
|---|---|---|
| `dashcon-ball-pit` | A small inflatable ball pit alone in an empty convention hall | added |

### Screening Room

| Name the file | Photo to find | Status |
|---|---|---|
| `ugly-sonic` | The original Sonic design, teeth visible | added |
| `cats-2019` | The tap-dancing cockroaches with human faces | added |
| `emoji-movie-poop` | Sir Patrick Stewart holding the poop emoji (edited image) | added |

### Live Demo Wing

| Name the file | Photo to find | Status |
|---|---|---|
| `diablo-immortal` | The Diablo Immortal Q&A panel on stage at BlizzCon 2018 | added |
| `cybertruck-window` | Tesla's designer next to the Cybertruck's cracked window on stage | added |
| `windows-98-crash` | A Windows 98 blue screen error | added |
| `galaxy-note-7` | A ferry notice for owners of the Samsung Galaxy Note 7 | added |
| `google-glass-shower` | The Google Glass shower selfie | added |
| `metaverse-selfie` | Zuckerberg's avatar selfie with the Eiffel Tower | added |
| `chevy-chatbot` | A Chevy Tahoe under a 'Sold for $1' headline | added |

### Archive Room

| Name the file | Photo to find | Status |
|---|---|---|
| `dewey-defeats-truman` | Truman holding up the Dewey Defeats Truman front page | added |
| `brazil-germany` | Brazil and Germany players during the 2014 semi-final in Belo Horizonte | added |
| `maguire-signing` | Harry Maguire in a Manchester United shirt at Old Trafford | added |
| `brexit-bus` | The red Vote Leave bus with the NHS slogan | added |
| `ever-given` | The Ever Given wedged across the Suez Canal, seen from the International Space Station | added |
| `tesla-roadster` | The Tesla Roadster prototype at its launch event in November 2017 | added |

### Gallery of Restored Masterpieces

| Name the file | Photo to find | Status |
|---|---|---|
| `ecce-homo` | The Ecce Homo fresco after the 2012 restoration | added |
| `ronaldo-bust` | Cristiano Ronaldo next to his bust at the unveiling | added |
| `scary-lucy` | The original Lucille Ball statue in the park | added |
| `st-george-estella` | The statue before, after the 2018 repaint, and after conservation | added |

### Engineering & Transport

| Name the file | Photo to find | Status |
|---|---|---|
| `leaning-tower` | The Leaning Tower of Pisa | added |
| `corvette-sinkhole` | A Corvette crushed in the sinkhole, displayed at the National Corvette Museum | added |
| `walkie-scorchie` | 20 Fenchurch Street seen from street level | added |
| `segway` | A Segway standing alone in a forest | added |
| `sinclair-c5` | A Sinclair C5 seen from the side | added |
| `pontiac-aztek` | A red 2001 Pontiac Aztek | added |
| `starship` | Starship lifting off on its first integrated test flight | added |

<!-- checklist:end -->

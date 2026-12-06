# Happy Birthday, 엄마 ♡

_A personal birthday website made for Mom's birthday on November 14, 2026._

A short animated birthday surprise that plays in the browser, best with the sound on.

## The scenes

1. **Welcome:** a heart frame with the date, a title and a start button.
2. **Montage:** family photos with captions, one after another, with music.
3. **Bunny walk:** a little bunny walks along leaving cute phrases behind, then the view pans over to the cake.
4. **Cake:** candles and a "make a wish" button.
5. **Magical transport:** a transition into the last scene.
6. **Dreamy world:** the final message fades in line by line, with a signature.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Page structure and the link-preview tags |
| `style.css` | All styling and animation |
| `app.js` | Drawings (SVG), the scene sequence, photos, music and cake logic |
| `config.js` | **All the words, photos and settings.** The only file you need to edit |
| `images/` | The photos shown in the montage, plus `placeholder-*.svg` files you can delete |
| `music/` | `birthday-song.mp3`. `PUT-MUSIC-HERE.txt` explains it |
| `HOW-TO-EDIT.md` | Step-by-step editing guide |

## Editing

Everything you'd change lives in `config.js`: welcome text, the photo list and captions, seconds per photo, music and volume, bunny phrases, cake text and candle count, and the final message. See `HOW-TO-EDIT.md` for the details.

## Viewing it

Live: https://oliviainaloha11-dev.github.io/mom-birthday/


Open `index.html` in a browser. No install or server is needed; fonts load from the internet.

To jump straight to a scene while testing, add one of these to the end of the address: `#walk`, `#cake` or `#world`.

## Privacy

This folder holds real family photos and personal messages. At Olivia's request it was published on 2026-12-06 at https://oliviainaloha11-dev.github.io/mom-birthday/ (public repo oliviainaloha11-dev/mom-birthday, separate from Chillnook Studio). Anyone with the link can see it. Full-size originals of the photos are kept separately in `../mom-birthday-originals/`.

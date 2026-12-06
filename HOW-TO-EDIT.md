# 엄마 Birthday Site — How to edit

**You only ever edit `config.js`.** Save it, then refresh the browser.

## Photos
1. Copy your photos into the `images/` folder.
2. In `config.js`, replace the `photos:` list with your file names, one per line:
   ```js
   photos: [
     "mom-and-me-beach.jpg",
     "IMG_2041.JPG",
     { file: "jeju.jpg", caption: "제주도 여행 🌊" },
   ],
   ```
   Names must match exactly (capital letters + `.jpg`/`.JPG`/`.png`). A misspelled name is simply skipped.
3. You can delete the `placeholder-*.svg` files once your own photos are in.

## Message
In `config.js` → `finalMessage:`. Each line in the list shows on its own line.

## Music
Put an `.mp3` in `music/` and set `music: "your-song.mp3"`. Use `""` for none.

## Preview shortcuts (for you)
Add these to the end of the address: `index.html#walk`, `index.html#cake`, `index.html#world`.

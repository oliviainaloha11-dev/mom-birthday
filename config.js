/* ==========================================================================
   🎂  BIRTHDAY CONFIG  —  THIS IS THE ONLY FILE YOU NEED TO EDIT
   --------------------------------------------------------------------------
   • Change anything inside "quotes".
   • Keep the quotes, and keep the comma at the end of each line!
   • Save the file, then refresh the page in your browser to see changes.
   ========================================================================== */

window.BIRTHDAY_CONFIG = {

  /* ---------- 1. WELCOME SCREEN ---------- */
  dateLine:        "November 14",
  welcomeTitle:    "Happy Birthday",
  welcomeSubtitle: "사랑하는 우리 엄마 ♡",
  startButton:     "Let's Celebrate!",


  /* ---------- 2. PHOTOS ----------------------------------------------
     1) Copy your photos into the  images  folder (next to this file).
     2) Type each file name below, in the order you want them to appear.
     3) Add as many lines as you like — one line per photo.

     ⚠️ Names must match EXACTLY, including capital letters and the ending
        (.jpg / .jpeg / .png / .webp). Example:  "IMG_2041.JPG",

     CAPTIONS: type text between the "" after caption: to show it under
     that photo. Leave it as  ""  for no caption.
        Example:  { file: "jeju-trip.jpg", caption: "제주도 여행 🌊" },

     To add another photo, copy a whole line (from { to },) and paste it.
     ------------------------------------------------------------------- */
  photos: [
    { file: "20190219_195616.jpg",                caption: "어렸을 때부터 딱 붙어! 항상 딱 붙어!" },
    { file: "18-04-06-17-14-42-300_photo.jpg",    caption: "우리 너무 귀엽다 ㅎㅎㅎ" },
    { file: "1763167758569.jpg",                  caption: "하와이에서 엄마 생일날 세상에서 제일 예쁜 sunset 봤잖아! 난 아직도 하늘이 우리 엄마 생일을 축하한다고 했다고 생각해" },
    { file: "20260516_201509.jpg",                caption: "보라해 💜" },
    { file: "1779684665242.jpg",                  caption: "💗" },
    { file: "20261024_114344.jpg",                caption: "" },
    { file: "20260926_192539.jpg",                caption: "" },
    { file: "20260830_204120-IMG_STYLE (1).jpg",  caption: "♡조오구 + 정소듕♡" },
  ],
  secondsPerPhoto: 7,          // how long each photo stays on screen


  /* ---------- 3. MUSIC (optional) ------------------------------------
     Copy an .mp3 file into the  music  folder and type its name here.
     Use  ""  for no music. If the file is missing, the site just stays quiet.
     ------------------------------------------------------------------- */
  music:       "birthday-song.mp3",
  musicVolume: 0.6,            // 0 = silent, 1 = loudest


  /* ---------- 4. CUTE TRAIL PHRASES (the little walking bunny) ---------- */
  trailPhrases: [
    "사랑해 엄마!",
    "생일 축하해 🎂",
    "엄마 최고야!",
    "항상 고마워 ♡",
    "ah lubbe yuuu ㅎㅎ",
  ],


  /* ---------- 5. CAKE ---------- */
  cakeTitle:     "엄마, 소원 빌어 ♡",
  cakeText:      "Happy Birthday",          // gold writing on the cake
  candles:       5,                         // any number from 1 to 12
  wishButton:    "Make a wish :)",
  afterWishText: "소원 꼭 이루어질 거야 ✨",


  /* ---------- 6. FINAL MESSAGE ---------------------------------------
     Each "line" in this list appears on its own line, fading in one by one.
     ------------------------------------------------------------------- */
  finalMessage: [
    "우리 엄마 생일 축하해~",
    "세상에서 제일 사랑해!",
  ],
  finalSignature: "2026. 11. 14 ♡",          // small line underneath ("" to hide)
  finalFont:      "Gowun Dodum",             // or "Nanum Myeongjo" (more elegant/serif)
};

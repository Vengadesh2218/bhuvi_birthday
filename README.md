# 🎂 Bhuvana's Magical Birthday Surprise Website ✨

An interactive, emotional, and responsive birthday website created for **Bhuvana ❤️** with love, glassmorphic UI, animations, music, blowable cake candles, unboxable gift, photo memories lightbox, personalized birthday video section, countdown timer, sister timeline, and a secret 7-click Easter egg!

---

## 🚀 How to Run Locally

You can open the website instantly in two easy ways:

### Option 1: Direct in Browser (Simplest)
Just double-click **`index.html`** or right-click `index.html` -> **Open with Google Chrome / Microsoft Edge / Safari / Firefox**.

### Option 2: Using Node.js Local Server
Run this in your terminal:
```bash
npx -y serve . -l 3000
```
Then open `http://localhost:3000` in your browser!

---

## 🎨 Easy Customization Guide

All personal customizations are located at the very top of **`js/script.js`** in the `birthdayConfig` object:

```javascript
const birthdayConfig = {
  // 1. Sister's Name
  sisterName: "Bhuvana",
  nickname: "My Dear Bhuvana ❤️",
  
  // 2. Birthday Date (YYYY-MM-DD)
  // Date of birth: 19/08/2004 (Countdown automatically calculates upcoming August 19th)
  birthdayDate: "2004-08-19",
  birthDateFormatted: "19/08/2004",
  
  // 3. Background Music Path
  music: "music/Aariro.mp3",

  // 4. Birthday Surprise Video Path
  video: "video/bhuvi_video.mp4",
  
  // 5. Memory Photos & Captions
  photos: [
    {
      src: "images/bhuvi_1.png",
      title: "You The Good Heart Person ❤️",
      desc: "A pure and golden heart that always radiates kindness and warmth"
    },
    ...
  ],

  // 6. Secret 7-Clicks Easter Egg
  secretRequiredClicks: 7
};
```

---

## 🎬 How to Add Your Birthday Video

1. Place your MP4 video file inside the `/video/` folder.
2. Name the file:
   ```
   bhuvi_video.mp4
   ```
3. Full path: `video/bhuvi_video.mp4`
4. The website will automatically display and play your video with the glassmorphism player, play button overlay, and celebration finish effect!

---

## 📁 Project Structure

```
d:/birthday/
├── index.html              # Main webpage with accessible structure & semantic tags
├── css/
│   └── style.css           # Glassmorphic styles, glows, keyframes, responsive design
├── js/
│   └── script.js           # Configuration, particle canvas, audio engine, cake, gift & video logic
├── images/
│   ├── bhuvi_1.png         # Personalized birthday memories gallery photos
│   ├── bhuvi_2.png
│   ├── bhuvi_3.png
│   ├── bhuvi_4.png
│   ├── bhuvi_5.png
│   └── bhuvi_6.png
├── music/
│   ├── README.md           # Instructions for BGM
│   └── Aariro.mp3          # Active BGM audio file
├── video/
│   ├── README.md           # Instructions for placing your video
│   └── bhuvi_video.mp4     # Place your birthday video here
└── README.md
```

---

## ✨ Features Included

1. **Magical Opening Curtain**: Animated entrance with *"Hey Bhuvana ❤️"* text reveal and *"✨ Open Your Birthday Surprise ✨"* sparkling start button.
2. **Dynamic Name Insertion**: Bhuvana's name with glowing gradient, floating animation, and sparkle effects.
3. **Interactive Birthday Cake**: 3D cake with realistic flame flickering; blow candles to see rising smoke particles, celebratory chime, confetti cannon, and wish confirmation!
4. **Surprise Gift Unboxing**: 3D isometric gift box opens to reveal the Royal Crown and official Best Sister Award.
5. **Emotional Birthday Letter**: Glassmorphism card with wax seal, customized for Bhuvana, and live love-heart burst counter.
6. **Sister Memory Photo Gallery**: Masonry grid with hover zoom, tags, and full-screen lightbox with heart reaction counters.
7. **Special Birthday Video Section**: Premium 16:9 HTML5 video player with rounded 24px corners, glowing border, play overlay, finish celebration effect, and missing file fallback.
8. **Sibling Memory Timeline**: Scroll-animated milestone cards from childhood to forever.
9. **Reasons You're Special**: 3D tilt cards highlighting unique sister qualities.
10. **Birthday Countdown Timer**: Real-time flip clock showing days, hours, minutes, and seconds to August 19th with an automatic *"Today is the Day!"* celebratory banner.
11. **Dual Audio Engine**: Supports external MP3 background music + built-in Web Audio API melodic acoustic chime synthesizer that works offline.
12. **Secret 7-Clicks Easter Egg**: Tapping the logo/heart 7 times unlocks a hidden VIP Sister trophy modal with fireworks.
13. **Cinematic Grand Finale**: Starry cosmic sky with interactive multi-colored fireworks show.

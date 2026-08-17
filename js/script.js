/**
 * ============================================================================
 * 🎉 SPECIAL BIRTHDAY SURPRISE WEBSITE CONTROLLER FOR BHUVANA ❤️
 * ============================================================================
 * Easily customizable configuration below!
 */

const birthdayConfig = {
  // 1. SISTER'S NAME & TITLE
  sisterName: "Bhuvana",
  nickname: "My Dear Bhuvana ❤️",
  
  // 2. BIRTHDAY DATE (YYYY-MM-DD)
  // Date of birth: 19/08/2004
  // The countdown will automatically calculate days, hours, minutes & seconds to this special date!
  birthdayDate: "2004-08-19",
  birthDateFormatted: "19/08/2004",
  
  // 3. BACKGROUND MUSIC CONFIGURATION
  // Song: Aariro (D:\birthday\music\Aariro.mp3)
  music: "music/Aariro.mp3",

  // 4. BIRTHDAY SURPRISE VIDEO PATH
  // Place your video file inside /video/ folder as 'bhuvi_video.mp4'
  video: "video/bhuvi_video.mp4",
  
  // 5. MEMORY PHOTOS & CAPTIONS
  photos: [
    {
      src: "images/bhuvi_1.png",
      title: "You The Good Heart Person ❤️",
      desc: "A pure and golden heart that always radiates kindness and warmth"
    },
    {
      src: "images/bhuvi_2.png",
      title: "Your Eye & Smile is Very Cute 😊❤️",
      desc: "That beautiful spark in your eyes and the most adorable smile"
    },
    {
      src: "images/bhuvi_3.png",
      title: "Your Look Very Beautiful ✨❤️",
      desc: "Stunning, elegant and glowing with charm inside and out"
    },
    {
      src: "images/bhuvi_4.png",
      title: "Good Sister For Me 🥰❤️",
      desc: "The greatest sister, best companion, and endless blessing in my life"
    },
    {
      src: "images/bhuvi_5.png",
      title: "May your Dream Come True ✨🤍",
      desc: "Wishing all your biggest dreams, aspirations, and wishes come true"
    },
    {
      src: "images/bhuvi_6.png",
      title: "You Are My Unexpected Gift 🎁❤️",
      desc: "The most precious and unexpected gift that life has ever given to me"
    }
  ],

  // 6. SECRET EASTER EGG
  secretRequiredClicks: 7
};

/* ============================================================================
   WEB AUDIO API SYNTHESIZER & SOUND EFFECTS ENGINE
   (Works completely offline even without external mp3 files!)
   ============================================================================ */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.isSynthPlaying = false;
    this.synthTimer = null;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Play a soft acoustic bell note
  playTone(freq, type = 'sine', duration = 0.4, gainLevel = 0.15) {
    if (!this.ctx) this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(gainLevel, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      console.warn("Audio note error:", e);
    }
  }

  // Melodic Happy Birthday synth chime loop
  startBirthdayMelody() {
    if (this.isSynthPlaying) return;
    this.init();
    this.isSynthPlaying = true;

    // Notes of "Happy Birthday": C4, C4, D4, C4, F4, E4 ...
    const melody = [
      { f: 261.63, d: 0.35, pause: 400 },
      { f: 261.63, d: 0.35, pause: 400 },
      { f: 293.66, d: 0.6,  pause: 600 },
      { f: 261.63, d: 0.6,  pause: 600 },
      { f: 349.23, d: 0.6,  pause: 600 },
      { f: 329.63, d: 1.0,  pause: 1000 },

      { f: 261.63, d: 0.35, pause: 400 },
      { f: 261.63, d: 0.35, pause: 400 },
      { f: 293.66, d: 0.6,  pause: 600 },
      { f: 261.63, d: 0.6,  pause: 600 },
      { f: 392.00, d: 0.6,  pause: 600 },
      { f: 349.23, d: 1.0,  pause: 1000 },

      { f: 261.63, d: 0.35, pause: 400 },
      { f: 261.63, d: 0.35, pause: 400 },
      { f: 523.25, d: 0.6,  pause: 600 },
      { f: 440.00, d: 0.6,  pause: 600 },
      { f: 349.23, d: 0.6,  pause: 600 },
      { f: 329.63, d: 0.6,  pause: 600 },
      { f: 293.66, d: 1.0,  pause: 1000 },

      { f: 466.16, d: 0.35, pause: 400 },
      { f: 466.16, d: 0.35, pause: 400 },
      { f: 440.00, d: 0.6,  pause: 600 },
      { f: 349.23, d: 0.6,  pause: 600 },
      { f: 392.00, d: 0.6,  pause: 600 },
      { f: 349.23, d: 1.2,  pause: 1600 },
    ];

    let noteIndex = 0;
    const playNext = () => {
      if (!this.isSynthPlaying) return;
      const note = melody[noteIndex];
      this.playTone(note.f, 'triangle', note.d, 0.08);
      noteIndex = (noteIndex + 1) % melody.length;
      this.synthTimer = setTimeout(playNext, note.pause);
    };

    playNext();
  }

  stopBirthdayMelody() {
    this.isSynthPlaying = false;
    if (this.synthTimer) {
      clearTimeout(this.synthTimer);
      this.synthTimer = null;
    }
  }

  // Interactive FX: Candle Blow Whoosh
  playCandleBlow() {
    if (!this.ctx) this.init();
    if (!this.ctx) return;
    try {
      const bufferSize = this.ctx.sampleRate * 0.5;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
      }
      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, this.ctx.currentTime);
      filter.frequency.linearRampToValueAtTime(150, this.ctx.currentTime + 0.5);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.25, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.5);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      whiteNoise.start();
    } catch (e) {}
  }

  // Interactive FX: Sparkle / Pop
  playPop() {
    this.playTone(587.33, 'sine', 0.15, 0.12);
    setTimeout(() => this.playTone(880.00, 'sine', 0.25, 0.1), 80);
  }

  // Interactive FX: Grand Fanfare
  playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, i) => {
      setTimeout(() => {
        this.playTone(freq, 'triangle', 0.4, 0.15);
      }, i * 140);
    });
  }
}

const soundEngine = new SoundEngine();

/* ============================================================================
   MAIN APP CONTROLLER
   ============================================================================ */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 2. Dynamic Sister Name Injection
  applySisterName();

  // 3. Opening Curtain & Entrance Trigger
  initOpeningCurtain();

  // 4. Audio Player Controller
  initAudioPlayer();

  // 5. Interactive Birthday Cake (Make a Wish)
  initInteractiveCake();

  // 6. Surprise Gift Box Unboxing
  initSurpriseGift();

  // 7. Sister Photo Gallery & Fullscreen Lightbox
  initPhotoGallery();

  // 8. Birthday Video Player Section
  initBirthdayVideo();

  // 9. Birthday Countdown Timer
  initCountdownTimer();

  // 10. Extra WOW: 7-Clicks Secret Unlock
  initSecretEasterEgg();

  // 11. Ambient Particle Background Canvas
  initAmbientParticles();

  // 12. Grand Finale Fireworks Canvas
  initFireworksCanvas();

  // 13. Cursor Heart & Sparkle Trail
  initCursorTrail();

  // 14. Mobile Navigation & Scroll Spy
  initNavigation();

  // 15. Heart Burst on Love Letter
  initLetterLoveBurst();
});

/* ============================================================================
   DYNAMIC NAME INJECTION
   ============================================================================ */
function applySisterName() {
  const name = birthdayConfig.sisterName || "Bhuvana";
  document.querySelectorAll(".dynamic-sister-name").forEach(el => {
    el.textContent = name;
  });
  
  const openingHeading = document.getElementById("openingHeading");
  if (openingHeading) {
    openingHeading.innerHTML = `Hey ${name} <span class="heart-pulse">❤️</span>`;
  }
}

/* ============================================================================
   OPENING CURTAIN & SURPRISE ENTRANCE
   ============================================================================ */
function initOpeningCurtain() {
  const openingScreen = document.getElementById("openingScreen");
  const btnOpenSurprise = document.getElementById("btnOpenSurprise");

  if (!btnOpenSurprise || !openingScreen) return;

  btnOpenSurprise.addEventListener("click", () => {
    // Sound & Confetti
    soundEngine.init();
    soundEngine.playFanfare();
    launchConfettiBurst(window.innerWidth / 2, window.innerHeight / 2);

    // Audio Autoplay on Interaction
    toggleMusic(true);

    // Hide Curtain smoothly
    openingScreen.classList.add("hidden");

    // Launch multi-burst celebration
    setTimeout(() => {
      launchSideCannons();
    }, 400);
  });
}

/* ============================================================================
   AUDIO PLAYER (BHUVANA BIRTHDAY BGM)
   ============================================================================ */
let isMusicPlaying = false;
const bgAudio = document.getElementById("bgAudio");
const navMusicToggle = document.getElementById("navMusicToggle");
const btnFloatingMusic = document.getElementById("btnFloatingMusic");
const musicLabel = document.getElementById("musicLabel");
const tooltipStatus = document.getElementById("tooltipStatus");

function initAudioPlayer() {
  if (bgAudio) {
    const musicPath = birthdayConfig.music || "music/Aariro.mp3";
    bgAudio.src = musicPath;
    bgAudio.loop = true;
    bgAudio.volume = 0.35; // Comfortable volume (not too loud)

    // Handle relative path fallback if needed
    bgAudio.addEventListener("error", () => {
      if (bgAudio.src && !bgAudio.src.endsWith("music/Aariro.mp3") && !bgAudio.dataset.triedRelative) {
        bgAudio.dataset.triedRelative = "true";
        bgAudio.src = "music/Aariro.mp3";
        return;
      }
      console.log("Audio player initialized: music/Aariro.mp3");
    });
  }

  if (navMusicToggle) {
    navMusicToggle.addEventListener("click", () => toggleMusic());
  }

  if (btnFloatingMusic) {
    btnFloatingMusic.addEventListener("click", () => toggleMusic());
  }

  // Autoplay on first user interaction anywhere on the birthday experience
  initAutoplayOnInteraction();
}

function initAutoplayOnInteraction() {
  const startAudioOnFirstInteraction = () => {
    if (!isMusicPlaying) {
      toggleMusic(true);
    }
  };

  document.addEventListener("click", startAudioOnFirstInteraction, { once: true });
  document.addEventListener("keydown", startAudioOnFirstInteraction, { once: true });
  document.addEventListener("touchstart", startAudioOnFirstInteraction, { once: true, passive: true });
}

function toggleMusic(forcePlay = null) {
  soundEngine.init();
  const shouldPlay = forcePlay !== null ? forcePlay : !isMusicPlaying;

  if (shouldPlay) {
    isMusicPlaying = true;
    if (navMusicToggle) {
      navMusicToggle.classList.remove("paused");
      navMusicToggle.setAttribute("title", "Music ON (Click to Pause)");
    }
    if (btnFloatingMusic) {
      btnFloatingMusic.classList.remove("paused");
      btnFloatingMusic.setAttribute("title", "Music ON (Click to Pause)");
    }
    if (musicLabel) musicLabel.textContent = "Music ON";
    if (tooltipStatus) tooltipStatus.textContent = "🎵 Music ON";

    // Attempt HTML5 audio play with loop and volume
    if (bgAudio && bgAudio.src) {
      bgAudio.loop = true;
      bgAudio.volume = 0.35;
      const playPromise = bgAudio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // If external MP3 is not yet placed, start soft melody fallback
          soundEngine.startBirthdayMelody();
        });
      }
    } else {
      soundEngine.startBirthdayMelody();
    }
  } else {
    isMusicPlaying = false;
    if (navMusicToggle) {
      navMusicToggle.classList.add("paused");
      navMusicToggle.setAttribute("title", "Music OFF (Click to Play)");
    }
    if (btnFloatingMusic) {
      btnFloatingMusic.classList.add("paused");
      btnFloatingMusic.setAttribute("title", "Music OFF (Click to Play)");
    }
    if (musicLabel) musicLabel.textContent = "Music OFF";
    if (tooltipStatus) tooltipStatus.textContent = "🔇 Music OFF";

    if (bgAudio) bgAudio.pause();
    soundEngine.stopBirthdayMelody();
  }
}

/* ============================================================================
   INTERACTIVE BIRTHDAY CAKE (BLOW CANDLES & MAKE A WISH)
   ============================================================================ */
function initInteractiveCake() {
  const interactiveCake = document.getElementById("interactiveCake");
  const btnBlowCandles = document.getElementById("btnBlowCandles");
  const btnRelightCandles = document.getElementById("btnRelightCandles");
  const wishStatusMessage = document.getElementById("wishStatusMessage");
  const candles = document.querySelectorAll(".candle");

  let isBlown = false;

  const blowCandles = () => {
    if (isBlown) return;
    isBlown = true;

    soundEngine.playCandleBlow();

    candles.forEach((c, idx) => {
      setTimeout(() => {
        c.classList.add("blown");
      }, idx * 120);
    });

    setTimeout(() => {
      soundEngine.playPop();
      launchConfettiBurst(window.innerWidth / 2, window.innerHeight * 0.6);

      if (wishStatusMessage) {
        wishStatusMessage.innerHTML = `🎉 <strong>Wish Made, Bhuvana! 🎉❤️</strong> May every dream of yours turn into reality!`;
        wishStatusMessage.classList.add("wish-celebrate");
      }

      if (btnBlowCandles) btnBlowCandles.classList.add("hidden");
      if (btnRelightCandles) btnRelightCandles.classList.remove("hidden");
    }, 450);
  };

  const relightCandles = () => {
    isBlown = false;
    soundEngine.playPop();

    candles.forEach(c => c.classList.remove("blown"));

    if (wishStatusMessage) {
      wishStatusMessage.innerHTML = `✨ Click the cake or tap the button below to blow the candles! ✨`;
      wishStatusMessage.classList.remove("wish-celebrate");
    }

    if (btnBlowCandles) btnBlowCandles.classList.remove("hidden");
    if (btnRelightCandles) btnRelightCandles.classList.add("hidden");
  };

  if (interactiveCake) interactiveCake.addEventListener("click", blowCandles);
  if (btnBlowCandles) btnBlowCandles.addEventListener("click", blowCandles);
  if (btnRelightCandles) btnRelightCandles.addEventListener("click", relightCandles);
}

/* ============================================================================
   SURPRISE GIFT BOX UNBOXING
   ============================================================================ */
function initSurpriseGift() {
  const giftBoxContainer = document.getElementById("giftBoxContainer");
  const btnOpenGift = document.getElementById("btnOpenGift");
  const btnCloseGift = document.getElementById("btnCloseGift");
  const giftRevealed = document.getElementById("giftRevealed");

  let isOpen = false;

  const openGift = () => {
    if (isOpen) return;
    isOpen = true;

    soundEngine.playFanfare();
    launchSideCannons();

    if (giftBoxContainer) {
      giftBoxContainer.classList.add("opened");
      setTimeout(() => {
        giftBoxContainer.classList.add("hidden");
      }, 500);
    }

    if (giftRevealed) {
      giftRevealed.classList.remove("hidden");
    }

    if (btnOpenGift) btnOpenGift.classList.add("hidden");
    if (btnCloseGift) btnCloseGift.classList.remove("hidden");
  };

  const closeGift = () => {
    isOpen = false;
    soundEngine.playPop();

    if (giftBoxContainer) {
      giftBoxContainer.classList.remove("hidden");
      setTimeout(() => {
        giftBoxContainer.classList.remove("opened");
      }, 50);
    }

    if (giftRevealed) {
      giftRevealed.classList.add("hidden");
    }

    if (btnOpenGift) btnOpenGift.classList.remove("hidden");
    if (btnCloseGift) btnCloseGift.classList.add("hidden");
  };

  if (giftBoxContainer) giftBoxContainer.addEventListener("click", openGift);
  if (btnOpenGift) btnOpenGift.addEventListener("click", openGift);
  if (btnCloseGift) btnCloseGift.addEventListener("click", closeGift);
}

/* ============================================================================
   PHOTO GALLERY & FULLSCREEN LIGHTBOX
   ============================================================================ */
function initPhotoGallery() {
  const galleryGrid = document.getElementById("galleryGrid");
  const photoLightbox = document.getElementById("photoLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxPrevBtn = document.getElementById("lightboxPrevBtn");
  const lightboxNextBtn = document.getElementById("lightboxNextBtn");
  const lightboxHeartBtn = document.getElementById("lightboxHeartBtn");
  const lightboxHeartCount = document.getElementById("lightboxHeartCount");

  let currentPhotoIndex = 0;
  let heartCounters = {};

  const photos = birthdayConfig.photos || [];

  // Populate gallery items if dynamic
  if (galleryGrid && photos.length > 0) {
    galleryGrid.innerHTML = "";
    photos.forEach((photo, idx) => {
      const card = document.createElement("div");
      card.className = "gallery-card glass-card";
      card.dataset.index = idx;
      card.innerHTML = `
        <div class="gallery-img-wrapper">
          <img src="${photo.src}" alt="${photo.title}" class="gallery-img" loading="lazy">
          <div class="gallery-overlay">
            <span class="overlay-icon">🔍</span>
            <span class="overlay-text">View Photo</span>
          </div>
        </div>
        <div class="gallery-info">
          <h4 class="gallery-caption memory-caption">${photo.title}</h4>
          <p class="gallery-date">Cherished Memory #${idx + 1}</p>
        </div>
      `;
      card.addEventListener("click", () => openLightbox(idx));
      galleryGrid.appendChild(card);
    });
  }

  function openLightbox(index) {
    if (!photos[index]) return;
    currentPhotoIndex = index;
    const photo = photos[index];

    if (lightboxImg) lightboxImg.src = photo.src;
    if (lightboxTitle) lightboxTitle.textContent = photo.title;
    if (lightboxDesc) lightboxDesc.textContent = photo.desc || "Special sibling memory with Bhuvana ❤️";

    const hearts = heartCounters[index] || 0;
    if (lightboxHeartCount) lightboxHeartCount.textContent = hearts;

    if (photoLightbox) {
      photoLightbox.classList.add("active");
      photoLightbox.setAttribute("aria-hidden", "false");
    }
    soundEngine.playPop();
  }

  function closeLightbox() {
    if (photoLightbox) {
      photoLightbox.classList.remove("active");
      photoLightbox.setAttribute("aria-hidden", "true");
    }
  }

  function nextPhoto() {
    currentPhotoIndex = (currentPhotoIndex + 1) % photos.length;
    openLightbox(currentPhotoIndex);
  }

  function prevPhoto() {
    currentPhotoIndex = (currentPhotoIndex - 1 + photos.length) % photos.length;
    openLightbox(currentPhotoIndex);
  }

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
  if (lightboxNextBtn) lightboxNextBtn.addEventListener("click", nextPhoto);
  if (lightboxPrevBtn) lightboxPrevBtn.addEventListener("click", prevPhoto);

  if (lightboxHeartBtn) {
    lightboxHeartBtn.addEventListener("click", () => {
      heartCounters[currentPhotoIndex] = (heartCounters[currentPhotoIndex] || 0) + 1;
      if (lightboxHeartCount) lightboxHeartCount.textContent = heartCounters[currentPhotoIndex];
      soundEngine.playPop();
      spawnFloatingHeart(lightboxHeartBtn);
    });
  }

  // Keyboard navigation
  window.addEventListener("keydown", (e) => {
    if (!photoLightbox || !photoLightbox.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") nextPhoto();
    if (e.key === "ArrowLeft") prevPhoto();
  });
}

function spawnFloatingHeart(targetEl) {
  const rect = targetEl.getBoundingClientRect();
  const heart = document.createElement("div");
  heart.textContent = "💖";
  heart.style.position = "fixed";
  heart.style.left = `${rect.left + rect.width / 2}px`;
  heart.style.top = `${rect.top}px`;
  heart.style.fontSize = "24px";
  heart.style.pointerEvents = "none";
  heart.style.zIndex = "100000";
  heart.style.transition = "all 1s ease-out";
  document.body.appendChild(heart);

  requestAnimationFrame(() => {
    heart.style.transform = `translate(${(Math.random() - 0.5) * 80}px, -90px) scale(1.4)`;
    heart.style.opacity = "0";
  });

  setTimeout(() => heart.remove(), 1000);
}

/* ============================================================================
   BIRTHDAY VIDEO SECTION CONTROLLER
   ============================================================================ */
function initBirthdayVideo() {
  const video = document.getElementById("birthdayVideo");
  const videoOverlay = document.getElementById("videoOverlay");
  const btnPlayVideo = document.getElementById("btnPlayVideo");
  const videoCelebration = document.getElementById("videoCelebration");
  const btnContinueSurprise = document.getElementById("btnContinueSurprise");
  const videoFallback = document.getElementById("videoFallback");
  const videoWrapper = document.getElementById("videoWrapper");

  if (!video) return;

  // Handle Play Overlay Button Click
  if (btnPlayVideo) {
    btnPlayVideo.addEventListener("click", () => {
      soundEngine.init();
      soundEngine.playPop();
      spawnFloatingHeart(btnPlayVideo);
      launchConfettiBurst(window.innerWidth / 2, window.innerHeight * 0.6);

      if (videoOverlay) {
        videoOverlay.classList.add("hidden");
      }

      video.play().catch(err => {
        console.warn("Video play error (fallback shown):", err);
      });
    });
  }

  // Handle direct video play event
  video.addEventListener("play", () => {
    if (videoOverlay) {
      videoOverlay.classList.add("hidden");
    }
  });

  // Handle Video Finish / End Celebration
  video.addEventListener("ended", () => {
    soundEngine.playFanfare();
    launchSideCannons();
    launchConfettiBurst(window.innerWidth / 2, window.innerHeight / 2);

    for (let i = 0; i < 6; i++) {
      setTimeout(() => {
        if (videoCelebration) {
          spawnFloatingHeart(videoCelebration);
        }
      }, i * 150);
    }

    if (videoCelebration) {
      videoCelebration.classList.remove("hidden");
      videoCelebration.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });

  // Handle Video Continue Button Click
  if (btnContinueSurprise) {
    btnContinueSurprise.addEventListener("click", (e) => {
      e.preventDefault();
      soundEngine.playPop();
      launchConfettiBurst(window.innerWidth / 2, window.innerHeight * 0.8);
      const nextSection = document.getElementById("timeline") || document.getElementById("reasons");
      if (nextSection) {
        nextSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  // Handle Video Error / File Not Found Fallback
  video.addEventListener("error", () => {
    if (videoFallback) {
      videoFallback.classList.remove("hidden");
    }
    if (videoOverlay) {
      videoOverlay.classList.add("hidden");
    }
  });

  // Handle Source element error
  const sources = video.querySelectorAll("source");
  sources.forEach(sourceEl => {
    sourceEl.addEventListener("error", () => {
      setTimeout(() => {
        if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE || video.error) {
          if (videoFallback) videoFallback.classList.remove("hidden");
          if (videoOverlay) videoOverlay.classList.add("hidden");
        }
      }, 500);
    });
  });
}

/* ============================================================================
   COUNTDOWN TIMER (Smart Upcoming Birthday Calculation)
   ============================================================================ */
function initCountdownTimer() {
  const countDays = document.getElementById("countDays");
  const countHours = document.getElementById("countHours");
  const countMinutes = document.getElementById("countMinutes");
  const countSeconds = document.getElementById("countSeconds");
  const birthdayTodayBanner = document.getElementById("birthdayTodayBanner");

  function updateTimer() {
    const now = new Date();
    const currentYear = now.getFullYear();

    // Parse month & day from configuration (e.g. "2004-08-19" -> August 19)
    let birthMonth = 7; // August (0-indexed)
    let birthDay = 19;

    if (birthdayConfig.birthdayDate) {
      const parts = birthdayConfig.birthdayDate.split("-");
      if (parts.length === 3) {
        birthMonth = parseInt(parts[1], 10) - 1;
        birthDay = parseInt(parts[2], 10);
      }
    }

    // Check if today is the birthday (matching month & day)
    const isToday = (now.getMonth() === birthMonth && now.getDate() === birthDay);

    if (isToday) {
      if (birthdayTodayBanner) {
        birthdayTodayBanner.innerHTML = `🎉 💖 TODAY IS THE DAY! HAPPY BIRTHDAY, BHUVANA! 💖 🎉`;
        birthdayTodayBanner.classList.remove("hidden");
      }
      if (countDays) countDays.textContent = "00";
      if (countHours) countHours.textContent = "00";
      if (countMinutes) countMinutes.textContent = "00";
      if (countSeconds) countSeconds.textContent = "00";
      return;
    }

    // Target the next upcoming birthday date
    let targetDate = new Date(currentYear, birthMonth, birthDay, 0, 0, 0, 0);
    if (now > targetDate) {
      targetDate = new Date(currentYear + 1, birthMonth, birthDay, 0, 0, 0, 0);
    }

    if (birthdayTodayBanner) birthdayTodayBanner.classList.add("hidden");

    const diff = targetDate - now;
    const d = Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
    const h = Math.max(0, Math.floor((diff / (1000 * 60 * 60)) % 24));
    const m = Math.max(0, Math.floor((diff / (1000 * 60)) % 60));
    const s = Math.max(0, Math.floor((diff / 1000) % 60));

    if (countDays) countDays.textContent = String(d).padStart(2, "0");
    if (countHours) countHours.textContent = String(h).padStart(2, "0");
    if (countMinutes) countMinutes.textContent = String(m).padStart(2, "0");
    if (countSeconds) countSeconds.textContent = String(s).padStart(2, "0");
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

/* ============================================================================
   EXTRA WOW: 7-CLICKS SECRET UNLOCK
   ============================================================================ */
function initSecretEasterEgg() {
  const trigger = document.getElementById("navSecretTrigger");
  const secretBadge = document.getElementById("secretCounterBadge");
  const secretModal = document.getElementById("secretModal");
  const secretCloseBtn = document.getElementById("secretCloseBtn");
  const secretModalBackdrop = document.getElementById("secretModalBackdrop");
  const btnSecretClaim = document.getElementById("btnSecretClaim");

  let clickCount = 0;
  const targetClicks = birthdayConfig.secretRequiredClicks || 7;

  if (!trigger) return;

  trigger.addEventListener("click", () => {
    clickCount++;
    soundEngine.playPop();

    if (secretBadge) {
      secretBadge.classList.add("clicked");
      secretBadge.textContent = `${clickCount}/${targetClicks} ❤️`;
      setTimeout(() => secretBadge.classList.remove("clicked"), 300);
    }

    if (clickCount >= targetClicks) {
      clickCount = 0;
      if (secretBadge) secretBadge.textContent = "❤️";
      unlockSecretModal();
    }
  });

  function unlockSecretModal() {
    soundEngine.playFanfare();
    launchConfettiBurst(window.innerWidth / 2, window.innerHeight / 2);
    launchSideCannons();

    if (secretModal) {
      secretModal.classList.add("active");
      secretModal.setAttribute("aria-hidden", "false");
    }
  }

  function closeSecretModal() {
    if (secretModal) {
      secretModal.classList.remove("active");
      secretModal.setAttribute("aria-hidden", "true");
    }
  }

  if (secretCloseBtn) secretCloseBtn.addEventListener("click", closeSecretModal);
  if (secretModalBackdrop) secretModalBackdrop.addEventListener("click", closeSecretModal);
  if (btnSecretClaim) {
    btnSecretClaim.addEventListener("click", () => {
      launchSideCannons();
      soundEngine.playFanfare();
      closeSecretModal();
    });
  }
}

/* ============================================================================
   CONFETTI CANNON ENGINE
   ============================================================================ */
function launchConfettiBurst(x, y) {
  if (window.confetti) {
    window.confetti({
      particleCount: 80,
      spread: 70,
      origin: { x: x / window.innerWidth, y: y / window.innerHeight },
      colors: ['#ff6584', '#ffd166', '#845ec2', '#ff85a2', '#ffffff']
    });
  }
}

function launchSideCannons() {
  if (!window.confetti) return;
  const count = 120;
  const defaults = { origin: { y: 0.7 }, colors: ['#ff6584', '#ffd166', '#845ec2', '#ffffff'] };

  window.confetti({
    ...defaults,
    particleCount: count / 2,
    angle: 60,
    spread: 60,
    origin: { x: 0 }
  });
  window.confetti({
    ...defaults,
    particleCount: count / 2,
    angle: 120,
    spread: 60,
    origin: { x: 1 }
  });
}

/* ============================================================================
   AMBIENT BACKGROUND PARTICLE CANVAS (FLOATING HEARTS & BOKEH)
   ============================================================================ */
function initAmbientParticles() {
  const canvas = document.getElementById("ambientCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const numParticles = 35;

  for (let i = 0; i < numParticles; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 4 + 2,
      speedY: -(Math.random() * 0.6 + 0.2),
      speedX: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.6 + 0.2,
      isHeart: Math.random() > 0.65,
      color: ['#ff85a2', '#dcd6f7', '#ffd166', '#ffffff'][Math.floor(Math.random() * 4)]
    });
  }

  function drawHeart(ctx, x, y, size, color, opacity) {
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.fillStyle = color;
    ctx.translate(x, y);
    ctx.scale(size / 15, size / 15);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-10, -10, -20, 5, 0, 20);
    ctx.bezierCurveTo(20, 5, 10, -10, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      p.y += p.speedY;
      p.x += p.speedX;

      if (p.y < -20) {
        p.y = height + 20;
        p.x = Math.random() * width;
      }
      if (p.x < -20) p.x = width + 20;
      if (p.x > width + 20) p.x = -20;

      if (p.isHeart) {
        drawHeart(ctx, p.x, p.y, p.size * 2, p.color, p.opacity);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
      }
    });

    requestAnimationFrame(animate);
  }

  animate();
}

/* ============================================================================
   GRAND FINALE FIREWORKS CANVAS
   ============================================================================ */
function initFireworksCanvas() {
  const canvas = document.getElementById("fireworksCanvas");
  const btnGrandConfetti = document.getElementById("btnGrandConfetti");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width = (canvas.width = canvas.offsetWidth);
  let height = (canvas.height = canvas.offsetHeight);

  window.addEventListener("resize", () => {
    if (canvas.offsetWidth > 0 && canvas.offsetHeight > 0) {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    }
  });

  const fireworks = [];
  const colors = ['#ff6584', '#ffd166', '#845ec2', '#00f2fe', '#4facfe', '#ff758c'];

  class Particle {
    constructor(x, y, color) {
      this.x = x;
      this.y = y;
      this.color = color;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 4 + 1.5;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.alpha = 1;
      this.decay = Math.random() * 0.02 + 0.015;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vy += 0.05; // gravity
      this.alpha -= this.decay;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.alpha);
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function launchFirework() {
    const x = Math.random() * (width - 100) + 50;
    const y = Math.random() * (height * 0.5) + 60;
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 45; i++) {
      fireworks.push(new Particle(x, y, color));
    }
  }

  function loop() {
    ctx.clearRect(0, 0, width, height);

    for (let i = fireworks.length - 1; i >= 0; i--) {
      fireworks[i].update();
      fireworks[i].draw();
      if (fireworks[i].alpha <= 0) {
        fireworks.splice(i, 1);
      }
    }

    requestAnimationFrame(loop);
  }

  loop();

  // Auto fire periodic bursts on finale section
  setInterval(() => {
    const finaleSec = document.getElementById("finale");
    if (finaleSec) {
      const rect = finaleSec.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        launchFirework();
      }
    }
  }, 1400);

  if (btnGrandConfetti) {
    btnGrandConfetti.addEventListener("click", () => {
      soundEngine.playFanfare();
      launchSideCannons();
      for (let i = 0; i < 6; i++) {
        setTimeout(launchFirework, i * 200);
      }
    });
  }
}

/* ============================================================================
   CURSOR SPARKLE & HEART TRAIL
   ============================================================================ */
function initCursorTrail() {
  const container = document.getElementById("cursorTrail");
  if (!container) return;

  let throttle = 0;
  const symbols = ["✨", "💖", "🌸", "⭐", "💕"];

  window.addEventListener("pointermove", (e) => {
    throttle++;
    if (throttle % 4 !== 0) return;

    const sparkle = document.createElement("span");
    sparkle.className = "cursor-sparkle";
    sparkle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    sparkle.style.left = `${e.clientX}px`;
    sparkle.style.top = `${e.clientY}px`;

    container.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 800);
  });
}

/* ============================================================================
   NAVIGATION & SCROLL SPY
   ============================================================================ */
function initNavigation() {
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const drawerCloseBtn = document.getElementById("drawerCloseBtn");
  const mobileLinks = document.querySelectorAll(".mobile-link");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  if (hamburgerBtn && mobileDrawer) {
    hamburgerBtn.addEventListener("click", () => {
      mobileDrawer.classList.toggle("open");
    });
  }

  if (drawerCloseBtn && mobileDrawer) {
    drawerCloseBtn.addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
    });
  }

  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (mobileDrawer) mobileDrawer.classList.remove("open");
    });
  });

  // Active Link on Scroll Spy
  window.addEventListener("scroll", () => {
    let current = "";
    const scrollPos = window.pageYOffset + 200;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}

/* ============================================================================
   LETTER LOVE BURST BUTTON
   ============================================================================ */
function initLetterLoveBurst() {
  const btnHeartBurst = document.getElementById("btnHeartBurst");
  if (!btnHeartBurst) return;

  btnHeartBurst.addEventListener("click", () => {
    soundEngine.playPop();
    launchSideCannons();
    for (let i = 0; i < 5; i++) {
      setTimeout(() => spawnFloatingHeart(btnHeartBurst), i * 150);
    }
  });
}

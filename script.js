// SDK Init (optional — works without SDK when opened locally)
const defaultConfig = {
  birthday_name: 'Asawari',
  background_color: '#F7F2E8',
  surface_color: '#FFFDF8',
  text_color: '#6B4B3E',
  primary_action: '#E9A209',
  secondary_action: '#F7DCE4',
  font_family: 'Playfair Display',
  font_size: 16
};

if (window.elementSdk && typeof window.elementSdk.init === 'function') {
  window.elementSdk.init({
    defaultConfig,
    onConfigChange: async (config) => {
      const name = config.birthday_name || defaultConfig.birthday_name;
      const nameEl = document.getElementById('name-display');
      if (nameEl) nameEl.textContent = name;
    },
    mapToCapabilities: (config) => ({
      recolorables: [
        { get: () => config.background_color || defaultConfig.background_color, set: (v) => { config.background_color = v; window.elementSdk.setConfig({ background_color: v }); } },
        { get: () => config.surface_color || defaultConfig.surface_color, set: (v) => { config.surface_color = v; window.elementSdk.setConfig({ surface_color: v }); } },
        { get: () => config.text_color || defaultConfig.text_color, set: (v) => { config.text_color = v; window.elementSdk.setConfig({ text_color: v }); } },
        { get: () => config.primary_action || defaultConfig.primary_action, set: (v) => { config.primary_action = v; window.elementSdk.setConfig({ primary_action: v }); } },
        { get: () => config.secondary_action || defaultConfig.secondary_action, set: (v) => { config.secondary_action = v; window.elementSdk.setConfig({ secondary_action: v }); } }
      ],
      borderables: [],
      fontEditable: { get: () => config.font_family || defaultConfig.font_family, set: (v) => { config.font_family = v; window.elementSdk.setConfig({ font_family: v }); } },
      fontSizeable: { get: () => config.font_size || defaultConfig.font_size, set: (v) => { config.font_size = v; window.elementSdk.setConfig({ font_size: v }); } }
    }),
    mapToEditPanelValues: (config) => new Map([
      ['birthday_name', config.birthday_name || defaultConfig.birthday_name]
    ])
  });
}

// Image paths — add your photos to these folders
const IMAGES = {
  mainBackground: 'assets/backgrounds/main-background.jpg',
  main: 'images/main/asawari-main.jpg',
  welcomeBg: 'images/main/welcome-bg.jpg',
  memories: [
    'images/memories/memory-1.jpg',
    'images/memories/memory-2.jpg',
    'images/memories/memory-3.jpg',
    'images/memories/memory-4.jpg',
    'images/memories/memory-5.jpg'
  ],
  letterBg: 'images/letter/letter-bg.jpg',
  finalBg: 'images/final/final-bg.jpg',
  loadingGif: 'images/gifs/loading.gif',
  questionGif: 'images/gifs/question.gif',
  celebrationGif: 'images/gifs/celebration.gif',
  backgroundMusic: 'assets/music/background-music.mp3',
  celebrationSound: 'assets/sounds/celebration.mp3'
};

// Background music
const MUSIC_VOLUME = 0.45;
let musicStarted = false;
let musicAvailable = true;

function initBackgroundMusic() {
  const audio = document.getElementById('bg-music');
  const btn = document.getElementById('music-toggle');
  if (!audio) return;

  audio.volume = MUSIC_VOLUME;

  audio.addEventListener('error', () => {
    musicAvailable = false;
    if (btn) btn.classList.remove('visible');
  });

  if (btn) btn.addEventListener('click', toggleBackgroundMusic);
}

function startBackgroundMusic() {
  if (!musicAvailable || musicStarted) return;
  const audio = document.getElementById('bg-music');
  const btn = document.getElementById('music-toggle');
  if (!audio) return;

  musicStarted = true;
  audio.play()
    .then(() => {
      if (btn) btn.classList.add('visible');
      updateMusicButton(true);
    })
    .catch(() => {
      musicAvailable = false;
      musicStarted = false;
      if (btn) btn.classList.remove('visible');
    });
}

function toggleBackgroundMusic() {
  if (!musicStarted || !musicAvailable) return;
  const audio = document.getElementById('bg-music');
  if (!audio) return;

  if (audio.paused) {
    audio.play()
      .then(() => updateMusicButton(true))
      .catch(() => {});
  } else {
    audio.pause();
    updateMusicButton(false);
  }
}

function updateMusicButton(playing) {
  const btn = document.getElementById('music-toggle');
  if (btn) btn.textContent = playing ? '🔊' : '🎵';
}

function openSurprise() {
  preloadCelebrationAssets();
  startBackgroundMusic();
  goToPage(1);
}

// State
let currentPage = -1;
const flipQuotes = [
  "You are my sunflower in field of roses unique, radiant, and impossible to look away from.",
  "May this new year bring you endless joy, love, and all the dreams your heart desires! .",
  "You have the kind of smile people remember.",
  "If I could give you one thing,it would be seeing yourself through my eyes.",
  "May your smile never lose the light that makes ordinary moments beautiful 🌻 ."
];
let flipIndex = 0; 
let flipFlipped = false;

const petalQuotes = [
  "You are that exact feeling of looking out the window on a rainy evening—completely peaceful, effortlessly beautiful, and a melody I never want to skip.",
  "You don't just brighten my day you make the whole world feel warmer.",
  "Butterflies make people stop and smile for a second. Exactly You make me smile without even realizing it 🦋 .",
  "You have the kind of smile people remember.",
  "I used to admire sunsets, until I realized the way your eyes soften was even more beautiful ✨.",
  "You make my world brighter simply by being in it,Thank you for being exactly who you are."
];
let petalIndex = 0;
let petalTurning = false;
let envelopeOpened = false;

const yesMsgs = ["Are you sureeee? 🥺", "Give me one tiny chance 😌", "Wrong button 😌", "Try the other plz 💛", "Nope!The sunflower disagrees🌼"];
let yesCount = 0;

function goToPage(n) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById('page-' + n);
  if (page) page.classList.add('active');
  currentPage = n;
  if (n === 1) initCake();
  if (n === 2) initFlip();
  if (n === 3) initPetals();
  if (n === 5) initBalloons();
  if (n === 6) initLetter();
}

// Loading
setTimeout(() => {
  const ls = document.getElementById('loading-screen');
  ls.style.opacity = '0';
  setTimeout(() => { ls.style.display = 'none'; goToPage(0); }, 800);
}, 3500);

// Petals
function createPetals() {
  const c = document.getElementById('petals-container');
  for (let i = 0; i < 12; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (8 + Math.random() * 8) + 's';
    p.style.animationDelay = Math.random() * 10 + 's';
    p.style.width = (12 + Math.random() * 14) + 'px';
    p.style.height = (12 + Math.random() * 14) + 'px';
    c.appendChild(p);
  }
}
createPetals();
createFloatingHearts();

function createFloatingHearts() {
  const container = document.getElementById('floating-hearts');
  if (!container) return;
  container.innerHTML = '';
  for (let i = 0; i < 15; i++) {
    spawnSingleHeart();
  }
}

function spawnSingleHeart() {
  const container = document.getElementById('floating-hearts');
  if (!container) return;
  
  const heart = document.createElement('div');
  const isSparkle = Math.random() > 0.72;
  
  heart.className = 'float-heart';
  heart.textContent = isSparkle ? '✨' : '♥';
  if (isSparkle) {
    heart.style.color = '#F9D97B';
  }
  
  heart.style.left = Math.random() * 92 + 4 + '%';
  heart.style.top = Math.random() * 88 + 4 + '%';
  
  const size = isSparkle ? (14 + Math.random() * 16) : (18 + Math.random() * 26);
  heart.style.fontSize = size + 'px';
  
  // Custom variables for floatSway animation (parallax speeds)
  const dur = 8 + Math.random() * 10;
  const delay = -Math.random() * dur;
  
  heart.style.setProperty('--float-dur', dur + 's');
  heart.style.setProperty('--float-delay', delay + 's');
  
  const rotStart = (Math.random() - 0.5) * 40;
  const rotMid   = rotStart + (Math.random() > 0.5 ? 20 : -20) + (Math.random() - 0.5) * 15;
  const rotEnd   = rotStart + (Math.random() - 0.5) * 20;
  
  heart.style.setProperty('--rot-start', rotStart + 'deg');
  heart.style.setProperty('--rot-mid', rotMid + 'deg');
  heart.style.setProperty('--rot-end', rotEnd + 'deg');
  
  heart.style.setProperty('--sway-x', ((Math.random() - 0.5) * 35) + 'px');
  heart.style.setProperty('--sway-y', (-(15 + Math.random() * 25)) + 'px');
  
  heart.style.setProperty('--scale-mid', (1.02 + Math.random() * 0.06));
  
  const opLow  = isSparkle ? 0.08 : 0.05;
  const opHigh = isSparkle ? 0.22 : 0.12;
  heart.style.setProperty('--op-low', opLow);
  heart.style.setProperty('--op-high', opHigh);
  
  // Attach event listener for tapping
  heart.addEventListener('click', (e) => {
    e.stopPropagation();
    tapHeart(heart);
  });
  
  // Touch support
  heart.addEventListener('touchstart', (e) => {
    e.stopPropagation();
    tapHeart(heart);
  }, { passive: true });
  
  container.appendChild(heart);
}

function tapHeart(heartEl) {
  if (heartEl.classList.contains('popping')) return;
  heartEl.classList.add('popping');

  // Play a soft high-pitched pop tone
  playTinyHeartPop();

  // Get coordinates
  const rect = heartEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  // Spawn sparkles
  spawnHeartSparkles(cx, cy);

  // Animate the element out
  heartEl.style.transition = 'transform 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.25s';
  heartEl.style.transform = 'scale(1.6)';
  heartEl.style.opacity = '0';
  heartEl.style.pointerEvents = 'none';

  setTimeout(() => {
    heartEl.remove();
    // Spawn a replacement heart after a delay to keep background populated
    setTimeout(spawnSingleHeart, 2000);
  }, 250);
}

function playTinyHeartPop() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.12);
    setTimeout(() => ctx.close(), 200);
  } catch (e) {}
}

function spawnHeartSparkles(cx, cy) {
  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9600;overflow:hidden;';
  document.body.appendChild(overlay);

  const SPARKLE_CHARS = ['✨', '✧', '✦', '🌸'];
  for (let i = 0; i < 6; i++) {
    const el = document.createElement('div');
    el.textContent = SPARKLE_CHARS[i % SPARKLE_CHARS.length];
    
    const angle = (Math.PI * 2 * i / 6) + Math.random() * 0.4;
    const dist  = 20 + Math.random() * 40;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist;
    const size = 12 + Math.random() * 8;
    
    el.style.cssText = [
      `position:absolute`,
      `left:${cx}px`,
      `top:${cy}px`,
      `font-size:${size}px`,
      `transform: translate(-50%, -50%) translate(0, 0) scale(0.6)`,
      `opacity:0.9`,
      `transition: transform 0.45s cubic-bezier(0.165, 0.84, 0.44, 1), opacity 0.45s`,
      `pointer-events:none`,
      `user-select:none`
    ].join(';');
    
    overlay.appendChild(el);
    
    requestAnimationFrame(() => {
      el.style.transform = `translate(-50%, -50%) translate(${tx}px, ${ty}px) scale(1.1) rotate(${Math.random()*60}deg)`;
      el.style.opacity = '0';
    });
  }
  
  setTimeout(() => overlay.remove(), 600);
}

// Cake — lightweight celebration (CSS transforms, pre-pooled petals)
const SHOWER_PETAL_COUNT = 32;
const SHOWER_COLORS = ['#FF6EA9', '#F8E9F1', '#FCEEF2', '#D07B98', '#FFF5F8', '#F4E7F9'];
let candleBlown = false;
let showerReady = false;

function preloadCelebrationAssets() {
  const shower = document.getElementById('celebration-shower');
  if (shower && !showerReady) {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < SHOWER_PETAL_COUNT; i++) {
      const p = document.createElement('div');
      p.className = 'shower-petal';
      fragment.appendChild(p);
    }
    shower.appendChild(fragment);
    showerReady = true;
  }

  const sound = document.getElementById('celebration-sound');
  if (sound) sound.load();

  const preloadImg = new Image();
  preloadImg.src = IMAGES.letterBg;
}

function resetCelebrationShower() {
  const shower = document.getElementById('celebration-shower');
  if (!shower) return;
  shower.classList.remove('active');
  shower.querySelectorAll('.shower-petal').forEach((p) => {
    p.style.animation = 'none';
  });
}

function initCake() {
  candleBlown = false;
  const flame = document.getElementById('flame');
  const candle = document.getElementById('candle');
  const glow = document.getElementById('cake-glow');
  if (flame) {
    flame.textContent = '🔥';
    flame.classList.remove('out');
    flame.style.opacity = '1';
    flame.style.transform = '';
  }
  if (glow) glow.classList.remove('active');
  resetCelebrationShower();
  document.getElementById('cake-instruction').textContent = 'Tap the candle to blow it out 🌬️';
  document.getElementById('cake-btn').style.display = 'none';

  const newCandle = candle.cloneNode(true);
  candle.parentNode.replaceChild(newCandle, candle);
  newCandle.addEventListener('click', blowCandle);
}

function blowCandle() {
  if (candleBlown) return;
  const flame = document.getElementById('flame');
  if (!flame || flame.classList.contains('out')) return;

  candleBlown = true;

  // Step 1: natural flicker then blow — CSS handles the flicker animation
  // already running; just add .out to trigger the flameBlow keyframe
  setTimeout(() => {
    flame.classList.add('out');
    document.getElementById('cake-instruction').textContent = 'You did it! 🎉';
  }, 320);

  // Step 2: warm amber glow blooms around cake
  setTimeout(() => {
    document.getElementById('cake-glow')?.classList.add('active');
  }, 520);

  // Step 3: elegant drift shower + sound
  setTimeout(() => {
    playCelebrationSound();
    startElegantShower();
  }, 1000);
}

function playCelebrationSound() {
  const sound = document.getElementById('celebration-sound');
  if (!sound) return;
  sound.volume = 0.4;
  sound.currentTime = 0;
  sound.play().catch(() => {});
}

/* ── Elegant cross-screen drift shower (candle blow) ── */
/* Uses a dedicated fixed overlay so it never conflicts with the cursor-trail canvas */
function startElegantShower() {
  const DRIFT_COLORS = ['#F9D97B', '#FFE08A', '#FFDFA0', '#FFC7D8', '#FFEEF4', '#FFF5F8', '#F8E9F1'];
  const EMOJIS       = ['🌻', '💐', '✨'];
  const DRIFT_COUNT  = 22;
  const TOTAL_MS     = 2400;   // how long before navigating
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  // Inject a one-off @keyframes rule for the shower drift
  const KF_ID = '__elegantDrift';
  if (!document.getElementById(KF_ID)) {
    const s = document.createElement('style');
    s.id = KF_ID;
    s.textContent = `
      @keyframes elegantDrift {
        0%   { opacity:0;   transform: translate(var(--ex,0px), 0px) rotate(0deg) scale(.7); }
        8%   { opacity:.9; }
        82%  { opacity:.8; }
        100% { opacity:0;   transform: translate(var(--ex,0px), var(--ey,0px)) rotate(var(--er,0deg)) scale(.85); }
      }`;
    document.head.appendChild(s);
  }

  // Build a lightweight fixed overlay (one div, children are particles)
  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9500;overflow:hidden;';
  document.body.appendChild(overlay);

  for (let i = 0; i < DRIFT_COUNT; i++) {
    const isEmoji = i < 3;
    const el      = document.createElement('div');
    const startX  = vw + 10 + Math.random() * 50;           // off right edge
    const startY  = vh * 0.08 + Math.random() * vh * 0.78;
    const travelX = -(startX + 80 + Math.random() * 80);    // cross to left
    const travelY = (Math.random() - 0.5) * vh * 0.32;      // gentle vertical arc
    const rotDeg  = (Math.random() - 0.5) * 600;
    const delay   = i * 52 + Math.random() * 50;
    const dur     = 1350 + Math.random() * 680;
    const size    = isEmoji ? 24 + Math.random() * 14 : 8 + Math.random() * 12;
    const color   = DRIFT_COLORS[Math.floor(Math.random() * DRIFT_COLORS.length)];

    if (isEmoji) {
      el.textContent = EMOJIS[i % EMOJIS.length];
      el.style.cssText = [
        `position:absolute`,
        `left:${startX}px`,
        `top:${startY}px`,
        `font-size:${size}px`,
        `line-height:1`,
        `will-change:transform,opacity`,
        `animation:elegantDrift ${dur}ms cubic-bezier(.22,1,.36,1) ${delay}ms both`
      ].join(';');
    } else {
      el.style.cssText = [
        `position:absolute`,
        `left:${startX}px`,
        `top:${startY}px`,
        `width:${size}px`,
        `height:${size * 0.55}px`,
        `border-radius:60% 40% 55% 45% / 50% 60% 40% 50%`,
        `background:${color}`,
        `will-change:transform,opacity`,
        `box-shadow:inset 0 1px 2px rgba(255,255,255,.6)`,
        `animation:elegantDrift ${dur}ms cubic-bezier(.22,1,.36,1) ${delay}ms both`
      ].join(';');
    }

    // Set the travel variables
    el.style.setProperty('--ex', travelX + 'px');
    el.style.setProperty('--ey', travelY + 'px');
    el.style.setProperty('--er', rotDeg + 'deg');
    overlay.appendChild(el);
  }

  // Single navigation call — remove overlay and go to next page
  setTimeout(() => {
    overlay.remove();
    // Wait approximately 1 second before showing the birthday surprise overlay
    setTimeout(() => {
      showSurpriseOverlay();
    }, 1000);
  }, TOTAL_MS);
}

// Global cursor / touch particle trail (canvas — smooth on mobile & desktop)
const TRAIL_COLORS = ['#F8E9F1', '#F6E7EC', '#FCEEF2', '#FFF5F8', '#FF6EA9', '#D07B98', '#F4E7F9'];
const TRAIL_EMOJIS = ['🌻', '🌸', '✨'];
const trailParticles = [];
let trailCanvas = null;
let trailCtx = null;
let trailLastX = null;
let trailLastY = null;
let trailLastSpawn = 0;
const TRAIL_MAX = 70;

function initCursorParticles() {
  trailCanvas = document.getElementById('cursor-trail');
  if (!trailCanvas) return;

  trailCtx = trailCanvas.getContext('2d');
  resizeTrailCanvas();
  window.addEventListener('resize', resizeTrailCanvas, { passive: true });

  const onPointer = (x, y, isTouch) => {
    const now = performance.now();
    const interval = isTouch ? 14 : 18;
    if (now - trailLastSpawn < interval) return;
    trailLastSpawn = now;
    spawnTrailParticles(x, y, isTouch ? 2 : 1);
  };

  document.addEventListener('mousemove', (e) => {
    onPointer(e.clientX, e.clientY, false);
  }, { passive: true });

  document.addEventListener('touchstart', (e) => {
    trailLastX = null;
    trailLastY = null;
    const t = e.touches[0];
    if (t) onPointer(t.clientX, t.clientY, true);
  }, { passive: true });

  document.addEventListener('touchmove', (e) => {
    const t = e.touches[0];
    if (t) onPointer(t.clientX, t.clientY, true);
  }, { passive: true });

  document.addEventListener('touchend', () => {
    trailLastX = null;
    trailLastY = null;
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    trailLastX = null;
    trailLastY = null;
  }, { passive: true });

  document.addEventListener('pointerdown', (e) => {
    spawnParticleBurst(e.clientX, e.clientY);
  }, { passive: true });

  requestAnimationFrame(tickTrailParticles);
}

function spawnParticleBurst(x, y) {
  const count = 12 + Math.floor(Math.random() * 6);
  for (let i = 0; i < count; i++) {
    addBurstParticle(x, y);
  }
}

function addBurstParticle(x, y) {
  const roll = Math.random();
  let type = 'dot';

  if (roll > 0.88) type = 'emoji'; // sunflower/sparkle emoji
  else if (roll > 0.72) type = 'sparkle';
  else if (roll > 0.5) type = 'heart';
  else if (roll > 0.3) type = 'petal';

  const angle = Math.random() * Math.PI * 2;
  const speed = 1.2 + Math.random() * 4.0;
  const vx = Math.cos(angle) * speed;
  const vy = Math.sin(angle) * speed;

  trailParticles.push({
    x,
    y,
    vx,
    vy,
    size: type === 'emoji' ? 12 + Math.random() * 6 : 4 + Math.random() * 5,
    rot: Math.random() * 360,
    rotSpeed: (Math.random() - 0.5) * 8,
    born: performance.now(),
    life: 800 + Math.random() * 800,
    type,
    color: TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)],
    emoji: TRAIL_EMOJIS[Math.floor(Math.random() * TRAIL_EMOJIS.length)]
  });

  while (trailParticles.length > TRAIL_MAX) {
    trailParticles.shift();
  }
}

function resizeTrailCanvas() {
  if (!trailCanvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  trailCanvas.width = window.innerWidth * dpr;
  trailCanvas.height = window.innerHeight * dpr;
  trailCanvas.style.width = window.innerWidth + 'px';
  trailCanvas.style.height = window.innerHeight + 'px';
  if (trailCtx) trailCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function spawnTrailParticles(x, y, count) {
  if (trailLastX !== null && trailLastY !== null) {
    const dx = x - trailLastX;
    const dy = y - trailLastY;
    const dist = Math.hypot(dx, dy);
    const steps = Math.min(Math.max(Math.floor(dist / 6), 1), 8);
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      addTrailParticle(trailLastX + dx * t, trailLastY + dy * t);
    }
  }

  for (let i = 0; i < count; i++) {
    addTrailParticle(x + (Math.random() - 0.5) * 4, y + (Math.random() - 0.5) * 4);
  }

  trailLastX = x;
  trailLastY = y;

  while (trailParticles.length > TRAIL_MAX) {
    trailParticles.shift();
  }
}

function addTrailParticle(x, y) {
  const roll = Math.random();
  let type = 'dot';

  if (roll > 0.9) type = 'emoji';
  else if (roll > 0.78) type = 'sparkle';
  else if (roll > 0.62) type = 'heart';
  else if (roll > 0.4) type = 'petal';

  trailParticles.push({
    x,
    y,
    vx: (Math.random() - 0.5) * 0.8,
    vy: -0.4 - Math.random() * 1.2,
    size: type === 'emoji' ? 9 + Math.random() * 5 : 2 + Math.random() * 4,
    rot: Math.random() * 360,
    rotSpeed: (Math.random() - 0.5) * 3,
    born: performance.now(),
    life: 1000 + Math.random() * 900,
    type,
    color: TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)],
    emoji: TRAIL_EMOJIS[Math.floor(Math.random() * TRAIL_EMOJIS.length)]
  });
}

function drawTrailParticle(p, alpha) {
  const ctx = trailCtx;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(p.x, p.y);
  ctx.rotate((p.rot * Math.PI) / 180);

  if (p.type === 'emoji') {
    ctx.font = `${p.size}px serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(p.emoji, 0, 0);
  } else if (p.type === 'heart') {
    ctx.fillStyle = p.color;
    ctx.font = `${p.size + 4}px serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('♥', 0, 0);
  } else if (p.type === 'sparkle') {
    ctx.fillStyle = '#FFF5F8';
    ctx.shadowColor = '#FF6EA9';
    ctx.shadowBlur = 4;
    ctx.beginPath();
    ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#FF6EA9';
    ctx.beginPath();
    ctx.arc(0, 0, p.size * 0.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.type === 'petal') {
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function tickTrailParticles() {
  if (!trailCtx || !trailCanvas) return;

  const now = performance.now();
  trailCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  for (let i = trailParticles.length - 1; i >= 0; i--) {
    const p = trailParticles[i];
    const age = now - p.born;
    const t = age / p.life;

    if (t >= 1) {
      trailParticles.splice(i, 1);
      continue;
    }

    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.015;
    p.rot += p.rotSpeed;

    const alpha = (1 - t) * 0.85;
    drawTrailParticle(p, alpha);
  }

  requestAnimationFrame(tickTrailParticles);
}

// Flip cards
function initFlip() {
  flipIndex = 0; flipFlipped = false;
  document.getElementById('flip-quote').textContent = flipQuotes[0];
  updateDots('flip-dots', 5, 0);
  document.getElementById('flip-inner').style.transform = '';
  document.getElementById('flip-next-btn').style.display = 'none';
  updateFlipPhoto(0);
}

function updateFlipPhoto(index) {
  const img = document.getElementById('flip-photo');
  if (img) img.src = IMAGES.memories[index] || IMAGES.memories[0];
}

function flipCard() {
  flipFlipped = !flipFlipped;
  document.getElementById('flip-inner').style.transform = flipFlipped ? 'rotateY(180deg)' : '';
  if (!flipFlipped) {
    flipIndex++;
    if (flipIndex >= 5) {
      document.getElementById('flip-next-btn').style.display = 'inline-block';
    } else {
      document.getElementById('flip-quote').textContent = flipQuotes[flipIndex];
      updateFlipPhoto(flipIndex);
    }
    updateDots('flip-dots', 5, Math.min(flipIndex, 4));
  }
}

// Petals page — Petal-Wipe transition
const WISH_TURN_MS = 620;  // total wipe duration

function initPetals() {
  petalIndex = 0;
  petalTurning = false;
  const quoteEl  = document.getElementById('petal-quote');
  const underEl  = document.getElementById('petal-quote-under');
  const flipper  = document.getElementById('wish-page-turn');
  const btn      = document.getElementById('petal-btn');

  if (quoteEl)  quoteEl.textContent  = petalQuotes[0];
  if (underEl)  underEl.textContent  = '';
  if (flipper)  flipper.classList.remove('flipping');
  if (btn)      btn.disabled = false;
  updateDots('petal-dots', 5, 0);
}

/* ── Petal-Wipe helper ── */
function runPetalWipe(targetEl, onMidpoint) {
  // Find or create the overlay layer inside the wish-book card
  const card = document.querySelector('.wish-book');
  if (!card) { onMidpoint(); return; }

  // Remove any stale layer
  const old = card.querySelector('.petal-wipe-layer');
  if (old) old.remove();

  const layer = document.createElement('div');
  layer.className = 'petal-wipe-layer';
  card.appendChild(layer);

  const PETAL_COLORS = [
    '#F9D97B', '#FFE08A', '#FFDFA0',   // sunflower yellow
    '#FFC7D8', '#FFD6E4', '#FFEEF4',   // blush pink
    '#FFF5F8', '#FFFBF0', '#F8E9F1'    // cream / soft white
  ];

  const cardW = card.offsetWidth;
  const TOTAL = 11;          // 8–12 petals
  const SUNFLOWER_SLOT = 7;  // index that becomes a 🌻
  const DUR_BASE = WISH_TURN_MS;       // ~620 ms

  for (let i = 0; i < TOTAL; i++) {
    const el = document.createElement('div');
    el.className = 'wipe-petal';

    const isSunflower = (i === SUNFLOWER_SLOT);
    if (isSunflower) el.classList.add('is-sunflower');

    // Vertical spread: divide card height into bands
    const py = 8 + (84 / (TOTAL - 1)) * i + (Math.random() - 0.5) * 12;
    const pw = isSunflower ? 20 : 14 + Math.random() * 14;  // width px
    const ph = isSunflower ? 20 : 8  + Math.random() * 8;   // height px
    const pr = (Math.random() - 0.5) * 60;                   // initial rotation
    const rspin = 20 + Math.random() * 55;                   // extra spin during travel
    const pd = (DUR_BASE - 80 + Math.random() * 100) + 'ms';
    const pdelay = i * 30 + Math.random() * 20;              // staggered start
    const sweep  = (cardW + 60) + 'px';                      // travel distance
    const pc = PETAL_COLORS[i % PETAL_COLORS.length];

    el.style.setProperty('--py',     py + '%');
    el.style.setProperty('--pw',     pw + 'px');
    el.style.setProperty('--ph',     ph + 'px');
    el.style.setProperty('--pr',     pr + 'deg');
    el.style.setProperty('--rspin',  rspin + 'deg');
    el.style.setProperty('--pd',     pd);
    el.style.setProperty('--pdelay', pdelay + 'ms');
    el.style.setProperty('--sweep',  sweep);
    el.style.setProperty('--pc',     pc);

    layer.appendChild(el);
  }

  // Swap the message text at the visual midpoint (~half duration)
  const midpoint = Math.floor(DUR_BASE * 0.42);
  setTimeout(onMidpoint, midpoint);

  // Remove overlay after animation completes
  setTimeout(() => layer.remove(), DUR_BASE + 160);
}

function nextPetal() {
  if (petalTurning) return;

  if (petalIndex >= 4) {
    goToPage(5);
    return;
  }

  petalTurning = true;
  const quoteEl  = document.getElementById('petal-quote');
  const underEl  = document.getElementById('petal-quote-under');
  const btn      = document.getElementById('petal-btn');

  if (btn) btn.disabled = true;

  // Pre-set the "under" (next) text (hidden behind current)
  if (underEl) underEl.textContent = petalQuotes[petalIndex + 1] || '';

  runPetalWipe(quoteEl, () => {
    // Midpoint: quietly swap the visible quote
    petalIndex++;
    if (quoteEl) quoteEl.textContent = petalQuotes[petalIndex];
    if (underEl) underEl.textContent = '';
    updateDots('petal-dots', 5, petalIndex);
  });

  // Re-enable button after full wipe completes
  setTimeout(() => {
    if (btn) btn.disabled = false;
    petalTurning = false;
  }, WISH_TURN_MS + 180);
}

// ─── Balloon Pop Page ───
let balloonsPopped = 0;

function initBalloons() {
  balloonsPopped = 0;
  for (let i = 0; i < 4; i++) {
    const item = document.getElementById('balloon-' + i);
    if (!item) continue;
    item.classList.remove('popped', 'popping', 'glow-final');
  }
  const sentence = document.getElementById('balloon-sentence');
  const btn = document.getElementById('balloon-continue-btn');
  if (sentence) {
    sentence.style.display = 'none';
    sentence.classList.remove('revealed');
  }
  if (btn) btn.style.display = 'none';
}

function popBalloon(index) {
  const item = document.getElementById('balloon-' + index);
  if (!item || item.classList.contains('popped') || item.classList.contains('popping')) return;

  // Play synthetic pop sound via Web Audio
  playBalloonPop();

  // Animate pop
  item.classList.add('popping');
  spawnBalloonConfetti(item);

  setTimeout(() => {
    item.classList.remove('popping');
    item.classList.add('popped');
    balloonsPopped++;
    if (balloonsPopped === 4) {
      setTimeout(showBalloonCelebration, 480);
    }
  }, 340);
}

function playBalloonPop() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.setValueAtTime(180, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(60, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.32, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.2);
    setTimeout(() => ctx.close(), 400);
  } catch (e) {}
}

function spawnBalloonConfetti(balloonItem) {
  // Inject keyframes once
  if (!document.getElementById('__balConfetti')) {
    const s = document.createElement('style');
    s.id = '__balConfetti';
    s.textContent = `@keyframes balConfettiBurst {
      0%   { opacity:0.9; transform: translate(0,0) rotate(0deg) scale(1); }
      100% { opacity:0;   transform: translate(var(--bx),var(--by)) rotate(var(--br)) scale(0.5); }
    }`;
    document.head.appendChild(s);
  }

  const rect = balloonItem.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height * 0.45;
  const COLORS = ['#F9D97B','#FFB6D0','#C1A4DC','#FFDAA8','#FF6EA9','#FFF5F8'];
  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9600;overflow:hidden;';
  document.body.appendChild(overlay);

  for (let i = 0; i < 16; i++) {
    const el = document.createElement('div');
    const angle = (Math.PI * 2 * i / 16) + Math.random() * 0.4;
    const dist  = 30 + Math.random() * 55;
    const bx = Math.cos(angle) * dist;
    const by = Math.sin(angle) * dist - 20;
    const size = 5 + Math.random() * 6;
    el.style.cssText = [
      `position:absolute`,
      `left:${cx - size/2}px`,
      `top:${cy - size/2}px`,
      `width:${size}px`,
      `height:${size * 0.55}px`,
      `border-radius:60% 40% 55% 45%/50% 60% 40% 50%`,
      `background:${COLORS[i % COLORS.length]}`,
      `animation:balConfettiBurst 0.65s cubic-bezier(.22,1,.36,1) forwards`
    ].join(';');
    el.style.setProperty('--bx', bx + 'px');
    el.style.setProperty('--by', by + 'px');
    el.style.setProperty('--br', ((Math.random()-0.5)*360) + 'deg');
    overlay.appendChild(el);
  }
  setTimeout(() => overlay.remove(), 800);
}

function spawnBigCelebrationConfetti() {
  const DRIFT_COLORS = ['#F9D97B', '#FFE08A', '#FFDFA0', '#FFC7D8', '#FFEEF4', '#FFF5F8', '#F8E9F1'];
  const EMOJIS       = ['🌻', '✨', '💖', '♥', '🌸'];
  const DRIFT_COUNT  = 35;
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9500;overflow:hidden;';
  document.body.appendChild(overlay);

  for (let i = 0; i < DRIFT_COUNT; i++) {
    const isEmoji = i % 3 === 0;
    const el      = document.createElement('div');
    const startX  = Math.random() * vw;
    const startY  = -50 - Math.random() * 100;
    const travelX = (Math.random() - 0.5) * vw * 0.4;
    const travelY = vh + 150;
    const rotDeg  = (Math.random() - 0.5) * 720;
    const delay   = Math.random() * 800;
    const dur     = 2000 + Math.random() * 1500;
    const size    = isEmoji ? 18 + Math.random() * 12 : 6 + Math.random() * 10;
    const color   = DRIFT_COLORS[Math.floor(Math.random() * DRIFT_COLORS.length)];

    if (!document.getElementById('__bigConfettiKF')) {
      const s = document.createElement('style');
      s.id = '__bigConfettiKF';
      s.textContent = `
        @keyframes bigConfettiFall {
          0%   { opacity: 0;   transform: translate(0, 0) rotate(0deg) scale(0.6); }
          15%  { opacity: 0.95; }
          90%  { opacity: 0.85; }
          100% { opacity: 0;   transform: translate(var(--cx), var(--cy)) rotate(var(--cr)) scale(0.8); }
        }`;
      document.head.appendChild(s);
    }

    if (isEmoji) {
      el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
      el.style.cssText = [
        `position:absolute`,
        `left:${startX}px`,
        `top:${startY}px`,
        `font-size:${size}px`,
        `line-height:1`,
        `will-change:transform,opacity`,
        `animation:bigConfettiFall ${dur}ms cubic-bezier(.25,1,.5,1) ${delay}ms both`
      ].join(';');
    } else {
      el.style.cssText = [
        `position:absolute`,
        `left:${startX}px`,
        `top:${startY}px`,
        `width:${size}px`,
        `height:${size * 0.6}px`,
        `border-radius:60% 40% 55% 45% / 50% 60% 40% 50%`,
        `background:${color}`,
        `will-change:transform,opacity`,
        `animation:bigConfettiFall ${dur}ms cubic-bezier(.25,1,.5,1) ${delay}ms both`
      ].join(';');
    }

    el.style.setProperty('--cx', travelX + 'px');
    el.style.setProperty('--cy', travelY + 'px');
    el.style.setProperty('--cr', rotDeg + 'deg');
    overlay.appendChild(el);
  }

  setTimeout(() => overlay.remove(), 4000);
}

function showBalloonCelebration() {
  // Glow all revealed words
  for (let i = 0; i < 4; i++) {
    document.getElementById('balloon-' + i)?.classList.add('glow-final');
  }

  // Trigger screen-wide gorgeous celebration confetti and sparkles
  spawnBigCelebrationConfetti();

  // Reveal sentence
  const sentence = document.getElementById('balloon-sentence');
  if (sentence) {
    sentence.style.display = 'block';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => sentence.classList.add('revealed'));
    });
  }

  // Show continue button
  setTimeout(() => {
    const btn = document.getElementById('balloon-continue-btn');
    if (btn) btn.style.display = 'inline-block';
  }, 900);
}

// Dots
function updateDots(id, total, active) {
  const container = document.getElementById(id);
  container.innerHTML = '';
  for (let i = 0; i < total; i++) {
    const s = document.createElement('span');
    if (i === active) s.classList.add('active');
    container.appendChild(s);
  }
}

// Letter — gentle unfold
function initLetter() {
  envelopeOpened = false;
  const flap = document.getElementById('envelope-flap');
  const wrap = document.getElementById('envelope-wrap');
  const letter = document.getElementById('letter-content');
  const btn = document.getElementById('letter-btn');

  if (flap) flap.classList.remove('open');
  const heartBtn = document.querySelector('.envelope-heart-btn');
  if (heartBtn) heartBtn.textContent = '♡';
  if (wrap) {
    wrap.style.display = '';
    wrap.style.opacity = '';
    wrap.style.transform = '';
    wrap.classList.remove('envelope-fade-out');
  }
  if (letter) {
    letter.style.display = 'none';
    letter.classList.remove('letter-reveal');
  }
  if (btn) {
    btn.style.display = 'none';
    btn.classList.remove('letter-btn-reveal');
  }
}

function openEnvelope() {
  if (envelopeOpened) return;
  envelopeOpened = true;

  const flap = document.getElementById('envelope-flap');
  const wrap = document.getElementById('envelope-wrap');
  const letter = document.getElementById('letter-content');
  const btn = document.getElementById('letter-btn');
  const heartBtn = document.querySelector('.envelope-heart-btn');

  // Step 1: Open flap & change heart icon
  if (flap) flap.classList.add('open');
  if (heartBtn) heartBtn.textContent = '♥';

  // Step 2: Fade out the envelope after flap animates
  setTimeout(() => {
    if (wrap) wrap.classList.add('envelope-fade-out');
  }, 700);

  // Step 3: Show letter unfolding animation
  setTimeout(() => {
    if (wrap) wrap.style.display = 'none';
    if (letter) {
      letter.style.display = 'block';
      requestAnimationFrame(() => {
        letter.classList.add('letter-reveal');
      });
    }
  }, 1300);

  // Step 4: Show the continue button inside the letter
  setTimeout(() => {
    if (btn) {
      btn.style.display = 'inline-block';
      requestAnimationFrame(() => {
        btn.classList.add('letter-btn-reveal');
      });
    }
  }, 2000);
}

let overlayEffectInterval = null;

function showSurpriseOverlay() {
  const overlay = document.getElementById('birthday-surprise-overlay');
  if (overlay) {
    overlay.style.display = 'flex';
    requestAnimationFrame(() => {
      overlay.classList.add('active');
      startOverlayEffects();
      if (overlayEffectInterval) clearInterval(overlayEffectInterval);
      overlayEffectInterval = setInterval(startOverlayEffects, 2500);
    });
  }
}

function closeSurpriseOverlayAndContinue() {
  if (overlayEffectInterval) {
    clearInterval(overlayEffectInterval);
    overlayEffectInterval = null;
  }
  const overlay = document.getElementById('birthday-surprise-overlay');
  if (overlay) {
    overlay.classList.remove('active');
    setTimeout(() => {
      overlay.style.display = 'none';
      goToPage(2); // continue to the next existing page
    }, 500);
  } else {
    goToPage(2);
  }
}

function startOverlayEffects() {
  const container = document.querySelector('.overlay-hearts');
  if (!container) return;
  container.innerHTML = '';
  
  // Spawn soft pink hearts and sparkles around the overlay center
  for (let i = 0; i < 15; i++) {
    const el = document.createElement('div');
    const isSparkle = Math.random() > 0.45;
    el.textContent = isSparkle ? '✨' : '♥';
    
    // Position near center
    const startX = window.innerWidth / 2;
    const startY = window.innerHeight / 2 - 40;
    
    el.style.cssText = [
      `position: fixed`,
      `color: ${isSparkle ? '#F9D97B' : '#FF6EA9'}`,
      `font-size: ${16 + Math.random() * 18}px`,
      `left: ${startX}px`,
      `top: ${startY}px`,
      `transform: translate(-50%, -50%) scale(0.5)`,
      `opacity: 0`,
      `pointer-events: none`,
      `user-select: none`,
      `z-index: 9999`,
      `will-change: transform, opacity`
    ].join(';');
    
    container.appendChild(el);
    
    // Float outwards in a beautiful radius
    const angle = Math.random() * Math.PI * 2;
    const dist = 60 + Math.random() * 130;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist;
    const dur = 1800 + Math.random() * 1800;
    
    el.style.transition = `transform ${dur}ms cubic-bezier(0.1, 0.8, 0.25, 1) ${i * 100}ms, opacity ${dur}ms ${i * 100}ms`;
    
    requestAnimationFrame(() => {
      setTimeout(() => {
        el.style.transform = `translate(-50%, -50%) translate(${tx}px, ${ty}px) scale(1.1) rotate(${(Math.random()-0.5)*40}deg)`;
        el.style.opacity = '0.65';
        
        setTimeout(() => {
          el.style.opacity = '0';
        }, dur - 600);
      }, 50);
    });
  }
}

function playMagicSound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const now = ctx.currentTime;
    
    // Play a rising chime/magic sound with multiple oscillators
    for (let i = 0; i < 4; i++) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      const startFreq = 400 + i * 200;
      const endFreq = startFreq * 1.5;
      
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.4 + i * 0.1);
      
      gain.gain.setValueAtTime(0.0, now);
      gain.gain.linearRampToValueAtTime(0.08, now + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4 + i * 0.1);
      
      osc.start(now);
      osc.stop(now + 0.5 + i * 0.1);
    }
    setTimeout(() => ctx.close(), 1000);
  } catch (e) {}
}

function spawnMagicalSparkles(cx, cy) {
  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9600;overflow:hidden;';
  document.body.appendChild(overlay);

  const SPARKLE_CHARS = ['✨', '✧', '✦', '🌸', '💖', '💛'];
  for (let i = 0; i < 30; i++) {
    const el = document.createElement('div');
    el.textContent = SPARKLE_CHARS[i % SPARKLE_CHARS.length];
    
    const angle = (Math.PI * 2 * i / 30) + Math.random() * 0.2;
    const dist  = 40 + Math.random() * 120;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist;
    const size = 16 + Math.random() * 16;
    const delay = Math.random() * 150;
    const dur = 600 + Math.random() * 600;
    
    el.style.cssText = [
      `position:absolute`,
      `left:${cx}px`,
      `top:${cy}px`,
      `font-size:${size}px`,
      `transform: translate(-50%, -50%) translate(0, 0) scale(0.3)`,
      `opacity:0`,
      `transition: transform ${dur}ms cubic-bezier(0.165, 0.84, 0.44, 1) ${delay}ms, opacity ${dur}ms`,
      `pointer-events:none`,
      `user-select:none`,
      `z-index: 9999`
    ].join(';');
    
    overlay.appendChild(el);
    
    requestAnimationFrame(() => {
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = `translate(-50%, -50%) translate(${tx}px, ${ty}px) scale(1.2) rotate(${Math.random()*360}deg)`;
        setTimeout(() => {
          el.style.opacity = '0';
        }, dur - 200);
      }, delay);
    });
  }
  
  setTimeout(() => overlay.remove(), 1600);
}

// Relationship question page handlers
function handleYes() {
  const btn = document.getElementById('yes-btn');
  btn.style.transform = `translate(${(Math.random()-0.5)*120}px, ${(Math.random()-0.5)*80}px)`;
  document.getElementById('question-msg').textContent = yesMsgs[yesCount % yesMsgs.length];
  yesCount++;
}

function handleNo() { goToPage(9); }

// Replay functionality
function replay() {
  yesCount = 0;
  const msgEl = document.getElementById('question-msg');
  if (msgEl) msgEl.textContent = '';
  const yesBtn = document.getElementById('yes-btn');
  if (yesBtn) yesBtn.style.transform = '';
  goToPage(0);
}

// Initialize touch particles after all dependent variables are defined
initCursorParticles();

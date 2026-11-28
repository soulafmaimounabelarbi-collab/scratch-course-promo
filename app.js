/**
 * Al-Nour School - Scratch Promo Video Studio
 * Fully Interactive 60fps Engine with Diacritized Audio, No Long Numbers Speech,
 * Green Flag Execution, Particle Trails & Keyboard/Mouse Controls
 */

const SCENES = [
  {
    id: 0,
    title: "١. الصدمة",
    badge: "المشهد ١: الصدمة",
    visual: "وجه طفل مضاء بوهج الشاشة في غرفة معتمة، وعدّاد رقمي يشير إلى «5 ساعات».",
    audio: "«طِفْلُكَ يَقْضِي خَمْسَ سَاعَاتٍ أَمَامَ الشَّاشَة... فَمَاذَا يَخْرُجُ بَعْدَهَا؟»",
    sfx: "نبضة منخفضة ثم صمت مفاجئ عند نهاية الجملة.",
    onScreen: "«٥ ساعات.. وماذا بعد؟»",
    imgSrc: "assets/scene1.jpg",
    audioId: "audioScene1",
    fallbackDuration: 6.46,
    pauseAfter: 0.8,
    startTime: 0,
    endTime: 7.26,
    duration: 7.26
  },
  {
    id: 1,
    title: "٢. نقطة الألم",
    badge: "المشهد ٢: نقطة الألم",
    visual: "أصابع تضغط الأزرار بلا توقف، وأم تنظر بقلق من باب الغرفة.",
    audio: "«نُحَاوِلُ تَقْلِيلَ الْوَقْتِ فَيَحْزَن، وَنَتْرُكُهُ فَنَقْلَق! وَالْمُشْكِلَةُ لَيْسَتْ فِي الشَّاشَة، بَلْ فِي طَرِيقَةِ اسْتِخْدَامِهَا.»",
    sfx: "موسيقى هادئة متوترة وأصوات ألعاب مكتومة.",
    onScreen: "«المشكلة ليست في الشاشة.. بل في طريقة استخدامها»",
    imgSrc: "assets/scene2.jpg",
    audioId: "audioScene2",
    fallbackDuration: 9.50,
    pauseAfter: 0.8,
    startTime: 7.26,
    endTime: 17.56,
    duration: 10.30
  },
  {
    id: 2,
    title: "٣. التحول",
    badge: "المشهد ٣: التحول",
    visual: "الطفل يبتسم ويدير الشاشة نحو الكاميرا فتظهر لعبته، وتقفز قطة سكراتش بجانبه، وتصبح الإضاءة دافئة.",
    audio: "«مَاذَا لَوِ انْتَقَلَ طِفْلُكَ مِنَ اللَّعِبِ بِالأَلْعَاب... إِلَى صِنَاعَتِهَا؟ مَعَ سْكْرَاتْش، يُصْبِحُ وَقْتُ الشَّاشَةِ وَقْتَ إِبْدَاع!»",
    sfx: "صوت «تحوّل» لطيف وموسيقى مبهجة تتصاعد.",
    onScreen: "«من لاعب.. إلى صانع 🚀» + شعار Scratch",
    imgSrc: "assets/scene3.jpg",
    audioId: "audioScene3",
    fallbackDuration: 10.25,
    pauseAfter: 0.8,
    startTime: 17.56,
    endTime: 28.61,
    duration: 11.05
  },
  {
    id: 3,
    title: "٤. ماذا يتعلم طفلك؟",
    badge: "المشهد ٤: ماذا يتعلم طفلك؟",
    visual: "كتل أوامر ملونة تتجمع على الشاشة، وتظهر أربع بطاقات تباعًا كما في الإعلان.",
    audio: "«بِكُتَلٍ مُلَوَّنَةٍ بَسِيطَة، يُنَمِّي طِفْلُكَ تَفْكِيرَهُ الْمَنْطِقِي، وَيُتْقِنُ حَلَّ الْمُشْكِلاَت، وَيَبْتَكِرُ أَلْعَابَهُ التَّفَاعُلِيَّة، وَيُطْلِقُ خَيَالَهُ الْبَرْمَجِي!»",
    sfx: "نقرة صوتية عند ظهور كل بطاقة، وإيقاع خفيف.",
    onScreen: "💡 تنمية التفكير | 🧠 حل المشكلات | 🎮 ابتكار الألعاب | ✨ تطوير الإبداع",
    imgSrc: "assets/scene4.jpg",
    audioId: "audioScene4",
    fallbackDuration: 11.66,
    pauseAfter: 0.8,
    startTime: 28.61,
    endTime: 41.07,
    duration: 12.46
  },
  {
    id: 4,
    title: "٥. مدرسة النور",
    badge: "المشهد ٥: مدرسة النور",
    visual: "قاعة مشرقة وأطفال متحمسون أمام الحواسيب، ومعلم يشرح بجانب طفل، ثم يعرض طفل لعبته على والديه.",
    audio: "«فِي مَدْرَسَةِ النُّور، بِيئَةٌ تَفَاعُلِيَّةٌ آمِنَة، وَإِشْرَافٌ تَرْبَوِيٌّ وَتَقْنِيٌّ مُتَمَيِّز، وَتَطْبِيقٌ عَمَلِيٌّ فِي كُلِّ جَلْسَة. وَتَخَيَّلْ لَحْظَةً يَقُولُ لَكَ فِيهَا طِفْلُكَ: هَذِهِ لُعْبَتِي أَنَا!»",
    sfx: "موسيقى دافئة وضحكات وتصفيق، ثم نغمة بيانو عند لقطة الأهل.",
    onScreen: "«مدرسة النور» + ✔ بيئة تفاعلية ✔ إشراف تربوي وتقني ✔ تطبيق عملي",
    imgSrc: "assets/scene5.jpg",
    audioId: "audioScene5",
    fallbackDuration: 15.34,
    pauseAfter: 1.0,
    startTime: 41.07,
    endTime: 57.41,
    duration: 16.34
  },
  {
    id: 5,
    title: "٦. دعوة للتسجيل",
    badge: "المشهد ٦: دعوة للتسجيل",
    visual: "شعار مدرسة النور مع قطة سكراتش على خلفية ملونة، ويظهر الرقمان بوضوح وعدّاد مقاعد يتناقص.",
    audio: "«الْمَقَاعِدُ مَحْدُودَة! سَجِّلُوا طِفْلَكُمُ الآن فِي دَوْرَةِ سْكْرَاتْش لِلصِّغَار بِمَدْرَسَةِ النُّور، وَتَوَاصَلُوا مَعَنَا عَبْرَ الأَرْقَامِ الظَّاهِرَةِ أَمَامَكُمْ... مَدْرَسَةُ النُّور، حَيْثُ يُبْدِعُ أَطْفَالُنَا!»",
    sfx: "موسيقى ختامية متصاعدة ثم نغمة ختام قصيرة.",
    onScreen: "🔥 المقاعد محدودة! | 0699686648 - 0699702242 | مدرسة النور.. حيث يبدع أطفالنا",
    imgSrc: "assets/scene6.jpg",
    audioId: "audioScene6",
    fallbackDuration: 14.74,
    pauseAfter: 1.2,
    startTime: 57.41,
    endTime: 73.35,
    duration: 15.94
  }
];

let TOTAL_DURATION = 73.35;

// State Variables
let currentTime = 0;
let isPlaying = false;
let isMuted = false;
let masterVolume = 1.0;
let voiceEnabled = true;
let sfxEnabled = true;
let isRecording = false;
let mediaRecorder = null;
let recordedChunks = [];
let lastTimestamp = 0;
let currentSceneIndex = 0;
let activeAspect = "16-9";
let isUserControlMode = false;
let catSpeechMessage = "انقر عليّ للقفز وصناعة الكود! 🐱";
let catSpeechTimer = 0;

// Interactive Cat Model
const interactiveCat = {
  x: 1550,
  y: 720,
  baseY: 720,
  baseX: 1550,
  vx: 0,
  vy: 0,
  rotation: 0,
  targetRotation: 0,
  isJumping: false,
  score: 1250,
  isSpinning: false
};

// Particles System
let interactiveParticles = [];
let cursorTrails = [];

// DOM Elements
const canvas = document.getElementById("videoCanvas");
const ctx = canvas.getContext("2d");
const playOverlay = document.getElementById("playOverlay");
const bigPlayBtn = document.getElementById("bigPlayBtn");
const playPauseBtn = document.getElementById("playPauseBtn");
const playIcon = document.getElementById("playIcon");
const pauseIcon = document.getElementById("pauseIcon");
const replayBtn = document.getElementById("replayBtn");
const timelineTrack = document.getElementById("timelineTrack");
const timelineProgress = document.getElementById("timelineProgress");
const timelineScrubber = document.getElementById("timelineScrubber");
const currentTimeDisplay = document.getElementById("currentTimeDisplay");
const totalTimeDisplay = document.getElementById("totalTimeDisplay");
const muteBtn = document.getElementById("muteBtn");
const volHighIcon = document.getElementById("volHighIcon");
const volMuteIcon = document.getElementById("volMuteIcon");
const volumeSlider = document.getElementById("volumeSlider");
const voiceToggle = document.getElementById("voiceToggle");
const sfxToggle = document.getElementById("sfxToggle");
const aspect169Btn = document.getElementById("aspect169Btn");
const aspect916Btn = document.getElementById("aspect916Btn");
const videoMonitor = document.getElementById("videoMonitor");
const fullscreenBtn = document.getElementById("fullscreenBtn");
const sceneLiveTag = document.getElementById("sceneLiveTag");
const sceneTagText = document.getElementById("sceneTagText");
const exportVideoBtn = document.getElementById("exportVideoBtn");
const recordingBadge = document.getElementById("recordingBadge");
const recStatusText = document.getElementById("recStatusText");
const recProgress = document.getElementById("recProgress");
const sceneChips = document.querySelectorAll(".scene-chip");

// Scratch Toolbar Elements
const greenFlagBtn = document.getElementById("greenFlagBtn");
const redStopBtn = document.getElementById("redStopBtn");
const gameModeToggleBtn = document.getElementById("gameModeToggleBtn");
const interactiveScoreDisplay = document.getElementById("interactiveScoreDisplay");

// Details sidebar
const detailSceneBadge = document.getElementById("detailSceneBadge");
const detailVisual = document.getElementById("detailVisual");
const detailAudio = document.getElementById("detailAudio");
const detailSfx = document.getElementById("detailSfx");
const detailOnScreen = document.getElementById("detailOnScreen");

// Images Cache
const images = {};
const catImg = new Image();
catImg.src = "assets/scratch_cat_transparent.png";

SCENES.forEach((scene) => {
  const img = new Image();
  img.src = scene.imgSrc;
  images[scene.id] = img;
});

// Audio Elements & Dynamic Duration Calibration
const audioElements = {};
SCENES.forEach((scene) => {
  const el = document.getElementById(scene.audioId);
  if (el) {
    audioElements[scene.id] = el;
    el.addEventListener("loadedmetadata", () => {
      recalculateTimelineFromAudios();
    });
  }
});

function recalculateTimelineFromAudios() {
  let accumulatedTime = 0;
  SCENES.forEach((scene) => {
    const el = audioElements[scene.id];
    let audioDur = scene.fallbackDuration;
    if (el && el.duration && !isNaN(el.duration) && el.duration > 0) {
      audioDur = el.duration;
    }
    scene.audioDuration = audioDur;
    scene.duration = audioDur + scene.pauseAfter;
    scene.startTime = accumulatedTime;
    scene.endTime = accumulatedTime + scene.duration;
    accumulatedTime += scene.duration;
  });

  TOTAL_DURATION = accumulatedTime;
  updateTimelineMarkers();
  updateTotalTimeDisplay();
}

recalculateTimelineFromAudios();

function updateTimelineMarkers() {
  const markerSpans = document.querySelectorAll(".scene-markers .marker");
  SCENES.forEach((scene, idx) => {
    const leftPct = (scene.startTime / TOTAL_DURATION) * 100;
    if (markerSpans[idx]) {
      markerSpans[idx].style.left = `${leftPct}%`;
      markerSpans[idx].setAttribute("data-time", scene.startTime);
      markerSpans[idx].title = `${scene.title} (${formatTime(scene.startTime)})`;
    }
    if (sceneChips[idx]) {
      sceneChips[idx].setAttribute("data-time", scene.startTime);
      const nameSpan = sceneChips[idx].querySelector(".chip-name");
      if (nameSpan) {
        nameSpan.textContent = `${scene.title} (${Math.round(scene.duration)} ث)`;
      }
    }
  });
}

function updateTotalTimeDisplay() {
  totalTimeDisplay.textContent = formatTime(TOTAL_DURATION);
  const badge = document.querySelector(".badge-time");
  if (badge) badge.textContent = formatTime(TOTAL_DURATION);
}

function formatTime(secs) {
  const m = Math.floor(secs / 60).toString().padStart(2, "0");
  const s = Math.floor(secs % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

// Web Audio API
let audioCtx = null;
let audioDestination = null;
let bgmGainNode = null;
let sfxGainNode = null;

function initWebAudio() {
  if (audioCtx) return;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  audioCtx = new AudioContext();
  audioDestination = audioCtx.createMediaStreamDestination();

  bgmGainNode = audioCtx.createGain();
  sfxGainNode = audioCtx.createGain();

  bgmGainNode.gain.value = 0.28;
  sfxGainNode.gain.value = 0.55;

  bgmGainNode.connect(audioCtx.destination);
  bgmGainNode.connect(audioDestination);

  sfxGainNode.connect(audioCtx.destination);
  sfxGainNode.connect(audioDestination);

  SCENES.forEach((scene) => {
    const el = audioElements[scene.id];
    if (el) {
      try {
        const source = audioCtx.createMediaElementSource(el);
        const gain = audioCtx.createGain();
        gain.gain.value = 1.0;
        source.connect(gain);
        gain.connect(audioCtx.destination);
        gain.connect(audioDestination);
      } catch (e) {}
    }
  });
}

// Sound Synthesizers
let lastSfxTriggered = -1;

function playSubPulse() {
  if (!audioCtx || !sfxEnabled || isMuted) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(65, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(25, audioCtx.currentTime + 0.8);

  gain.gain.setValueAtTime(0.85, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.9);

  osc.connect(gain);
  gain.connect(sfxGainNode);
  osc.start();
  osc.stop(audioCtx.currentTime + 1.0);
}

function playPopSound(freq = 600) {
  if (!audioCtx || !sfxEnabled || isMuted) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(freq * 1.6, audioCtx.currentTime + 0.12);

  gain.gain.setValueAtTime(0.4, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);

  osc.connect(gain);
  gain.connect(sfxGainNode);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.16);
}

function playJumpSound() {
  if (!audioCtx || !sfxEnabled || isMuted) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(320, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(750, audioCtx.currentTime + 0.2);

  gain.gain.setValueAtTime(0.5, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.22);

  osc.connect(gain);
  gain.connect(sfxGainNode);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.25);
}

function playCoinSound() {
  if (!audioCtx || !sfxEnabled || isMuted) return;
  const osc1 = audioCtx.createOscillator();
  const osc2 = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc1.type = "sine";
  osc2.type = "sine";
  osc1.frequency.setValueAtTime(987.77, audioCtx.currentTime);
  osc2.frequency.setValueAtTime(1318.51, audioCtx.currentTime + 0.08);

  gain.gain.setValueAtTime(0.45, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);

  osc1.connect(gain);
  osc2.connect(gain);
  gain.connect(sfxGainNode);

  osc1.start();
  osc2.start(audioCtx.currentTime + 0.08);
  osc1.stop(audioCtx.currentTime + 0.08);
  osc2.stop(audioCtx.currentTime + 0.35);
}

function playCodeExecuteFanfare() {
  if (!audioCtx || !sfxEnabled || isMuted) return;
  const freqs = [523.25, 659.25, 783.99, 1046.50];
  freqs.forEach((f, i) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(f, audioCtx.currentTime + i * 0.07);

    gain.gain.setValueAtTime(0.3, audioCtx.currentTime + i * 0.07);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + i * 0.07 + 0.25);

    osc.connect(gain);
    gain.connect(sfxGainNode);
    osc.start(audioCtx.currentTime + i * 0.07);
    osc.stop(audioCtx.currentTime + i * 0.07 + 0.3);
  });
}

function playMagicalWhoosh() {
  if (!audioCtx || !sfxEnabled || isMuted) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(260, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(1150, audioCtx.currentTime + 0.7);

  gain.gain.setValueAtTime(0.01, audioCtx.currentTime);
  gain.gain.linearRampToValueAtTime(0.45, audioCtx.currentTime + 0.35);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.8);

  osc.connect(gain);
  gain.connect(sfxGainNode);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.85);
}

function updateBgm(time) {
  if (!audioCtx || !sfxEnabled || isMuted) return;

  const s0 = SCENES[0];
  const s2 = SCENES[2];
  const s3 = SCENES[3];
  const s5 = SCENES[5];

  if (time >= s0.startTime + 0.3 && time < s0.startTime + 0.5 && lastSfxTriggered !== 1) {
    playSubPulse();
    lastSfxTriggered = 1;
  }
  if (time >= s0.startTime + 2.5 && time < s0.startTime + 2.7 && lastSfxTriggered !== 2) {
    playSubPulse();
    lastSfxTriggered = 2;
  }
  if (time >= s2.startTime + 0.2 && time < s2.startTime + 0.5 && lastSfxTriggered !== 3) {
    playMagicalWhoosh();
    lastSfxTriggered = 3;
  }

  if (time >= s3.startTime + 1.2 && time < s3.startTime + 1.5 && lastSfxTriggered !== 4) {
    playPopSound(520);
    lastSfxTriggered = 4;
  } else if (time >= s3.startTime + 4.2 && time < s3.startTime + 4.5 && lastSfxTriggered !== 5) {
    playPopSound(620);
    lastSfxTriggered = 5;
  } else if (time >= s3.startTime + 7.2 && time < s3.startTime + 7.5 && lastSfxTriggered !== 6) {
    playPopSound(740);
    lastSfxTriggered = 6;
  } else if (time >= s3.startTime + 9.8 && time < s3.startTime + 10.1 && lastSfxTriggered !== 7) {
    playPopSound(880);
    lastSfxTriggered = 7;
  }

  if (time >= s5.startTime + 0.2 && time < s5.startTime + 0.5 && lastSfxTriggered !== 8) {
    playPopSound(1046);
    lastSfxTriggered = 8;
  }
}

// Synchronize Audio & Enforce Sentence Completion Rule
function syncAudioToTime(time) {
  if (!voiceEnabled) {
    pauseAllAudios();
    return;
  }

  const activeScene = SCENES.find((s) => time >= s.startTime && time < s.endTime);
  if (!activeScene) {
    pauseAllAudios();
    return;
  }

  const currentAudio = audioElements[activeScene.id];
  const offsetInScene = time - activeScene.startTime;

  Object.keys(audioElements).forEach((key) => {
    const el = audioElements[key];
    if (el && Number(key) !== activeScene.id) {
      if (!el.paused) el.pause();
    }
  });

  if (currentAudio) {
    currentAudio.volume = isMuted ? 0 : masterVolume;
    if (offsetInScene < (currentAudio.duration || activeScene.audioDuration)) {
      if (Math.abs(currentAudio.currentTime - offsetInScene) > 0.25) {
        currentAudio.currentTime = offsetInScene;
      }
      if (isPlaying && currentAudio.paused) {
        currentAudio.play().catch(() => {});
      }
    } else {
      if (!currentAudio.paused) currentAudio.pause();
    }
  }
}

function pauseAllAudios() {
  Object.values(audioElements).forEach((el) => {
    if (el && !el.paused) el.pause();
  });
}

// Interactive Cat Actions
function triggerJump() {
  if (!interactiveCat.isJumping) {
    interactiveCat.isJumping = true;
    interactiveCat.vy = -18;
    interactiveCat.score += 50;
    interactiveScoreDisplay.textContent = interactiveCat.score.toLocaleString();
    playJumpSound();
    createBurst(interactiveCat.x, interactiveCat.y, ["#FFD700", "#FF7A00", "#00B4D8"], 18);
  }
}

function triggerSpinAndCheer() {
  initWebAudio();
  interactiveCat.isSpinning = true;
  interactiveCat.targetRotation += Math.PI * 2;
  interactiveCat.score += 100;
  interactiveScoreDisplay.textContent = interactiveCat.score.toLocaleString();
  playCodeExecuteFanfare();
  createBurst(interactiveCat.x, interactiveCat.y, ["#22C55E", "#38BDF8", "#FBBF24", "#FF3B30"], 30);

  const cheers = [
    "الكود يعمل بنجاح! 🚀",
    "أنا جاهز لبرمجة الألعاب! 🎮",
    "سكراتش يطلق الإبداع! ✨",
    "مدرسة النور.. حيث نبدع! 🏆"
  ];
  catSpeechMessage = cheers[Math.floor(Math.random() * cheers.length)];
  catSpeechTimer = 3.0;
}

function createBurst(x, y, colors, count = 20) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 8;
    interactiveParticles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      color: colors[Math.floor(Math.random() * colors.length)],
      radius: 4 + Math.random() * 6,
      life: 1.0,
      decay: 0.02 + Math.random() * 0.03
    });
  }
}

function updateParticles() {
  for (let i = interactiveParticles.length - 1; i >= 0; i--) {
    const p = interactiveParticles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.2;
    p.life -= p.decay;

    if (p.life <= 0) {
      interactiveParticles.splice(i, 1);
    } else {
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Cursor trail update
  for (let i = cursorTrails.length - 1; i >= 0; i--) {
    const t = cursorTrails[i];
    t.life -= 0.04;
    if (t.life <= 0) {
      cursorTrails.splice(i, 1);
    } else {
      ctx.save();
      ctx.globalAlpha = t.life;
      ctx.fillStyle = t.color;
      ctx.beginPath();
      ctx.arc(t.x, t.y, t.size * t.life, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}

// 60fps Canvas Render Frame
function renderFrame(time) {
  const width = canvas.width;
  const height = canvas.height;

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, width, height);

  let sceneIndex = SCENES.findIndex((s) => time >= s.startTime && time < s.endTime);
  if (sceneIndex === -1) {
    sceneIndex = time >= TOTAL_DURATION ? 5 : 0;
  }

  if (sceneIndex !== currentSceneIndex) {
    currentSceneIndex = sceneIndex;
    updateSidebarUI(sceneIndex);
  }

  const scene = SCENES[sceneIndex];
  const sceneProgress = Math.max(0, Math.min(1, (time - scene.startTime) / scene.duration));
  const sceneTime = Math.max(0, time - scene.startTime);

  // Background with Cinematic Camera Cuts
  const bg = images[scene.id];
  if (bg && bg.complete && bg.naturalWidth > 0) {
    ctx.save();

    let cutZoom = 1.0;
    let cutPanX = 0;
    let cutPanY = 0;

    if (sceneIndex === 0) {
      if (sceneTime < 2.0) {
        cutZoom = 1.0 + sceneTime * 0.06;
      } else if (sceneTime < 4.5) {
        cutZoom = 1.18 + (sceneTime - 2.0) * 0.03;
        cutPanY = -30;
      } else {
        cutZoom = 1.12 + Math.sin(sceneTime * 15) * 0.015;
      }
    } else if (sceneIndex === 1) {
      cutZoom = 1.04 + (Math.floor(sceneTime) % 3) * 0.02;
      cutPanX = (sceneProgress - 0.5) * 80;
    } else if (sceneIndex === 2) {
      cutZoom = 1.06 + Math.sin(time * 3) * 0.025;
      cutPanX = Math.cos(time * 2) * 20;
    } else if (sceneIndex === 3) {
      cutZoom = 1.04 + (Math.floor(time) % 4) * 0.02;
    } else if (sceneIndex === 4) {
      cutZoom = 1.05 + Math.sin(time * 1.5) * 0.02;
    } else if (sceneIndex === 5) {
      cutZoom = 1.03 + (Math.floor(sceneTime * 2) % 2) * 0.025;
    }

    ctx.translate(width / 2 + cutPanX, height / 2 + cutPanY);
    ctx.scale(cutZoom, cutZoom);
    ctx.drawImage(bg, -width / 2, -height / 2, width, height);
    ctx.restore();
  }

  // Overlays & Interactive Graphics
  renderInteractiveScene(sceneIndex, sceneTime, sceneProgress, width, height, time);

  // Live Karaoke Subtitles (Accurate Diacritics)
  renderLiveSentenceSubtitles(scene, sceneTime, width, height);

  // Particles
  updateParticles();

  // Branding & Accurate Timer
  renderBrandingHeader(width, height, time);
}

// Subtitles Ribbon
function renderLiveSentenceSubtitles(scene, sceneTime, width, height) {
  ctx.save();
  ctx.translate(width * 0.5, height * 0.94);

  const isSpeaking = sceneTime < (scene.audioDuration || scene.duration - 0.5);

  ctx.fillStyle = isSpeaking ? "rgba(11, 15, 25, 0.94)" : "rgba(11, 15, 25, 0.75)";
  const strokeColor = isSpeaking ? "#FF7A00" : "rgba(255, 255, 255, 0.15)";
  roundRect(ctx, -580, -28, 1160, 56, 28, true, true, strokeColor, 2);

  ctx.font = "bold 23px 'Cairo', sans-serif";
  ctx.fillStyle = isSpeaking ? "#FFE082" : "#94A3B8";
  ctx.textAlign = "center";
  ctx.fillText(`🎙️ ${scene.audio}`, 0, 8);

  ctx.restore();
}

function renderInteractiveScene(index, sceneTime, progress, width, height, totalTime) {
  drawVignette(width, height, index === 0 ? 0.75 : 0.35);

  if (index === 0) {
    // Scene 1: الصدمة
    const glowCycle = Math.sin(sceneTime * 10);
    const glowGrad = ctx.createRadialGradient(width * 0.5, height * 0.65, 30, width * 0.5, height * 0.65, 550);
    glowGrad.addColorStop(0, `rgba(0, 220, 255, ${0.35 + glowCycle * 0.15})`);
    glowGrad.addColorStop(0.5, "rgba(255, 59, 48, 0.2)");
    glowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glowGrad;
    ctx.fillRect(0, 0, width, height);

    drawMiniArcadeScreen(width * 0.5, height * 0.68, 320, 180, sceneTime);

    const hours = Math.min(5, Math.floor(sceneTime * 1.5));
    const mins = Math.floor((sceneTime * 58) % 60).toString().padStart(2, "0");
    const secs = Math.floor((sceneTime * 95) % 60).toString().padStart(2, "0");
    const ms = Math.floor((sceneTime * 999) % 100).toString().padStart(2, "0");

    ctx.save();
    ctx.translate(width * 0.5, height * 0.18);
    ctx.shadowColor = "#FF3B30";
    ctx.shadowBlur = 30;

    ctx.fillStyle = "rgba(10, 10, 20, 0.92)";
    roundRect(ctx, -240, -56, 480, 112, 20, true, true, "#FF3B30", 3.5);

    ctx.font = "bold 56px 'Courier New', monospace";
    ctx.fillStyle = "#FF453A";
    ctx.textAlign = "center";
    ctx.fillText(`0${hours}:${mins}:${secs}.${ms}`, 0, 12);

    ctx.font = "bold 22px 'Cairo', sans-serif";
    ctx.fillStyle = "#FFA29C";
    ctx.fillText("⚡ عدّاد وقت الشاشة المتواصل", 0, -25);
    ctx.restore();

    drawAnimatedCard(
      width * 0.5,
      height * 0.81,
      "٥ ساعات.. وماذا بعد؟",
      "طفلك يقضي وقته أمام الشاشة.. حان وقت تحويله لصانع!",
      "#FF3B30",
      progress
    );
  } else if (index === 1) {
    // Scene 2: نقطة الألم
    drawButtonMashOverlay(width * 0.75, height * 0.5, sceneTime);

    drawAnimatedCard(
      width * 0.5,
      height * 0.81,
      "المشكلة ليست في الشاشة..",
      "بل في طريقة استخدامها! من استهلاك الألعاب إلى صناعتها",
      "#FF7A00",
      Math.min(1, sceneTime * 1.5)
    );
  } else if (index === 2) {
    // Scene 3: التحول
    const warmGrad = ctx.createRadialGradient(width * 0.5, height * 0.4, 80, width * 0.5, height * 0.5, 950);
    warmGrad.addColorStop(0, "rgba(255, 170, 0, 0.28)");
    warmGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = warmGrad;
    ctx.fillRect(0, 0, width, height);

    drawLiveScratchGame(width * 0.5, height * 0.5, sceneTime);
    renderInteractiveCat(sceneTime);

    drawAnimatedCard(
      width * 0.45,
      height * 0.81,
      "من لاعب.. إلى صانع 🚀",
      "مع لغة سكراتش: طفلك يصنع ألعابه بنفسه ويبرمج خياله بحرية",
      "#00B4D8",
      Math.min(1, sceneTime * 1.5)
    );
  } else if (index === 3) {
    // Scene 4: ماذا يتعلم طفلك؟
    drawLiveCodingBlocks(width * 0.72, height * 0.45, sceneTime);

    const cards = [
      { time: 0.8, icon: "💡", title: "تنمية التفكير المنطقي", color: "#FF9F0A" },
      { time: 3.5, icon: "🧠", title: "حل المشكلات والتفكير النقدي", color: "#30D158" },
      { time: 6.5, icon: "🎮", title: "ابتكار الألعاب والمشاريع", color: "#0A84FF" },
      { time: 9.2, icon: "✨", title: "تطوير الإبداع والخيال البرمجي", color: "#BF5AF2" }
    ];

    const startY = height * 0.24;
    const cardH = 92;
    const gap = 18;

    cards.forEach((c, idx) => {
      if (sceneTime >= c.time) {
        const anim = Math.min(1, (sceneTime - c.time) * 3);
        const y = startY + idx * (cardH + gap);
        drawLearningCard(width * 0.32, y, c.icon, c.title, c.color, anim);
      }
    });
  } else if (index === 4) {
    // Scene 5: مدرسة النور
    const badges = [
      { text: "✔ بيئة تفاعلية آمنة", delay: 0.8, x: width * 0.22 },
      { text: "✔ إشراف تربوي وتقني", delay: 3.5, x: width * 0.5 },
      { text: "✔ تطبيق عملي في كل جلسة", delay: 6.2, x: width * 0.78 }
    ];

    badges.forEach((b) => {
      if (sceneTime >= b.delay) {
        const anim = Math.min(1, (sceneTime - b.delay) * 2.5);
        drawCheckmarkPill(b.x, height * 0.2, b.text, anim);
      }
    });

    if (sceneTime >= 7.5) {
      const parentAnim = Math.min(1, (sceneTime - 7.5) * 2);
      drawAnimatedCard(
        width * 0.5,
        height * 0.81,
        "«تخيّل لحظة يقول لك فيها طفلك: هذه لعبتي أنا!» 🌟",
        "مدرسة النور - حيث نصنع المبتكرين الصغار بخطوات عملية واثقة وممتعة",
        "#10B981",
        parentAnim
      );
    }
  } else if (index === 5) {
    // Scene 6: دعوة للتسجيل (بدون قراءة الأرقام الطويلة المملة!)
    drawConfetti(width, height, sceneTime);

    if (catImg.complete) {
      const catY = height * 0.42 + Math.sin(sceneTime * 4) * 16;
      ctx.save();
      ctx.translate(width * 0.84, catY);
      ctx.drawImage(catImg, -125, -125, 250, 250);
      ctx.restore();
    }

    const seatsLeft = Math.max(3, 10 - Math.floor(sceneTime * 0.5));

    ctx.save();
    ctx.translate(width * 0.38, height * 0.24);
    ctx.shadowColor = "#FF3B30";
    ctx.shadowBlur = 24;
    ctx.fillStyle = "rgba(220, 38, 38, 0.95)";
    roundRect(ctx, -270, -34, 540, 68, 34, true, false);

    ctx.font = "bold 34px 'Cairo', sans-serif";
    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "center";
    ctx.fillText(`🔥 المقاعد محدودة! متبقي ${seatsLeft} مقاعد فقط`, 0, 12);
    ctx.restore();

    // Call To Action Card with Big Visible Phone Numbers
    ctx.save();
    ctx.translate(width * 0.38, height * 0.60);
    ctx.shadowColor = "rgba(0, 0, 0, 0.75)";
    ctx.shadowBlur = 35;

    ctx.fillStyle = "rgba(15, 23, 42, 0.94)";
    roundRect(ctx, -390, -165, 780, 330, 24, true, true, "#FF7A00", 3.5);

    ctx.font = "bold 34px 'Cairo', sans-serif";
    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "center";
    ctx.fillText("سجّلوا طفلكم الآن في دورة سكراتش للصغار", 0, -95);

    drawPhonePill(ctx, -185, -18, "0699686648");
    drawPhonePill(ctx, 185, -18, "0699702242");

    ctx.font = "800 32px 'Cairo', sans-serif";
    ctx.fillStyle = "#00B4D8";
    ctx.fillText("«مدرسة النور.. حيث يبدع أطفالنا»", 0, 85);

    ctx.font = "600 20px 'Cairo', sans-serif";
    ctx.fillStyle = "#94A3B8";
    ctx.fillText("سارعوا بالاتصال • المقاعد محدودة بالفوج", 0, 126);

    ctx.restore();
  }
}

function drawMiniArcadeScreen(x, y, w, h, time) {
  ctx.save();
  ctx.translate(x, y);

  ctx.fillStyle = "#111827";
  roundRect(ctx, -w / 2, -h / 2, w, h, 12, true, true, "#38BDF8", 2);

  ctx.fillStyle = "#030712";
  roundRect(ctx, -w / 2 + 6, -h / 2 + 6, w - 12, h - 12, 8, true, false);

  ctx.fillStyle = "#FFFFFF";
  for (let i = 0; i < 20; i++) {
    const sx = ((i * 33 + time * 120) % (w - 20)) - (w / 2 - 10);
    const sy = ((i * 27) % (h - 20)) - (h / 2 - 10);
    ctx.fillRect(sx, sy, 2, 2);
  }

  const shipX = Math.sin(time * 5) * 60;
  const shipY = 25;
  ctx.fillStyle = "#EF4444";
  ctx.beginPath();
  ctx.moveTo(shipX, shipY - 15);
  ctx.lineTo(shipX - 12, shipY + 12);
  ctx.lineTo(shipX + 12, shipY + 12);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#38BDF8";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(shipX, shipY - 15);
  ctx.lineTo(shipX, shipY - 70);
  ctx.stroke();

  ctx.restore();
}

function drawButtonMashOverlay(x, y, time) {
  ctx.save();
  ctx.translate(x, y);

  ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
  roundRect(ctx, -140, -90, 280, 180, 18, true, true, "#FF7A00", 2);

  ctx.font = "bold 20px 'Cairo', sans-serif";
  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "center";
  ctx.fillText("🎮 استهلاك مستمر للألعاب", 0, -50);

  const btns = [
    { label: "A", col: "#EF4444", active: Math.sin(time * 8) > 0 },
    { label: "B", col: "#3B82F6", active: Math.sin(time * 8 + 1.5) > 0 },
    { label: "X", col: "#10B981", active: Math.sin(time * 8 + 3) > 0 },
    { label: "Y", col: "#F59E0B", active: Math.sin(time * 8 + 4.5) > 0 }
  ];

  btns.forEach((b, i) => {
    const bx = -75 + i * 50;
    const by = 10;
    ctx.fillStyle = b.active ? b.col : "#374151";
    ctx.beginPath();
    ctx.arc(bx, by, b.active ? 20 : 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = "bold 16px sans-serif";
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText(b.label, bx, by + 6);
  });

  ctx.font = "600 16px 'Cairo', sans-serif";
  ctx.fillStyle = "#F87171";
  ctx.fillText("ضغط عشوائي بلا هدف إبداعي", 0, 60);

  ctx.restore();
}

function drawLiveScratchGame(x, y, time) {
  ctx.save();
  ctx.translate(x - 220, y - 80);

  ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
  roundRect(ctx, -280, -180, 560, 360, 16, true, true, "#00B4D8", 3);

  ctx.fillStyle = "#1E293B";
  roundRect(ctx, -280, -180, 560, 40, 16, true, false);

  ctx.font = "bold 18px 'Cairo', sans-serif";
  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "right";
  ctx.fillText("مشروع سكراتش: لعبة البطل الصغير 🐱", 260, -154);

  ctx.fillStyle = "#22C55E";
  ctx.beginPath();
  ctx.arc(-245, -160, 12, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#EF4444";
  ctx.beginPath();
  ctx.arc(-215, -160, 12, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = "bold 18px monospace";
  ctx.fillStyle = "#FCD34D";
  ctx.textAlign = "left";
  ctx.fillText(`SCORE: ${interactiveCat.score}`, -180, -154);

  ctx.fillStyle = "#60A5FA";
  ctx.fillRect(-274, -134, 548, 288);

  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  const cloud1X = ((time * 30) % 600) - 300;
  ctx.beginPath();
  ctx.arc(cloud1X, -80, 24, 0, Math.PI * 2);
  ctx.arc(cloud1X + 25, -85, 30, 0, Math.PI * 2);
  ctx.arc(cloud1X + 50, -80, 24, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#15803D";
  ctx.fillRect(-220, 20, 120, 16);
  ctx.fillRect(40, -20, 140, 16);

  ctx.fillStyle = "#16A34A";
  ctx.fillRect(-274, 95, 548, 60);

  const spriteX = -120 + Math.sin(time * 3) * 60;
  const spriteY = 40 + Math.sin(time * 6) * 15;
  if (catImg.complete) {
    ctx.drawImage(catImg, spriteX - 35, spriteY - 35, 70, 70);
  }

  const coinX = 110;
  const coinY = -60;
  const coinW = Math.abs(Math.sin(time * 5)) * 16 + 4;
  ctx.fillStyle = "#FBBF24";
  ctx.beginPath();
  ctx.ellipse(coinX, coinY, coinW, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawLiveCodingBlocks(x, y, time) {
  ctx.save();
  ctx.translate(x, y);

  ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
  roundRect(ctx, -260, -180, 520, 360, 16, true, true, "#3B82F6", 2.5);

  ctx.font = "bold 20px 'Cairo', sans-serif";
  ctx.fillStyle = "#60A5FA";
  ctx.textAlign = "right";
  ctx.fillText("برمجة مرئية بالسحب والإفلات", 240, -145);

  ctx.fillStyle = "#FFAB19";
  roundRect(ctx, -230, -125, 340, 48, 8, true, false);
  ctx.font = "bold 18px 'Cairo', sans-serif";
  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "right";
  ctx.fillText("⛳ عند النقر على العلم الأخضر", 90, -94);

  ctx.fillStyle = "#FFAB19";
  roundRect(ctx, -230, -70, 360, 130, 8, true, false);
  ctx.fillText("كرر باستمرار (Forever)", 100, -42);

  ctx.fillStyle = "#4C97FF";
  roundRect(ctx, -200, -25, 280, 42, 6, true, false);
  ctx.fillText("تحرك 10 خطوات 🚀", 60, 2);

  ctx.fillStyle = "#9966FF";
  roundRect(ctx, -200, 25, 280, 42, 6, true, false);
  ctx.fillText("المظهر التالي (أنيميشن) ✨", 60, 52);

  const sparkX = 70 + Math.sin(time * 15) * 20;
  const sparkY = -95 + Math.cos(time * 15) * 10;
  ctx.fillStyle = "#FDE047";
  ctx.beginPath();
  ctx.arc(sparkX, sparkY, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function renderInteractiveCat(sceneTime) {
  // Movement & Jump physics
  if (interactiveCat.isJumping) {
    interactiveCat.y += interactiveCat.vy;
    interactiveCat.vy += 0.9;
    if (interactiveCat.y >= interactiveCat.baseY) {
      interactiveCat.y = interactiveCat.baseY;
      interactiveCat.isJumping = false;
      interactiveCat.vy = 0;
    }
  } else {
    interactiveCat.y = interactiveCat.baseY + Math.sin(sceneTime * 5) * 18;
  }

  // Smooth rotation for 360 spin
  if (interactiveCat.rotation < interactiveCat.targetRotation) {
    interactiveCat.rotation += 0.25;
    if (interactiveCat.rotation >= interactiveCat.targetRotation) {
      interactiveCat.rotation = interactiveCat.targetRotation;
      interactiveCat.isSpinning = false;
    }
  }

  if (catImg.complete) {
    ctx.save();
    ctx.translate(interactiveCat.x, interactiveCat.y);
    ctx.rotate(interactiveCat.rotation);
    ctx.drawImage(catImg, -110, -110, 220, 220);

    // Speech bubble
    ctx.rotate(-interactiveCat.rotation);
    ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
    roundRect(ctx, -150, -170, 300, 50, 14, true, true, "#FF7A00", 2.5);

    ctx.font = "bold 18px 'Cairo', sans-serif";
    ctx.fillStyle = "#0F172A";
    ctx.textAlign = "center";
    ctx.fillText(catSpeechMessage, 0, -138);

    ctx.restore();
  }
}

function drawPhonePill(ctx, x, y, number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "linear-gradient(135deg, #FF7A00, #FF3B30)";
  roundRect(ctx, -155, -36, 310, 72, 16, true, true, "#FFFFFF", 2.5);

  ctx.font = "bold 32px monospace";
  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "center";
  ctx.fillText(`📞 ${number}`, 0, 11);
  ctx.restore();
}

function drawLearningCard(x, y, icon, title, accentColor, anim) {
  ctx.save();
  const ease = easeOutBack(anim);
  ctx.translate(x, y);
  ctx.scale(ease, ease);

  ctx.shadowColor = accentColor;
  ctx.shadowBlur = 20;

  ctx.fillStyle = "rgba(18, 24, 38, 0.92)";
  roundRect(ctx, -360, -42, 720, 84, 16, true, true, accentColor, 2.8);

  ctx.font = "38px 'Segoe UI Emoji', sans-serif";
  ctx.textAlign = "right";
  ctx.fillText(icon, 320, 14);

  ctx.font = "bold 30px 'Cairo', sans-serif";
  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "right";
  ctx.fillText(title, 260, 11);

  ctx.restore();
}

function drawCheckmarkPill(x, y, text, anim) {
  ctx.save();
  const scale = easeOutBack(anim);
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.shadowColor = "#10B981";
  ctx.shadowBlur = 18;

  ctx.fillStyle = "rgba(16, 185, 129, 0.92)";
  roundRect(ctx, -180, -26, 360, 52, 26, true, false);

  ctx.font = "bold 24px 'Cairo', sans-serif";
  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "center";
  ctx.fillText(text, 0, 8);
  ctx.restore();
}

function drawAnimatedCard(x, y, heading, subtext, accentColor, anim) {
  ctx.save();
  const alpha = Math.min(1, anim * 1.2);
  const slideY = (1 - easeOutCubic(anim)) * 30;

  ctx.translate(x, y + slideY);
  ctx.globalAlpha = alpha;

  ctx.shadowColor = "rgba(0, 0, 0, 0.75)";
  ctx.shadowBlur = 28;

  ctx.fillStyle = "rgba(15, 23, 42, 0.92)";
  roundRect(ctx, -500, -68, 1000, 136, 20, true, true, accentColor, 3);

  ctx.font = "bold 38px 'Cairo', sans-serif";
  ctx.fillStyle = accentColor;
  ctx.textAlign = "center";
  ctx.fillText(heading, 0, -12);

  ctx.font = "600 24px 'Cairo', sans-serif";
  ctx.fillStyle = "#E2E8F0";
  ctx.fillText(subtext, 0, 34);

  ctx.restore();
}

function renderBrandingHeader(width, height, time) {
  ctx.save();
  ctx.translate(80, 55);

  ctx.fillStyle = "rgba(11, 15, 25, 0.88)";
  roundRect(ctx, 0, 0, 360, 58, 14, true, true, "rgba(255, 255, 255, 0.15)", 1);

  ctx.font = "bold 24px 'Cairo', sans-serif";
  ctx.fillStyle = "#FF7A00";
  ctx.textAlign = "right";
  ctx.fillText("مدرسة النور", 335, 38);

  ctx.font = "600 18px 'Cairo', sans-serif";
  ctx.fillStyle = "#00B4D8";
  ctx.fillText("• دورة سكراتش للصغار", 215, 38);
  ctx.restore();

  ctx.save();
  ctx.translate(width - 80, 55);
  ctx.textAlign = "left";

  const curFormatted = formatTime(time);
  const totalFormatted = formatTime(TOTAL_DURATION);

  ctx.fillStyle = "rgba(11, 15, 25, 0.88)";
  roundRect(ctx, -190, 0, 190, 58, 14, true, true, "rgba(255, 255, 255, 0.15)", 1);

  ctx.font = "bold 24px monospace";
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText(`${curFormatted} / ${totalFormatted}`, -175, 38);
  ctx.restore();
}

function drawVignette(w, h, strength = 0.5) {
  const grad = ctx.createRadialGradient(w / 2, h / 2, w * 0.35, w / 2, h / 2, w * 0.7);
  grad.addColorStop(0, "rgba(0, 0, 0, 0)");
  grad.addColorStop(1, `rgba(0, 0, 0, ${strength})`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
}

function drawConfetti(w, h, time) {
  const colors = ["#FF7A00", "#FF3B30", "#00B4D8", "#FFD700", "#10B981"];
  ctx.save();
  for (let i = 0; i < 45; i++) {
    const x = ((i * 47 + time * 70) % w);
    const y = ((i * 31 + time * 150) % h);
    const size = 6 + (i % 6);
    ctx.fillStyle = colors[i % colors.length];
    ctx.fillRect(x, y, size, size * 1.5);
  }
  ctx.restore();
}

function roundRect(ctx, x, y, width, height, radius, fill, stroke, strokeColor = "#fff", lineWidth = 2) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  if (fill) ctx.fill();
  if (stroke) {
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

function easeOutCubic(x) {
  return 1 - Math.pow(1 - x, 3);
}

function easeOutBack(x) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

// Animation Loop
function mainLoop(timestamp) {
  if (!lastTimestamp) lastTimestamp = timestamp;
  const delta = (timestamp - lastTimestamp) / 1000;
  lastTimestamp = timestamp;

  if (isPlaying) {
    currentTime += delta;
    if (currentTime >= TOTAL_DURATION) {
      currentTime = TOTAL_DURATION;
      pause();
    }
    syncAudioToTime(currentTime);
    updateBgm(currentTime);
    updateTimelineUI();
  }

  // Countdown speech timer
  if (catSpeechTimer > 0) {
    catSpeechTimer -= delta;
    if (catSpeechTimer <= 0) {
      catSpeechMessage = "انقر عليّ للقفز وصناعة الكود! 🐱";
    }
  }

  renderFrame(currentTime);
  requestAnimationFrame(mainLoop);
}

// Playback Controls
function play() {
  initWebAudio();
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }

  if (currentTime >= TOTAL_DURATION) {
    currentTime = 0;
  }

  isPlaying = true;
  playOverlay.classList.add("hidden");
  playIcon.style.display = "none";
  pauseIcon.style.display = "block";
  syncAudioToTime(currentTime);
}

function pause() {
  isPlaying = false;
  pauseAllAudios();
  playIcon.style.display = "block";
  pauseIcon.style.display = "none";
}

function seekTo(targetTime) {
  currentTime = Math.max(0, Math.min(TOTAL_DURATION, targetTime));
  lastSfxTriggered = -1;
  syncAudioToTime(currentTime);
  updateTimelineUI();
  renderFrame(currentTime);
}

function updateTimelineUI() {
  const pct = (currentTime / TOTAL_DURATION) * 100;
  timelineProgress.style.width = `${pct}%`;
  timelineScrubber.style.right = `${pct}%`;

  currentTimeDisplay.textContent = formatTime(currentTime);

  if (isRecording) {
    recProgress.textContent = `${formatTime(currentTime)} / ${formatTime(TOTAL_DURATION)}`;
  }
}

function updateSidebarUI(sceneIndex) {
  const scene = SCENES[sceneIndex];
  detailSceneBadge.textContent = `${scene.badge} (${Math.round(scene.duration)} ث)`;
  detailVisual.textContent = scene.visual;
  detailAudio.textContent = scene.audio;
  detailSfx.textContent = scene.sfx;
  detailOnScreen.textContent = scene.onScreen;

  sceneTagText.textContent = `${scene.title} • [${formatTime(scene.startTime)} - ${formatTime(scene.endTime)}]`;

  sceneChips.forEach((chip, idx) => {
    if (idx === sceneIndex) {
      chip.classList.add("active");
    } else {
      chip.classList.remove("active");
    }
  });
}

// Video Export
async function startVideoExport() {
  initWebAudio();
  if (audioCtx && audioCtx.state === "suspended") {
    await audioCtx.resume();
  }

  if (isRecording) return;
  isRecording = true;

  const canvasStream = canvas.captureStream(60);
  const combinedStream = new MediaStream();

  canvasStream.getVideoTracks().forEach((track) => combinedStream.addTrack(track));
  if (audioDestination) {
    audioDestination.stream.getAudioTracks().forEach((track) => combinedStream.addTrack(track));
  }

  let options = { mimeType: "video/webm;codecs=vp9,opus" };
  if (!MediaRecorder.isTypeSupported(options.mimeType)) {
    options = { mimeType: "video/webm" };
  }

  try {
    mediaRecorder = new MediaRecorder(combinedStream, options);
  } catch (e) {
    mediaRecorder = new MediaRecorder(combinedStream);
  }

  recordedChunks = [];
  mediaRecorder.ondataavailable = (e) => {
    if (e.data.size > 0) recordedChunks.push(e.data);
  };

  mediaRecorder.onstop = () => {
    const blob = new Blob(recordedChunks, { type: "video/webm" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "اعلان_دورة_سكراتش_مدرسة_النور_متقن_وتفاعلي.webm";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    recordingBadge.style.display = "none";
    exportVideoBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>
      <span>تم تصدير الفيديو المتزامن بنجاح!</span>
    `;
    setTimeout(() => {
      exportVideoBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
        <span>تصدير الفيديو (MP4 / WebM)</span>
      `;
    }, 4000);
    isRecording = false;
  };

  recordingBadge.style.display = "flex";
  recStatusText.textContent = "جارٍ تسجيل الفيديو وتصديره بالنطق السليم...";
  mediaRecorder.start(100);

  seekTo(0);
  play();

  const checkEnd = setInterval(() => {
    if (currentTime >= TOTAL_DURATION) {
      clearInterval(checkEnd);
      mediaRecorder.stop();
      pause();
    }
  }, 300);
}

// Scratch Toolbar Buttons
greenFlagBtn.addEventListener("click", () => {
  triggerSpinAndCheer();
});

redStopBtn.addEventListener("click", () => {
  interactiveCat.isSpinning = false;
  interactiveCat.rotation = 0;
  interactiveCat.targetRotation = 0;
  playPopSound(300);
});

gameModeToggleBtn.addEventListener("click", () => {
  isUserControlMode = !isUserControlMode;
  if (isUserControlMode) {
    gameModeToggleBtn.classList.add("active");
    gameModeToggleBtn.textContent = "✅ وضع التحكم نشط (الأسهم والمسافة)";
  } else {
    gameModeToggleBtn.classList.remove("active");
    gameModeToggleBtn.textContent = "🎮 تحكّم بالأسهم والماوس";
  }
});

// Canvas Interaction (Mouse & Keyboard)
canvas.addEventListener("mousemove", (e) => {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const mx = (e.clientX - rect.left) * scaleX;
  const my = (e.clientY - rect.top) * scaleY;

  // Trail
  cursorTrails.push({
    x: mx,
    y: my,
    color: ["#FF7A00", "#00B4D8", "#FCD34D"][Math.floor(Math.random() * 3)],
    size: 4 + Math.random() * 6,
    life: 1.0
  });

  if (isUserControlMode) {
    interactiveCat.x = mx;
  }
});

canvas.addEventListener("click", (e) => {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const clickX = (e.clientX - rect.left) * scaleX;
  const clickY = (e.clientY - rect.top) * scaleY;

  // Check if click is on Scratch Cat
  const distToCat = Math.hypot(clickX - interactiveCat.x, clickY - interactiveCat.y);
  if (distToCat < 130) {
    triggerSpinAndCheer();
    return;
  }

  // Scene 6 Clickable phone pills
  if (currentSceneIndex === 5 && clickY >= 500 && clickY <= 650) {
    if (clickX >= 150 && clickX <= 450) {
      navigator.clipboard?.writeText("0699686648");
      catSpeechMessage = "تم نسخ الرقم: 0699686648 📞";
      catSpeechTimer = 3.0;
      playCoinSound();
      return;
    } else if (clickX >= 520 && clickX <= 820) {
      navigator.clipboard?.writeText("0699702242");
      catSpeechMessage = "تم نسخ الرقم: 0699702242 📞";
      catSpeechTimer = 3.0;
      playCoinSound();
      return;
    }
  }

  triggerJump();
  playCoinSound();
  createBurst(clickX, clickY, ["#FF7A00", "#FF3B30", "#00B4D8", "#FCD34D"], 25);
});

window.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.code === "ArrowUp") {
    e.preventDefault();
    triggerJump();
  } else if (e.code === "ArrowLeft") {
    interactiveCat.x = Math.max(200, interactiveCat.x - 40);
  } else if (e.code === "ArrowRight") {
    interactiveCat.x = Math.min(1700, interactiveCat.x + 40);
  }
});

// Controls
playOverlay.addEventListener("click", () => {
  play();
});

playPauseBtn.addEventListener("click", () => {
  if (isPlaying) pause();
  else play();
});

replayBtn.addEventListener("click", () => {
  seekTo(0);
  play();
});

timelineTrack.addEventListener("click", (e) => {
  const rect = timelineTrack.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const ratio = (rect.width - clickX) / rect.width;
  const targetTime = ratio * TOTAL_DURATION;
  seekTo(targetTime);
});

sceneChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const t = parseFloat(chip.getAttribute("data-time") || 0);
    seekTo(t);
  });
});

muteBtn.addEventListener("click", () => {
  isMuted = !isMuted;
  if (isMuted) {
    volHighIcon.style.display = "none";
    volMuteIcon.style.display = "block";
    pauseAllAudios();
  } else {
    volHighIcon.style.display = "block";
    volMuteIcon.style.display = "none";
    syncAudioToTime(currentTime);
  }
});

volumeSlider.addEventListener("input", (e) => {
  masterVolume = parseFloat(e.target.value);
  if (masterVolume === 0) {
    isMuted = true;
    volHighIcon.style.display = "none";
    volMuteIcon.style.display = "block";
  } else {
    isMuted = false;
    volHighIcon.style.display = "block";
    volMuteIcon.style.display = "none";
  }
  Object.values(audioElements).forEach((el) => {
    if (el) el.volume = masterVolume;
  });
});

voiceToggle.addEventListener("change", (e) => {
  voiceEnabled = e.target.checked;
  syncAudioToTime(currentTime);
});

sfxToggle.addEventListener("change", (e) => {
  sfxEnabled = e.target.checked;
});

aspect169Btn.addEventListener("click", () => {
  activeAspect = "16-9";
  aspect169Btn.classList.add("active");
  aspect916Btn.classList.remove("active");
  videoMonitor.classList.remove("aspect-9-16");
  canvas.width = 1920;
  canvas.height = 1080;
  renderFrame(currentTime);
});

aspect916Btn.addEventListener("click", () => {
  activeAspect = "9-16";
  aspect916Btn.classList.add("active");
  aspect169Btn.classList.remove("active");
  videoMonitor.classList.add("aspect-9-16");
  canvas.width = 1080;
  canvas.height = 1920;
  renderFrame(currentTime);
});

fullscreenBtn.addEventListener("click", () => {
  if (!document.fullscreenElement) {
    videoMonitor.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
});

exportVideoBtn.addEventListener("click", () => {
  startVideoExport();
});

const downloadImagesZipBtn = document.getElementById("downloadImagesZipBtn");
if (downloadImagesZipBtn) {
  downloadImagesZipBtn.addEventListener("click", () => {
    SCENES.forEach((scene, i) => {
      setTimeout(() => {
        const a = document.createElement("a");
        a.href = scene.imgSrc;
        a.download = `المشهد_${i + 1}_دورة_سكراتش_مدرسة_النور.jpg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }, i * 350);
    });
  });
}

requestAnimationFrame(mainLoop);

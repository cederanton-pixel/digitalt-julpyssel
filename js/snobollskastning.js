// ============================================================================
// STEG 1: FÖNSTERKOORDINATER & FIGURER
// ============================================================================
const STAGE1_BG = "../images/snoboll.jpg";
const BOSS_BG = "../images/bakgrundboss.jpeg";

const WINDOWS = [
    { x: 14.7, y: 65.6, w: 5.0, h: 7.0 },
    { x: 22.9, y: 65.3, w: 5.0, h: 7.0 },
    { x: 30.6, y: 65.6, w: 5.0, h: 7.0 },
    { x: 38.6, y: 65.4, w: 5.0, h: 7.0 },
    { x: 14.6, y: 75.2, w: 5.0, h: 7.0 },
    { x: 22.8, y: 75.8, w: 5.0, h: 7.0 },
    { x: 30.5, y: 76.1, w: 5.0, h: 7.0 },
    { x: 38.3, y: 75.6, w: 5.0, h: 7.0 },
    { x: 38.8, y: 85.3, w: 5.0, h: 7.0 },
    { x: 30.5, y: 85.7, w: 5.0, h: 7.0 },
    { x: 22.9, y: 85.3, w: 5.0, h: 7.0 },
    { x: 14.6, y: 85.0, w: 5.0, h: 7.0 },
    { x: 60.9, y: 85.3, w: 5.0, h: 7.0 },
    { x: 69.1, y: 85.1, w: 5.0, h: 7.0 },
    { x: 77.0, y: 85.5, w: 5.0, h: 7.0 },
    { x: 77.0, y: 75.2, w: 5.0, h: 7.0 },
    { x: 69.0, y: 75.2, w: 5.0, h: 7.0 },
    { x: 60.8, y: 75.4, w: 5.0, h: 7.0 },
    { x: 60.8, y: 65.6, w: 5.0, h: 7.0 },
    { x: 68.9, y: 65.6, w: 5.0, h: 7.0 },
    { x: 77.0, y: 65.3, w: 5.0, h: 7.0 }
];

// ============================================================================
// STEG 2: GÖMSTÄLLEN FÖR GRINCHEN (bakgrundboss.jpeg)
// De 3 första (tier: "base") används på alla nivåer; de 2 sista på Medel & Svår.
// Justera enkelt med knappen "🏔️ Kalibrera boss-gömställen" i spelet!
// ============================================================================
const BOSS_SPOTS = [
    { name: "Vänster (snödriva)", tier: "base", x: 10.5, y: 53.5, w: 11.5, h: 19.0 },
    { name: "Mitten (snöborg)", tier: "base", x: 49.5, y: 64.5, w: 12.0, h: 19.0 },
    { name: "Höger (snöhög)", tier: "base", x: 76.5, y: 55.5, w: 11.5, h: 19.0 },
    { name: "Parkbänk", tier: "extra", x: 18.2, y: 65.5, w: 11.0, h: 18.0 },
    { name: "Julgran", tier: "extra", x: 86.0, y: 60.5, w: 11.5, h: 19.0 }
];

const TARGET_TYPES = {
    forestTroll: {
        icon: "🧌",
        image: "",
        points: 10,
        kind: "good",
        hitText: "Träff på jultrollet! +10 p"
    },
    goblin: {
        icon: "👺",
        image: "",
        points: 10,
        kind: "good",
        hitText: "Snyggt! Du skrämde bort vätten! +10 p"
    },
    bigTroll: {
        icon: "👹",
        image: "",
        points: 20,
        kind: "bonus",
        hitText: "🌟 Stortrollet träffat! +20 p"
    },
    santa: {
        icon: "🎅",
        image: "",
        points: -15,
        kind: "bad",
        hitText: "Aj då, det var ju Tomten! -15 p"
    },
    elf: {
        icon: "🧝",
        image: "",
        points: -15,
        kind: "bad",
        hitText: "Oj! Akta tomtenissen! -15 p"
    },
    reindeer: {
        icon: "🦌",
        image: "",
        points: -15,
        kind: "bad",
        hitText: "Aj då, träffa inte Rudolf! -15 p"
    }
};

// Grinchen-utseende (valfri bild kan läggas i image: "../images/grinchen.png")
const BOSS_CONFIG = {
    name: "GRINCHEN",
    image: "",
    svg: `<svg viewBox="0 0 120 130" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Axlar / päls -->
        <path d="M22 128 C22 96, 98 96, 98 128 Z" fill="#dc2626" stroke="#1e293b" stroke-width="3"/>
        <path d="M36 98 Q60 112 84 98" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>
        <!-- Rufsigt grönt huvud -->
        <path d="M26 78 C20 62, 24 44, 38 36 C48 28, 72 28, 82 36 C96 44, 100 62, 94 78 C90 95, 76 105, 60 105 C44 105, 30 95, 26 78 Z" fill="#65a30d" stroke="#1e293b" stroke-width="3"/>
        <!-- Pälstussar på kinderna -->
        <polygon points="22,68 13,74 25,79" fill="#65a30d" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>
        <polygon points="98,68 107,74 95,79" fill="#65a30d" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>
        <!-- Tomteluva -->
        <path d="M29 44 C36 16, 70 8, 92 26 C84 26, 76 30, 88 44 Z" fill="#dc2626" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="95" cy="28" r="8" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/>
        <rect x="26" y="37" width="66" height="13" rx="6.5" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/>
        <!-- Busiga ögonbryn & gula ögon -->
        <path d="M34 57 Q46 53 54 62" fill="none" stroke="#14532d" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M86 57 Q74 53 66 62" fill="none" stroke="#14532d" stroke-width="4.5" stroke-linecap="round"/>
        <ellipse cx="45" cy="66" rx="7" ry="5.5" fill="#fef08a" stroke="#1e293b" stroke-width="2"/>
        <ellipse cx="75" cy="66" rx="7" ry="5.5" fill="#fef08a" stroke="#1e293b" stroke-width="2"/>
        <circle cx="46" cy="66" r="2.6" fill="#dc2626"/>
        <circle cx="74" cy="66" r="2.6" fill="#dc2626"/>
        <!-- Liten spetsig näsa -->
        <polygon points="60,69 55,77 65,77" fill="#3f6212"/>
        <!-- Klurigt Grinchen-leende -->
        <path d="M37 84 Q60 98 83 84" fill="none" stroke="#14532d" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M35 81 Q38 85 40 84" fill="none" stroke="#14532d" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M85 81 Q82 85 80 84" fill="none" stroke="#14532d" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
};

// Svårighetsgrader för både Steg 1 och Steg 2
const LEVEL_SETTINGS = {
    easy: {
        label: "Lätt (F–1)",
        duration: 45,
        spawnInterval: 1350,
        stayDuration: 3000,
        maxActive: 2,
        badChance: 0.15,
        bonusChance: 0.15,
        bossThreshold: 150,
        boss: {
            hp: 5,
            useAllSpots: false,
            stayMin: 3500,
            stayMax: 4000,
            chargeMin: 1200,
            chargeMax: 1500,
            betweenMin: 750,
            betweenMax: 1050,
            projectileSpeedMs: 2450,
            feintChance: 0,
            doubleThrowChance: 0,
            snowstormChance: 0,
            shieldChance: 0,
            giftTrapChance: 0
        }
    },
    medium: {
        label: "Medel (Åk 2–3)",
        duration: 45,
        spawnInterval: 1000,
        stayDuration: 2300,
        maxActive: 3,
        badChance: 0.25,
        bonusChance: 0.15,
        bossThreshold: 150,
        boss: {
            hp: 8,
            useAllSpots: true,
            stayMin: 2400,
            stayMax: 2700,
            chargeMin: 950,
            chargeMax: 1250,
            betweenMin: 550,
            betweenMax: 850,
            projectileSpeedMs: 1800,
            feintChance: 0.28,
            doubleThrowChance: 0.45,
            snowstormChance: 0,
            shieldChance: 0,
            giftTrapChance: 0
        }
    },
    hard: {
        label: "Svår (Åk 4–6)",
        duration: 45,
        spawnInterval: 780,
        stayDuration: 1800,
        maxActive: 4,
        badChance: 0.30,
        bonusChance: 0.20,
        bossThreshold: 150,
        boss: {
            hp: 12,
            useAllSpots: true,
            stayMin: 1850,
            stayMax: 2150,
            chargeMin: 800,
            chargeMax: 1050,
            betweenMin: 420,
            betweenMax: 700,
            projectileSpeedMs: 1500,
            feintChance: 0.18,
            doubleThrowChance: 0.25,
            snowstormChance: 0.28,
            shieldChance: 0.35,
            giftTrapChance: 0.24
        }
    }
};

// ============================================================================
// DOM-ELEMENT
// ============================================================================
const startModal = document.getElementById("start-modal");
const levelLabelEl = document.getElementById("level-label");
const timerLabelEl = document.getElementById("timer-label");
const scoreLabelEl = document.getElementById("score-label");
const headerLivesEl = document.getElementById("header-lives");
const snowballsEl = document.getElementById("snowballs");
const gameStageEl = document.getElementById("game-stage");
const schoolBgEl = document.getElementById("school-bg");
const windowsLayerEl = document.getElementById("windows-layer");
const bossSpotsLayerEl = document.getElementById("boss-spots-layer");
const projectilesLayerEl = document.getElementById("projectiles-layer");
const effectsLayerEl = document.getElementById("effects-layer");
const screenHitOverlayEl = document.getElementById("screen-hit-overlay");
const launcherEl = document.getElementById("snowball-launcher");
const feedbackTextEl = document.getElementById("feedback-text");

const bossHudEl = document.getElementById("boss-hud");
const bossNameEl = document.getElementById("boss-name");
const bossLivesHudEl = document.getElementById("boss-lives-hud");
const bossHpFillEl = document.getElementById("boss-hp-fill");
const bossHpTextEl = document.getElementById("boss-hp-text");
const bossBannerEl = document.getElementById("boss-banner");

const endModal = document.getElementById("end-modal");
const victoryConfettiEl = document.getElementById("victory-confetti");
const endTitleEl = document.getElementById("end-title");
const endMessageEl = document.getElementById("end-message");
const endRewardEl = document.getElementById("end-reward");
const retryBossBtn = document.getElementById("retry-boss-btn");
const playAgainBtn = document.getElementById("play-again-btn");

const calibrateToggleBtn = document.getElementById("calibrate-toggle-btn");
const calibrateBossBtn = document.getElementById("calibrate-boss-btn");
const testBossBtn = document.getElementById("test-boss-btn");
const calibratePanelEl = document.getElementById("calibrate-panel");
const calibrateHelpTextEl = document.getElementById("calibrate-help-text");
const calibrateOutputEl = document.getElementById("calibrate-output");
const calibrateCopyBtn = document.getElementById("calibrate-copy-btn");
const calibrateClearBtn = document.getElementById("calibrate-clear-btn");

const SNOWBALL_KEY = "nissarnas_snowballs";

function setBackgroundImage(src) {
    schoolBgEl.dataset.fallbackLoaded = "";
    schoolBgEl.src = src;
}

function loadFallbackSchool() {
    if (schoolBgEl.dataset.fallbackLoaded) return;
    schoolBgEl.dataset.fallbackLoaded = "true";
    const fallbackSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720">
        <rect width="1280" height="720" fill="#0f172a"/>
        <rect y="520" width="1280" height="200" fill="#e2e8f0"/>
    </svg>`;
    schoolBgEl.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(fallbackSvg);
}

schoolBgEl.onerror = loadFallbackSchool;

function getSavedSnowballs() {
    return parseInt(localStorage.getItem(SNOWBALL_KEY) || "0", 10);
}

snowballsEl.textContent = getSavedSnowballs();

// ============================================================================
// SPELTILLSTÅND
// ============================================================================
let currentLevel = "easy";
let gameActive = false;
let phase = "stage1"; // "stage1" | "transition" | "boss"
let score = 0;
let timeLeft = 45;
let ammoSnowballs = 0;
let hitsCount = 0;
let throwsCount = 0;

let timerInterval = null;
let spawnInterval = null;
let slotStates = [];

// Boss-tillstånd (Steg 2)
let bossHp = 5;
let bossMaxHp = 5;
let playerLives = 3;
let bossSpotStates = []; // { spot, slotEl, wrapperEl, chargeBallEl }
let activeBossSpotIdx = -1;
let lastBossSpotIdx = -1;
let bossVisible = false;
let bossHitLocked = false;
let bossHasShield = false;
let bossTimers = [];
let activeProjectiles = [];
let projectileLoopId = null;

// Kalibrering: null | "windows" | "boss"
let calibrateMode = null;
let calibratedPoints = [];

function randomBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function addBossTimer(fn, delay) {
    const id = setTimeout(() => {
        bossTimers = bossTimers.filter(t => t !== id);
        fn();
    }, delay);
    bossTimers.push(id);
    return id;
}

function clearBossTimers() {
    bossTimers.forEach(id => clearTimeout(id));
    bossTimers = [];
}

function clearProjectiles() {
    cancelAnimationFrame(projectileLoopId);
    projectileLoopId = null;
    activeProjectiles.forEach(p => {
        p.alive = false;
        p.el?.remove();
    });
    activeProjectiles = [];
    projectilesLayerEl.innerHTML = "";
}

function stopGameLoops() {
    gameActive = false;
    clearInterval(timerInterval);
    clearInterval(spawnInterval);
    timerInterval = null;
    spawnInterval = null;

    clearBossTimers();
    clearProjectiles();

    bossVisible = false;
    bossHitLocked = false;
    bossHasShield = false;
    activeBossSpotIdx = -1;

    bossHudEl.classList.add("hidden");
    bossBannerEl.classList.add("hidden");
    bossSpotsLayerEl.classList.add("hidden");
    headerLivesEl.classList.add("hidden");
    screenHitOverlayEl.classList.remove("active");
    gameStageEl.classList.remove("stage-shake");

    slotStates.forEach(slot => {
        clearTimeout(slot.hideTimeout);
        slot.activeTarget = null;
        if (slot.targetEl) {
            slot.targetEl.classList.remove("up", "hit");
        }
    });
}

// ============================================================================
// STEG 1: FÖNSTERKASTNING
// ============================================================================
function buildWindowSlots(windowList) {
    windowsLayerEl.innerHTML = "";
    slotStates = windowList.map(win => {
        const slotEl = document.createElement("div");
        slotEl.className = "window-slot";
        slotEl.style.left = `${win.x}%`;
        slotEl.style.top = `${win.y}%`;
        slotEl.style.width = `${win.w}%`;
        slotEl.style.height = `${win.h}%`;

        const targetEl = document.createElement("div");
        targetEl.className = "window-target";

        slotEl.appendChild(targetEl);
        windowsLayerEl.appendChild(slotEl);

        return {
            win,
            slotEl,
            targetEl,
            activeTarget: null,
            hideTimeout: null
        };
    });
}

function startLevel(level) {
    stopGameLoops();
    exitCalibrationUI();
    victoryConfettiEl.innerHTML = "";

    currentLevel = level;
    phase = "stage1";
    const cfg = LEVEL_SETTINGS[level];

    score = 0;
    timeLeft = cfg.duration;
    hitsCount = 0;
    throwsCount = 0;
    ammoSnowballs = getSavedSnowballs();

    setBackgroundImage(STAGE1_BG);
    windowsLayerEl.classList.remove("hidden");
    timerLabelEl.classList.remove("hidden");
    scoreLabelEl.classList.remove("hidden");
    headerLivesEl.classList.add("hidden");

    levelLabelEl.textContent = `Nivå: ${cfg.label}`;
    timerLabelEl.textContent = `⏱️ ${timeLeft}s`;
    scoreLabelEl.textContent = `🎯 ${score} p`;
    snowballsEl.textContent = ammoSnowballs;
    launcherEl.style.opacity = ammoSnowballs > 0 ? "1" : "0.25";

    feedbackTextEl.textContent = ammoSnowballs > 0
        ? `Du har ${ammoSnowballs} snöbollar! Nå ${cfg.bossThreshold} p för att möta Grinchen!`
        : "❄️ Du har 0 snöbollar! Spela de andra spelen i menyn för att tjäna ihop fler.";

    buildWindowSlots(WINDOWS);
    effectsLayerEl.innerHTML = "";
    gameActive = true;

    spawnRandomTarget();
    spawnInterval = setInterval(spawnRandomTarget, cfg.spawnInterval);

    timerInterval = setInterval(() => {
        if (phase !== "stage1") return;
        timeLeft--;
        timerLabelEl.textContent = `⏱️ ${Math.max(0, timeLeft)}s`;

        if (timeLeft <= 0) {
            finishStage1Timeout();
        }
    }, 1000);
}

function pickRandomTargetType(cfg) {
    const roll = Math.random();
    if (roll < cfg.badChance) {
        const friends = [TARGET_TYPES.santa, TARGET_TYPES.elf, TARGET_TYPES.reindeer];
        return friends[Math.floor(Math.random() * friends.length)];
    }
    if (roll < cfg.badChance + cfg.bonusChance) {
        return TARGET_TYPES.bigTroll;
    }
    return Math.random() < 0.5 ? TARGET_TYPES.forestTroll : TARGET_TYPES.goblin;
}

function spawnRandomTarget() {
    if (!gameActive || calibrateMode || phase !== "stage1") return;

    const cfg = LEVEL_SETTINGS[currentLevel];
    const activeCount = slotStates.filter(s => s.activeTarget !== null).length;
    if (activeCount >= cfg.maxActive) return;

    const freeSlots = slotStates.filter(s => s.activeTarget === null);
    if (freeSlots.length === 0) return;

    const chosenSlot = freeSlots[Math.floor(Math.random() * freeSlots.length)];
    const targetData = pickRandomTargetType(cfg);

    chosenSlot.activeTarget = targetData;
    chosenSlot.targetEl.classList.remove("hit");

    if (targetData.image) {
        chosenSlot.targetEl.innerHTML = `<img src="${targetData.image}" alt="" style="width:100%;height:100%;object-fit:contain;pointer-events:none;">`;
    } else {
        chosenSlot.targetEl.textContent = targetData.icon;
    }

    requestAnimationFrame(() => {
        chosenSlot.targetEl.classList.add("up");
    });

    const visibleMs = targetData.kind === "bonus"
        ? Math.round(cfg.stayDuration * 0.78)
        : cfg.stayDuration;

    chosenSlot.hideTimeout = setTimeout(() => {
        hideSlotTarget(chosenSlot);
    }, visibleMs);
}

function hideSlotTarget(slot) {
    slot.targetEl.classList.remove("up");
    setTimeout(() => {
        if (!slot.targetEl.classList.contains("up")) {
            slot.activeTarget = null;
        }
    }, 220);
}

// ============================================================================
// STEG 2: BOSSFIGHT MOT GRINCHEN
// ============================================================================
function buildBossSpotSlots(spotList, showPreview = false) {
    bossSpotsLayerEl.innerHTML = "";
    bossSpotStates = spotList.map((spot, index) => {
        const slotEl = document.createElement("div");
        slotEl.className = "boss-spot-slot";
        slotEl.style.left = `${spot.x}%`;
        slotEl.style.top = `${spot.y}%`;
        slotEl.style.width = `${spot.w}%`;
        slotEl.style.height = `${spot.h}%`;

        if (showPreview) {
            const labelEl = document.createElement("span");
            labelEl.className = "boss-spot-label";
            labelEl.textContent = `${index + 1}. ${spot.name}`;
            slotEl.appendChild(labelEl);
        }

        const wrapperEl = document.createElement("div");
        wrapperEl.className = "grinch-wrapper" + (showPreview ? " up" : "");

        const artEl = document.createElement("div");
        artEl.className = "grinch-art";
        if (BOSS_CONFIG.image) {
            artEl.innerHTML = `<img src="${BOSS_CONFIG.image}" alt="Grinchen">`;
        } else {
            artEl.innerHTML = BOSS_CONFIG.svg;
        }

        const chargeBallEl = document.createElement("div");
        chargeBallEl.className = "grinch-charge-ball";

        const shieldEl = document.createElement("div");
        shieldEl.className = "grinch-ice-shield";

        wrapperEl.append(artEl, chargeBallEl, shieldEl);
        slotEl.appendChild(wrapperEl);
        bossSpotsLayerEl.appendChild(slotEl);

        return { spot, slotEl, wrapperEl, chargeBallEl };
    });
}

function startBossFight(skipIntro = false) {
    stopGameLoops();
    exitCalibrationUI();
    victoryConfettiEl.innerHTML = "";
    endModal.classList.add("hidden");

    const cfg = LEVEL_SETTINGS[currentLevel];
    const bossCfg = cfg.boss;

    phase = "transition";
    gameActive = true;
    bossMaxHp = bossCfg.hp;
    bossHp = bossCfg.hp;
    playerLives = 3;
    lastBossSpotIdx = -1;
    activeBossSpotIdx = -1;

    // Rensa Steg 1 och byt bakgrund till skolgården
    windowsLayerEl.classList.add("hidden");
    windowsLayerEl.innerHTML = "";
    effectsLayerEl.innerHTML = "";
    setBackgroundImage(BOSS_BG);

    // Byt ut Steg 1-HUD mot Boss-HUD + 3 liv + oändlig ammo
    timerLabelEl.classList.add("hidden");
    scoreLabelEl.classList.add("hidden");
    headerLivesEl.classList.remove("hidden");
    snowballsEl.textContent = "∞";
    launcherEl.style.opacity = "1";
    levelLabelEl.textContent = `Boss: ${cfg.label}`;

    bossNameEl.textContent = BOSS_CONFIG.name;
    updateBossUI();
    bossHudEl.classList.remove("hidden");
    bossSpotsLayerEl.classList.remove("hidden");

    const availableSpots = bossCfg.useAllSpots
        ? BOSS_SPOTS
        : BOSS_SPOTS.filter(s => s.tier === "base");

    buildBossSpotSlots(availableSpots, false);

    const beginAction = () => {
        if (!gameActive) return;
        bossBannerEl.classList.add("hidden");
        phase = "boss";
        feedbackTextEl.textContent = currentLevel === "hard"
            ? "❄️ Träffa Grinchen! Krossa hans snöbollar – men AKTA julklapparna!"
            : "❄️ Träffa Grinchen bakom snödrivorna och krossa hans snöbollar i luften!";
        startProjectileLoop();
        scheduleNextBossPeek(450);
    };

    if (skipIntro) {
        beginAction();
    } else {
        bossBannerEl.textContent = "🚨 GRINCHEN HAR INTAGIT SKOLGÅRDEN! Oändligt med snöbollar – skydda dig!";
        bossBannerEl.classList.remove("hidden");
        feedbackTextEl.textContent = "Gör dig redo för slutstriden mot Grinchen!";
        addBossTimer(beginAction, 1900);
    }
}

function updateBossUI() {
    const pct = Math.max(0, (bossHp / bossMaxHp) * 100);
    bossHpFillEl.style.width = `${pct}%`;
    bossHpTextEl.textContent = `${bossHp} / ${bossMaxHp}`;

    const hearts = "❤️".repeat(Math.max(0, playerLives)) + "🖤".repeat(Math.max(0, 3 - playerLives));
    bossLivesHudEl.textContent = hearts;
    headerLivesEl.textContent = hearts;
}

function scheduleNextBossPeek(delayMs) {
    if (!gameActive || phase !== "boss") return;
    const bossCfg = LEVEL_SETTINGS[currentLevel].boss;
    const wait = typeof delayMs === "number"
        ? delayMs
        : randomBetween(bossCfg.betweenMin, bossCfg.betweenMax);

    addBossTimer(() => {
        if (!gameActive || phase !== "boss") return;
        popUpGrinch();
    }, wait);
}

function pickNextBossSpotIndex() {
    if (bossSpotStates.length <= 1) return 0;
    let idx;
    do {
        idx = Math.floor(Math.random() * bossSpotStates.length);
    } while (idx === lastBossSpotIdx);
    return idx;
}

function hideActiveGrinch() {
    if (activeBossSpotIdx !== -1 && bossSpotStates[activeBossSpotIdx]) {
        const w = bossSpotStates[activeBossSpotIdx].wrapperEl;
        w.classList.remove("up", "charging", "charging-gift", "has-shield", "hit");
        bossSpotStates[activeBossSpotIdx].chargeBallEl.textContent = "";
    }
    bossVisible = false;
    bossHasShield = false;
    activeBossSpotIdx = -1;
}

function popUpGrinch(forceRealAttack = false) {
    if (!gameActive || phase !== "boss") return;

    const bossCfg = LEVEL_SETTINGS[currentLevel].boss;
    const spotIdx = pickNextBossSpotIndex();
    const state = bossSpotStates[spotIdx];
    if (!state) return;

    activeBossSpotIdx = spotIdx;
    lastBossSpotIdx = spotIdx;
    bossVisible = true;
    bossHitLocked = false;

    const isFeint = !forceRealAttack && Math.random() < bossCfg.feintChance;

    // Issköld på Svår nivå (endast vid riktiga attacker)
    bossHasShield = !isFeint && Math.random() < bossCfg.shieldChance;
    state.wrapperEl.classList.remove("hit", "charging", "charging-gift", "has-shield");
    state.chargeBallEl.textContent = "";
    if (bossHasShield) {
        state.wrapperEl.classList.add("has-shield");
    }

    requestAnimationFrame(() => {
        if (activeBossSpotIdx === spotIdx && bossVisible) {
            state.wrapperEl.classList.add("up");
        }
    });

    // Fint (Medel/Svår): titta upp 0,5 sek utan att kasta och byt direkt gömställe
    if (isFeint) {
        addBossTimer(() => {
            if (!gameActive || phase !== "boss" || activeBossSpotIdx !== spotIdx) return;
            hideActiveGrinch();
            addBossTimer(() => popUpGrinch(true), 240);
        }, 520);
        return;
    }

    // Bestäm vilken attack Grinchen ska ladda upp
    let attackType = "single";
    if (Math.random() < bossCfg.giftTrapChance) {
        attackType = "gift";
    } else if (Math.random() < bossCfg.snowstormChance) {
        attackType = "snowstorm";
    } else if (Math.random() < bossCfg.doubleThrowChance) {
        attackType = "double";
    }

    const chargeDelay = 280;
    const chargeDuration = randomBetween(bossCfg.chargeMin, bossCfg.chargeMax);
    let stayDuration = randomBetween(bossCfg.stayMin, bossCfg.stayMax);
    // Ge lite extra tid om han har issköld eller dubbelkast
    if (bossHasShield) stayDuration += 650;
    if (attackType === "double") stayDuration = Math.max(stayDuration, chargeDelay + chargeDuration + 650);

    // 1. Starta visuell laddning
    addBossTimer(() => {
        if (!gameActive || phase !== "boss" || activeBossSpotIdx !== spotIdx || !bossVisible) return;
        if (attackType === "gift") {
            state.chargeBallEl.textContent = "🎁";
            state.wrapperEl.classList.add("charging-gift");
        } else {
            state.chargeBallEl.textContent = "";
            state.wrapperEl.classList.add("charging");
        }
    }, chargeDelay);

    // 2. Avfyra kastet efter laddningstiden
    addBossTimer(() => {
        if (!gameActive || phase !== "boss" || activeBossSpotIdx !== spotIdx || !bossVisible) return;
        state.wrapperEl.classList.remove("charging", "charging-gift");
        state.chargeBallEl.textContent = "";

        const originX = state.spot.x;
        const originY = Math.max(15, state.spot.y - 4);

        if (attackType === "snowstorm") {
            feedbackTextEl.textContent = "🌨️ SNÖSTORM! Krossa alla 3 snöbollarna!";
            spawnEnemyProjectile("snowball", originX, originY, 22, 62, true);
            spawnEnemyProjectile("snowball", originX, originY, 50, 56, true);
            spawnEnemyProjectile("snowball", originX, originY, 78, 62, true);
        } else if (attackType === "gift") {
            feedbackTextEl.textContent = "🎁 Julklappsfälla! Skjut INTE julklappen – låt den flyga förbi!";
            spawnEnemyProjectile("gift", originX, originY, randomBetween(30, 70), randomBetween(52, 68), false);
        } else if (attackType === "double") {
            spawnEnemyProjectile("snowball", originX, originY, randomBetween(28, 45), randomBetween(50, 68), false);
            addBossTimer(() => {
                if (!gameActive || phase !== "boss" || activeBossSpotIdx !== spotIdx || !bossVisible) return;
                spawnEnemyProjectile("snowball", originX, originY, randomBetween(55, 74), randomBetween(50, 68), false);
            }, 420);
        } else {
            spawnEnemyProjectile("snowball", originX, originY, randomBetween(26, 74), randomBetween(48, 68), false);
        }
    }, chargeDelay + chargeDuration);

    // 3. Grinchen duckar ner och byter gömställe om tiden går ut
    addBossTimer(() => {
        if (!gameActive || phase !== "boss" || activeBossSpotIdx !== spotIdx) return;
        hideActiveGrinch();
        scheduleNextBossPeek();
    }, stayDuration);
}

// ============================================================================
// LUFTFÖRSVAR: FIENDENS SNÖBOLLAR & JULKLAPPSFÄLLA
// ============================================================================
function spawnEnemyProjectile(type, startX, startY, endX, endY, isSmall) {
    if (!gameActive || phase !== "boss") return;

    const bossCfg = LEVEL_SETTINGS[currentLevel].boss;
    const duration = isSmall ? Math.round(bossCfg.projectileSpeedMs * 1.15) : bossCfg.projectileSpeedMs;

    const el = document.createElement("div");
    el.className = "enemy-projectile" + (isSmall ? " small" : "");

    const visual = document.createElement("div");
    if (type === "gift") {
        visual.className = "enemy-gift-visual";
        visual.textContent = "🎁";
    } else {
        visual.className = "enemy-snowball-visual";
    }
    el.appendChild(visual);

    const projectile = {
        type,
        startX,
        startY,
        endX,
        endY,
        currentX: startX,
        currentY: startY,
        startTime: performance.now(),
        duration,
        isSmall,
        el,
        alive: true
    };

    el.addEventListener("pointerdown", e => {
        e.stopPropagation();
        e.preventDefault();
        if (!projectile.alive || !gameActive || phase !== "boss") return;
        handleProjectileTapped(projectile);
    });

    el.style.left = `${startX}%`;
    el.style.top = `${startY}%`;
    el.style.transform = "translate(-50%, -50%) scale(0.25)";

    projectilesLayerEl.appendChild(el);
    activeProjectiles.push(projectile);
}

function handleProjectileTapped(p) {
    p.alive = false;
    p.el.remove();
    activeProjectiles = activeProjectiles.filter(item => item !== p);

    if (p.type === "snowball") {
        // Krossa Grinchens snöboll i ett litet snömoln
        spawnSnowCloud(p.currentX, p.currentY, "💨");
        showFloatingText(p.currentX, p.currentY - 5, "💥 Blockerad!", true);
    } else if (p.type === "gift") {
        // Spelaren råkade klicka på julklappsfällan -> -1 liv
        spawnSnowCloud(p.currentX, p.currentY, "💥");
        showFloatingText(p.currentX, p.currentY - 5, "🎁 Akta julklappen! -1 ❤️", false);
        damagePlayer("🎁 Aj då! Du råkade skjuta julklappen och förlorade 1 liv!");
    }
}

function startProjectileLoop() {
    cancelAnimationFrame(projectileLoopId);

    const tick = now => {
        if (!gameActive || phase !== "boss") return;

        for (let i = activeProjectiles.length - 1; i >= 0; i--) {
            const p = activeProjectiles[i];
            if (!p.alive) continue;

            const t = Math.min(1, (now - p.startTime) / p.duration);
            const ease = t * t * 0.35 + t * 0.65;

            // Lätt båge uppåt under flygningen
            const arcOffset = Math.sin(t * Math.PI) * 9;
            const x = p.startX + (p.endX - p.startX) * ease;
            const y = p.startY + (p.endY - p.startY) * ease - arcOffset;
            const maxScale = p.isSmall ? 1.35 : 1.75;
            const scale = 0.25 + (maxScale - 0.25) * ease;

            p.currentX = x;
            p.currentY = y;
            p.el.style.left = `${x}%`;
            p.el.style.top = `${y}%`;
            p.el.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)})`;

            if (t >= 1) {
                p.alive = false;
                p.el.remove();
                activeProjectiles.splice(i, 1);

                if (p.type === "snowball") {
                    spawnSnowCloud(x, y, "❄️");
                    damagePlayer("💥 Aj! Grinchens snöboll träffade dig (-1 ❤️)!");
                } else {
                    // Julklappen passerar ofarligt förbi
                    showFloatingText(x, y - 4, "🎁 Snyggt undviken!", true);
                }
            }
        }

        projectileLoopId = requestAnimationFrame(tick);
    };

    projectileLoopId = requestAnimationFrame(tick);
}

function damagePlayer(message) {
    if (!gameActive || phase !== "boss") return;

    playerLives = Math.max(0, playerLives - 1);
    updateBossUI();
    feedbackTextEl.textContent = message;

    // Röd/snöig skärmblixt + kort skakning
    screenHitOverlayEl.classList.add("active");
    gameStageEl.classList.remove("stage-shake");
    void gameStageEl.offsetWidth;
    gameStageEl.classList.add("stage-shake");

    setTimeout(() => {
        screenHitOverlayEl.classList.remove("active");
    }, 360);

    if (playerLives <= 0) {
        onBossDefeat();
    }
}

function hitGrinchAtSpot(spotIdx) {
    if (!gameActive || phase !== "boss" || !bossVisible || activeBossSpotIdx !== spotIdx) return;

    const state = bossSpotStates[spotIdx];
    if (!state) return;

    // Om Grinchen har issköld (Svår): första träffen krossar skölden!
    if (bossHasShield) {
        bossHasShield = false;
        state.wrapperEl.classList.remove("has-shield");
        state.wrapperEl.classList.add("hit");
        setTimeout(() => state.wrapperEl.classList.remove("hit"), 150);

        spawnSnowCloud(state.spot.x, state.spot.y - 4, "💎");
        showFloatingText(state.spot.x, state.spot.y - 12, "❄️ Issköld krossad!", "info");
        feedbackTextEl.textContent = "💎 Isskölden är krossad! Träffa Grinchen en gång till!";
        bossHitLocked = false;
        return;
    }

    // Skada Grinchen
    bossHp = Math.max(0, bossHp - 1);
    hitsCount++;
    updateBossUI();

    clearBossTimers();
    state.wrapperEl.classList.remove("charging", "charging-gift");
    state.wrapperEl.classList.add("hit");

    showFloatingText(state.spot.x, state.spot.y - 12, "💥 -1 HP!", true);

    if (bossHp <= 0) {
        onBossVictory(state);
    } else {
        feedbackTextEl.textContent = `💥 Snygg träff på Grinchen! ${bossHp} träffar kvar!`;
        addBossTimer(() => {
            hideActiveGrinch();
            scheduleNextBossPeek();
        }, 260);
    }
}

// ============================================================================
// KAST & TRÄFFKONTROLL (STEG 1 & STEG 2)
// ============================================================================
gameStageEl.addEventListener("pointerdown", e => {
    const rect = gameStageEl.getBoundingClientRect();
    const xPct = Number((((e.clientX - rect.left) / rect.width) * 100).toFixed(1));
    const yPct = Number((((e.clientY - rect.top) / rect.height) * 100).toFixed(1));

    // Kalibreringsläge (fönster eller boss-gömställen)
    if (calibrateMode) {
        if (calibrateMode === "windows") {
            calibratedPoints.push({ x: xPct, y: yPct, w: 5.0, h: 7.0 });
            renderWindowCalibratePreview(calibratedPoints);
        } else if (calibrateMode === "boss") {
            const defaultNames = [
                { name: "Vänster (snödriva)", tier: "base" },
                { name: "Mitten (snöborg)", tier: "base" },
                { name: "Höger (snöhög)", tier: "base" },
                { name: "Parkbänk", tier: "extra" },
                { name: "Julgran", tier: "extra" }
            ];
            const meta = defaultNames[calibratedPoints.length] || {
                name: `Plats ${calibratedPoints.length + 1}`,
                tier: "extra"
            };
            calibratedPoints.push({
                name: meta.name,
                tier: meta.tier,
                x: xPct,
                y: yPct,
                w: 11.5,
                h: 19.0
            });
            buildBossSpotSlots(calibratedPoints, true);
        }
        updateCalibrateOutput();
        return;
    }

    if (!gameActive || phase === "transition") return;

    // Steg 1 kräver samlade snöbollar; Steg 2 har oändlig ammunition
    if (phase === "stage1") {
        if (ammoSnowballs <= 0) {
            feedbackTextEl.textContent = "❄️ Slut på snöbollar! Spela de andra spelen i menyn för att tjäna ihop fler.";
            return;
        }
        ammoSnowballs--;
        snowballsEl.textContent = ammoSnowballs;
        localStorage.setItem(SNOWBALL_KEY, ammoSnowballs.toString());
        if (ammoSnowballs <= 0) {
            launcherEl.style.opacity = "0.25";
        }
    }

    throwsCount++;

    // I bossfighten låser vi träff mot Grinchen direkt vid klick för följsam touch-känsla
    let lockedBossHitIdx = -1;
    if (phase === "boss" && bossVisible && !bossHitLocked && activeBossSpotIdx !== -1) {
        const spot = bossSpotStates[activeBossSpotIdx].spot;
        const marginX = 3.5;
        const marginY = 4.0;
        const hit =
            Math.abs(xPct - spot.x) <= spot.w / 2 + marginX &&
            Math.abs(yPct - spot.y) <= spot.h / 2 + marginY;
        if (hit) {
            lockedBossHitIdx = activeBossSpotIdx;
            if (!bossHasShield) {
                bossHitLocked = true;
            }
        }
    }

    throwSnowballTo(xPct, yPct, lockedBossHitIdx);
});

function throwSnowballTo(targetXPct, targetYPct, lockedBossHitIdx = -1) {
    const ball = document.createElement("div");
    ball.className = "thrown-snowball";
    ball.style.left = "50%";
    ball.style.top = "92%";
    effectsLayerEl.appendChild(ball);

    const flightDuration = phase === "boss" ? 135 : 190;

    if (ball.animate) {
        ball.animate(
            [
                { left: "50%", top: "92%", transform: "translate(-50%, -50%) scale(1.2)" },
                { left: `${targetXPct}%`, top: `${targetYPct}%`, transform: "translate(-50%, -50%) scale(0.7)" }
            ],
            { duration: flightDuration, easing: "ease-out", fill: "forwards" }
        );
    } else {
        ball.style.left = `${targetXPct}%`;
        ball.style.top = `${targetYPct}%`;
    }

    launcherEl.style.transform = "translateX(-50%) scale(0.88)";
    setTimeout(() => {
        launcherEl.style.transform = "translateX(-50%) scale(1)";
    }, 90);

    setTimeout(() => {
        ball.remove();
        onSnowballImpact(targetXPct, targetYPct, lockedBossHitIdx);
    }, flightDuration);
}

function spawnSnowCloud(xPct, yPct, symbol = "❄️") {
    const splat = document.createElement("div");
    splat.className = "snow-splat";
    splat.style.left = `${xPct}%`;
    splat.style.top = `${yPct}%`;
    splat.textContent = symbol;
    effectsLayerEl.appendChild(splat);
    setTimeout(() => splat.remove(), 460);
}

function showFloatingText(xPct, yPct, text, styleType) {
    const floatEl = document.createElement("div");
    const cls = styleType === "info" ? "info" : styleType ? "good" : "bad";
    floatEl.className = "floating-score " + cls;
    floatEl.style.left = `${xPct}%`;
    floatEl.style.top = `${yPct}%`;
    floatEl.textContent = text;
    effectsLayerEl.appendChild(floatEl);
    setTimeout(() => floatEl.remove(), 860);
}

function onSnowballImpact(xPct, yPct, lockedBossHitIdx) {
    if (!gameActive) return;

    spawnSnowCloud(xPct, yPct, "❄️");

    // Träffkontroll Steg 2 (Grinchen)
    if (phase === "boss") {
        if (lockedBossHitIdx !== -1) {
            hitGrinchAtSpot(lockedBossHitIdx);
        }
        return;
    }

    // Träffkontroll Steg 1 (fönsterfigurer)
    const hitMarginX = 2.5;
    const hitMarginY = 3.0;

    const hitSlot = slotStates.find(slot => {
        if (!slot.activeTarget) return false;
        const halfW = slot.win.w / 2 + hitMarginX;
        const halfH = slot.win.h / 2 + hitMarginY;
        return (
            Math.abs(xPct - slot.win.x) <= halfW &&
            Math.abs(yPct - slot.win.y) <= halfH
        );
    });

    if (!hitSlot) return;

    const hitTarget = hitSlot.activeTarget;
    hitSlot.activeTarget = null;
    clearTimeout(hitSlot.hideTimeout);

    hitSlot.targetEl.classList.remove("up");
    hitSlot.targetEl.classList.add("hit");

    score = Math.max(0, score + hitTarget.points);
    scoreLabelEl.textContent = `🎯 ${score} p`;

    if (hitTarget.kind !== "bad") {
        hitsCount++;
    }

    feedbackTextEl.textContent = hitTarget.hitText;
    showFloatingText(
        hitSlot.win.x,
        hitSlot.win.y - 6,
        hitTarget.points > 0 ? `+${hitTarget.points} p` : `${hitTarget.points} p`,
        hitTarget.points > 0
    );

    const threshold = LEVEL_SETTINGS[currentLevel].bossThreshold;
    if (phase === "stage1" && score >= threshold) {
        startBossFight(false);
    }
}

// ============================================================================
// VINST, FÖRLUST & KONFETTI
// ============================================================================
function startVictoryConfetti() {
    victoryConfettiEl.innerHTML = "";
    const symbols = ["❄️", "🎉", "✨", "🎄", "⭐", "🎊"];
    for (let i = 0; i < 36; i++) {
        const piece = document.createElement("span");
        piece.className = "confetti-piece";
        piece.textContent = symbols[i % symbols.length];
        piece.style.left = `${(Math.random() * 100).toFixed(1)}%`;
        piece.style.animationDuration = `${(Math.random() * 3 + 2.8).toFixed(2)}s`;
        piece.style.animationDelay = `-${(Math.random() * 3).toFixed(2)}s`;
        piece.style.fontSize = `${(Math.random() * 0.9 + 1.0).toFixed(2)}rem`;
        victoryConfettiEl.appendChild(piece);
    }
}

function onBossVictory(lastState) {
    clearBossTimers();
    clearProjectiles();
    gameActive = false;

    if (lastState) {
        lastState.wrapperEl.classList.add("hit");
    }

    feedbackTextEl.textContent = "🏆 GRINCHEN ÄR BESEGRAD! Du räddade Johannes skola!";

    setTimeout(() => {
        hideActiveGrinch();
        bossHudEl.classList.add("hidden");

        retryBossBtn.classList.add("hidden");
        endTitleEl.textContent = "🏆 Du besegrade Grinchen!";
        endMessageEl.textContent = `Fantastiskt jobbat! Du jagade bort Grinchen från skolgården på nivån ${LEVEL_SETTINGS[currentLevel].label} och räddade Johannes skola!`;
        endRewardEl.textContent = `❤️ Liv kvar: ${playerLives} / 3 • ❄️ Snöbollar kvar i lagret: ${getSavedSnowballs()}`;

        startVictoryConfetti();
        endModal.classList.remove("hidden");
    }, 650);
}

function onBossDefeat() {
    clearBossTimers();
    clearProjectiles();
    hideActiveGrinch();
    gameActive = false;

    feedbackTextEl.textContent = "❄️ Grinchen vann den här ronden! Försök igen direkt!";

    setTimeout(() => {
        bossHudEl.classList.add("hidden");
        victoryConfettiEl.innerHTML = "";

        retryBossBtn.classList.remove("hidden");
        endTitleEl.textContent = "❄️ Game Over!";
        endMessageEl.textContent = `Grinchens snöbollar träffade dig för många gånger (han hade ${bossHp} HP kvar). Testa bossfighten igen direkt!`;
        endRewardEl.textContent = "💡 Tips: Klicka bort Grinchens flygande snöbollar i luften innan de blir stora!";
        endModal.classList.remove("hidden");
    }, 450);
}

function finishStage1Timeout() {
    stopGameLoops();
    const threshold = LEVEL_SETTINGS[currentLevel].bossThreshold;
    victoryConfettiEl.innerHTML = "";
    retryBossBtn.classList.add("hidden");

    endTitleEl.textContent = "⏱️ Tiden är ute!";
    endMessageEl.textContent = `Du fick ${score} poäng (${hitsCount} träffar på ${throwsCount} kast). Nå ${threshold} poäng för att låsa upp bossfighten mot Grinchen!`;
    endRewardEl.textContent = ammoSnowballs > 0
        ? `Du har ${ammoSnowballs} ❄️ kvar i din snöbollshög.`
        : "Snöbollarna är slut – spela de andra spelen för att samla ihop fler! ❄️";

    endModal.classList.remove("hidden");
}

retryBossBtn.addEventListener("click", () => {
    endModal.classList.add("hidden");
    startBossFight(true);
});

playAgainBtn.addEventListener("click", () => {
    endModal.classList.add("hidden");
    victoryConfettiEl.innerHTML = "";
    startModal.classList.remove("hidden");
});

// ============================================================================
// KALIBRERINGSVERKTYG (FÖNSTER & BOSS-GÖMSTÄLLEN)
// ============================================================================
function renderWindowCalibratePreview(windowList) {
    windowsLayerEl.innerHTML = "";
    windowList.forEach((win, idx) => {
        const slot = document.createElement("div");
        slot.className = "window-slot";
        slot.style.left = `${win.x}%`;
        slot.style.top = `${win.y}%`;
        slot.style.width = `${win.w}%`;
        slot.style.height = `${win.h}%`;

        const target = document.createElement("div");
        target.className = "window-target up";
        target.textContent = idx % 2 === 0 ? "🧌" : "👺";

        slot.appendChild(target);
        windowsLayerEl.appendChild(slot);
    });
}

function exitCalibrationUI() {
    calibrateMode = null;
    calibrateToggleBtn.classList.remove("active");
    calibrateBossBtn.classList.remove("active");
    calibratePanelEl.classList.add("hidden");
    gameStageEl.classList.remove("calibrating");
}

function toggleCalibration(mode) {
    if (calibrateMode === mode) {
        exitCalibrationUI();
        startLevel(currentLevel);
        return;
    }

    stopGameLoops();
    calibrateMode = mode;
    calibratedPoints = [];

    calibrateToggleBtn.classList.toggle("active", mode === "windows");
    calibrateBossBtn.classList.toggle("active", mode === "boss");
    calibratePanelEl.classList.remove("hidden");
    gameStageEl.classList.add("calibrating");

    if (mode === "windows") {
        setBackgroundImage(STAGE1_BG);
        windowsLayerEl.classList.remove("hidden");
        bossSpotsLayerEl.classList.add("hidden");
        renderWindowCalibratePreview([]);
        calibrateHelpTextEl.innerHTML = "<strong>Kalibrera fönster (Steg 1):</strong> Klicka mitt i varje fönster på bilden så skapas <code>WINDOWS</code> nedan.";
        feedbackTextEl.textContent = "🎯 Klicka mitt i varje fönster på bilden!";
    } else {
        setBackgroundImage(BOSS_BG);
        windowsLayerEl.classList.add("hidden");
        bossSpotsLayerEl.classList.remove("hidden");
        buildBossSpotSlots(BOSS_SPOTS, true);
        calibrateHelpTextEl.innerHTML = "<strong>Kalibrera boss-gömställen (Steg 2):</strong> Klicka i ordning på 1) Vänster snödriva, 2) Mitten snöborg, 3) Höger snöhög, 4) Parkbänk, 5) Julgran. (Nuvarande punkter visas först tills du klickar.)";
        feedbackTextEl.textContent = "🏔️ Klicka ut de 5 gömställena bakom snödrivorna!";
    }

    updateCalibrateOutput();
}

function updateCalibrateOutput() {
    if (calibrateMode === "windows") {
        const lines = calibratedPoints.map(
            w => `    { x: ${w.x}, y: ${w.y}, w: ${w.w}, h: ${w.h} }`
        );
        calibrateOutputEl.value = `const WINDOWS = [\n${lines.join(",\n")}\n];`;
    } else if (calibrateMode === "boss") {
        const source = calibratedPoints.length > 0 ? calibratedPoints : BOSS_SPOTS;
        const lines = source.map(
            s => `    { name: "${s.name}", tier: "${s.tier}", x: ${s.x}, y: ${s.y}, w: ${s.w}, h: ${s.h} }`
        );
        calibrateOutputEl.value = `const BOSS_SPOTS = [\n${lines.join(",\n")}\n];`;
    }
}

calibrateToggleBtn.addEventListener("click", () => toggleCalibration("windows"));
calibrateBossBtn.addEventListener("click", () => toggleCalibration("boss"));

testBossBtn.addEventListener("click", () => {
    startModal.classList.add("hidden");
    startBossFight(false);
});

calibrateCopyBtn.addEventListener("click", () => {
    calibrateOutputEl.select();
    navigator.clipboard?.writeText(calibrateOutputEl.value);
    feedbackTextEl.textContent = "✅ Koordinaterna är kopierade! Klistra in dem högst upp i js/snobollskastning.js.";
});

calibrateClearBtn.addEventListener("click", () => {
    calibratedPoints = [];
    if (calibrateMode === "windows") {
        renderWindowCalibratePreview([]);
    } else if (calibrateMode === "boss") {
        buildBossSpotSlots([], true);
    }
    updateCalibrateOutput();
});

document.querySelectorAll(".diff-btn[data-level]").forEach(btn => {
    btn.addEventListener("click", () => {
        const level = btn.getAttribute("data-level");
        startModal.classList.add("hidden");
        startLevel(level);
    });
});
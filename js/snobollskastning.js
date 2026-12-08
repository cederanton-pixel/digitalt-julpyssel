// ============================================================================
// INSTÄLLNINGAR FÖR SKOLBILD, FÖNSTER & FIGURER
// 1. Lägg din beskurna 16:9-bild på skolan som "images/snoboll/skola.jpg"
//    (tills bilden finns på plats visas automatiskt en inbyggd testskola).
// 2. Använd knappen "🎯 Kalibrera fönster" i spelet för att klicka ut dina
//    fönster och klistra in koordinaterna i WINDOWS nedan.
// ============================================================================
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

// Figurer som dyker upp i fönstren (kan bytas mot egna .png-bilder via image: "../images/snoboll/troll.png")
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

// Inställningar för bossen (kan bytas mot egen bild via image: "../images/snoboll/boss.png")
const BOSS_CONFIG = {
    name: "👑 Jultrollskungen",
    icon: "👹",
    image: "",
    bonusPoints: 100
};

// Tempo, poänggräns för bossen och svårighetsgrad per nivå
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
        bossHp: 5,
        bossSpeed: 0.22
    },
    medium: {
        label: "Medel (Åk 2–3)",
        duration: 45,
        spawnInterval: 1000,
        stayDuration: 2300,
        maxActive: 3,
        badChance: 0.25,
        bonusChance: 0.15,
        bossThreshold: 200,
        bossHp: 7,
        bossSpeed: 0.34
    },
    hard: {
        label: "Svår (Åk 4–6)",
        duration: 45,
        spawnInterval: 780,
        stayDuration: 1800,
        maxActive: 4,
        badChance: 0.30,
        bonusChance: 0.20,
        bossThreshold: 250,
        bossHp: 10,
        bossSpeed: 0.46
    }
};

// ============================================================================
// SPELLOGIK
// ============================================================================
const startModal = document.getElementById("start-modal");
const levelLabelEl = document.getElementById("level-label");
const timerLabelEl = document.getElementById("timer-label");
const scoreLabelEl = document.getElementById("score-label");
const snowballsEl = document.getElementById("snowballs");
const gameStageEl = document.getElementById("game-stage");
const schoolBgEl = document.getElementById("school-bg");
const windowsLayerEl = document.getElementById("windows-layer");
const effectsLayerEl = document.getElementById("effects-layer");
const launcherEl = document.getElementById("snowball-launcher");
const feedbackTextEl = document.getElementById("feedback-text");

const bossHudEl = document.getElementById("boss-hud");
const bossNameEl = document.getElementById("boss-name");
const bossHpFillEl = document.getElementById("boss-hp-fill");
const bossHpTextEl = document.getElementById("boss-hp-text");
const bossEntityEl = document.getElementById("boss-entity");

const endModal = document.getElementById("end-modal");
const endTitleEl = document.getElementById("end-title");
const endMessageEl = document.getElementById("end-message");
const endRewardEl = document.getElementById("end-reward");
const playAgainBtn = document.getElementById("play-again-btn");

const calibrateToggleBtn = document.getElementById("calibrate-toggle-btn");
const calibratePanelEl = document.getElementById("calibrate-panel");
const calibrateOutputEl = document.getElementById("calibrate-output");
const calibrateCopyBtn = document.getElementById("calibrate-copy-btn");
const calibrateClearBtn = document.getElementById("calibrate-clear-btn");

const SNOWBALL_KEY = "nissarnas_snowballs";

// Inbyggd testskola om images/snoboll/skola.jpg ännu inte är inlagd
function loadFallbackSchool() {
    if (schoolBgEl.dataset.fallbackLoaded) return;
    schoolBgEl.dataset.fallbackLoaded = "true";

    const fallbackSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720">
        <rect width="1280" height="720" fill="#0f172a"/>
        <circle cx="180" cy="110" r="3" fill="#fff"/><circle cx="390" cy="80" r="4" fill="#fff"/>
        <circle cx="920" cy="95" r="3" fill="#fff"/><circle cx="1110" cy="130" r="4" fill="#fff"/>
        <rect x="240" y="220" width="800" height="400" fill="#991b1b" stroke="#7f1d1d" stroke-width="6"/>
        <polygon points="215,220 640,145 1065,220" fill="#f8fafc"/>
        <rect x="560" y="140" width="160" height="480" fill="#b45309" stroke="#78350f" stroke-width="6"/>
        <polygon points="545,140 640,55 735,140" fill="#f8fafc"/>
        <rect x="310" y="270" width="70" height="90" rx="6" fill="#0f172a" stroke="#f8fafc" stroke-width="4"/>
        <rect x="430" y="270" width="70" height="90" rx="6" fill="#0f172a" stroke="#f8fafc" stroke-width="4"/>
        <rect x="605" y="220" width="70" height="90" rx="6" fill="#0f172a" stroke="#f8fafc" stroke-width="4"/>
        <rect x="780" y="270" width="70" height="90" rx="6" fill="#0f172a" stroke="#f8fafc" stroke-width="4"/>
        <rect x="900" y="270" width="70" height="90" rx="6" fill="#0f172a" stroke="#f8fafc" stroke-width="4"/>
        <rect x="350" y="420" width="70" height="90" rx="6" fill="#0f172a" stroke="#f8fafc" stroke-width="4"/>
        <rect x="605" y="380" width="70" height="90" rx="6" fill="#0f172a" stroke="#f8fafc" stroke-width="4"/>
        <rect x="860" y="420" width="70" height="90" rx="6" fill="#0f172a" stroke="#f8fafc" stroke-width="4"/>
        <rect x="605" y="520" width="70" height="100" fill="#451a03"/>
        <rect y="605" width="1280" height="115" fill="#f8fafc"/>
    </svg>`;
    schoolBgEl.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(fallbackSvg);
}

schoolBgEl.onerror = loadFallbackSchool;
if (schoolBgEl.complete && schoolBgEl.naturalWidth === 0) {
    loadFallbackSchool();
}

function getSavedSnowballs() {
    return parseInt(localStorage.getItem(SNOWBALL_KEY) || "0", 10);
}

snowballsEl.textContent = getSavedSnowballs();

let currentLevel = "easy";
let gameActive = false;
let score = 0;
let timeLeft = 45;
let ammoSnowballs = 0;
let hitsCount = 0;
let throwsCount = 0;

let timerInterval = null;
let spawnInterval = null;
let bossMoveFrame = null;
let slotStates = []; // { win, slotEl, targetEl, activeTarget, hideTimeout }

// Boss-tillstånd
let bossSpawned = false;
let bossActive = false;
let bossDefeated = false;
let bossHp = 5;
let bossMaxHp = 5;
let bossX = 50;
let bossY = 72;
let bossDir = 1;

let isCalibrating = false;
let calibratedWindows = [];

function stopGameLoops() {
    gameActive = false;
    clearInterval(timerInterval);
    clearInterval(spawnInterval);
    cancelAnimationFrame(bossMoveFrame);
    timerInterval = null;
    spawnInterval = null;
    bossMoveFrame = null;

    bossActive = false;
    bossHudEl.classList.add("hidden");
    bossEntityEl.classList.add("hidden");
    bossEntityEl.classList.remove("boss-hit");

    slotStates.forEach(slot => {
        clearTimeout(slot.hideTimeout);
        slot.activeTarget = null;
        if (slot.targetEl) {
            slot.targetEl.classList.remove("up", "hit");
        }
    });
}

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
    currentLevel = level;
    const cfg = LEVEL_SETTINGS[level];

    score = 0;
    timeLeft = cfg.duration;
    hitsCount = 0;
    throwsCount = 0;

    bossSpawned = false;
    bossActive = false;
    bossDefeated = false;

    // Använd enbart de snöbollar eleven har tjänat ihop i de andra spelen
    ammoSnowballs = getSavedSnowballs();

    levelLabelEl.textContent = `Nivå: ${cfg.label}`;
    timerLabelEl.textContent = `⏱️ ${timeLeft}s`;
    scoreLabelEl.textContent = `🎯 ${score} p`;
    snowballsEl.textContent = ammoSnowballs;
    launcherEl.style.opacity = ammoSnowballs > 0 ? "1" : "0.25";

    feedbackTextEl.textContent = ammoSnowballs > 0
        ? `Du har ${ammoSnowballs} snöbollar! Nå ${cfg.bossThreshold} p för att locka fram bossen!`
        : "❄️ Du har 0 snöbollar! Spela de andra spelen i menyn för att tjäna ihop fler.";

    buildWindowSlots(WINDOWS);
    effectsLayerEl.innerHTML = "";
    gameActive = true;

    spawnRandomTarget();
    spawnInterval = setInterval(spawnRandomTarget, cfg.spawnInterval);

    timerInterval = setInterval(() => {
        timeLeft--;
        timerLabelEl.textContent = `⏱️ ${Math.max(0, timeLeft)}s`;

        if (timeLeft <= 0) {
            finishGame();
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
    if (!gameActive || isCalibrating || bossActive) return;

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
// BOSS-STRID
// ============================================================================
function triggerBossEncounter() {
    const cfg = LEVEL_SETTINGS[currentLevel];
    bossSpawned = true;
    bossActive = true;
    bossMaxHp = cfg.bossHp;
    bossHp = cfg.bossHp;
    bossX = 50;
    bossY = 72;
    bossDir = Math.random() < 0.5 ? 1 : -1;

    // Pausa vanliga fönsterfigurer under bossstriden
    clearInterval(spawnInterval);
    spawnInterval = null;
    slotStates.forEach(slot => {
        clearTimeout(slot.hideTimeout);
        slot.activeTarget = null;
        slot.targetEl.classList.remove("up", "hit");
    });

    // Ge +15 bonussekunder så eleven hinner strida mot bossen
    timeLeft += 15;
    timerLabelEl.textContent = `⏱️ ${timeLeft}s`;

    bossNameEl.textContent = BOSS_CONFIG.name;
    updateBossHud();
    bossHudEl.classList.remove("hidden");

    if (BOSS_CONFIG.image) {
        bossEntityEl.innerHTML = `<img src="${BOSS_CONFIG.image}" alt="" style="width:100%;height:100%;object-fit:contain;pointer-events:none;">`;
    } else {
        bossEntityEl.textContent = BOSS_CONFIG.icon;
    }

    bossEntityEl.style.left = `${bossX}%`;
    bossEntityEl.style.top = `${bossY}%`;
    bossEntityEl.classList.remove("hidden", "boss-hit");

    feedbackTextEl.textContent = `🚨 ${BOSS_CONFIG.name} har dykt upp (+15s)! Träffa honom ${bossMaxHp} gånger!`;
    animateBossMovement();
}

function updateBossHud() {
    const pct = Math.max(0, (bossHp / bossMaxHp) * 100);
    bossHpFillEl.style.width = `${pct}%`;
    bossHpTextEl.textContent = `${bossHp} / ${bossMaxHp}`;
}

function animateBossMovement() {
    if (!gameActive || !bossActive) return;

    const speed = LEVEL_SETTINGS[currentLevel].bossSpeed;
    bossX += bossDir * speed;

    if (bossX >= 82) {
        bossX = 82;
        bossDir = -1;
    } else if (bossX <= 18) {
        bossX = 18;
        bossDir = 1;
    }

    // Lätt guppande gång i snön
    const bobOffset = Math.sin(bossX * 0.35) * 1.4;
    bossEntityEl.style.left = `${bossX}%`;
    bossEntityEl.style.top = `${bossY + bobOffset}%`;

    bossMoveFrame = requestAnimationFrame(animateBossMovement);
}

// ============================================================================
// KAST & TRÄFFKONTROLL
// ============================================================================
gameStageEl.addEventListener("pointerdown", e => {
    const rect = gameStageEl.getBoundingClientRect();
    const xPct = Number((((e.clientX - rect.left) / rect.width) * 100).toFixed(1));
    const yPct = Number((((e.clientY - rect.top) / rect.height) * 100).toFixed(1));

    if (isCalibrating) {
        calibratedWindows.push({ x: xPct, y: yPct, w: 6.5, h: 13.0 });
        renderCalibratePreview(calibratedWindows);
        updateCalibrateOutput();
        return;
    }

    if (!gameActive) return;

    if (ammoSnowballs <= 0) {
        feedbackTextEl.textContent = "❄️ Slut på snöbollar! Spela de andra spelen i menyn för att tjäna ihop fler.";
        return;
    }

    ammoSnowballs--;
    throwsCount++;
    snowballsEl.textContent = ammoSnowballs;
    localStorage.setItem(SNOWBALL_KEY, ammoSnowballs.toString());

    if (ammoSnowballs <= 0) {
        launcherEl.style.opacity = "0.25";
    }

    throwSnowballTo(xPct, yPct);
});

function throwSnowballTo(targetXPct, targetYPct) {
    const ball = document.createElement("div");
    ball.className = "thrown-snowball";
    ball.style.left = "50%";
    ball.style.top = "92%";
    effectsLayerEl.appendChild(ball);

    const flightDuration = 190;

    if (ball.animate) {
        ball.animate(
            [
                { left: "50%", top: "92%", transform: "translate(-50%, -50%) scale(1.25)" },
                { left: `${targetXPct}%`, top: `${targetYPct}%`, transform: "translate(-50%, -50%) scale(0.75)" }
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
    }, 100);

    setTimeout(() => {
        ball.remove();
        onSnowballImpact(targetXPct, targetYPct);
    }, flightDuration);
}

function showFloatingText(xPct, yPct, text, isGood) {
    const floatEl = document.createElement("div");
    floatEl.className = "floating-score " + (isGood ? "good" : "bad");
    floatEl.style.left = `${xPct}%`;
    floatEl.style.top = `${yPct}%`;
    floatEl.textContent = text;
    effectsLayerEl.appendChild(floatEl);
    setTimeout(() => floatEl.remove(), 760);
}

function onSnowballImpact(xPct, yPct) {
    if (!gameActive) return;

    const splat = document.createElement("div");
    splat.className = "snow-splat";
    splat.style.left = `${xPct}%`;
    splat.style.top = `${yPct}%`;
    splat.textContent = "❄️";
    effectsLayerEl.appendChild(splat);
    setTimeout(() => splat.remove(), 460);

    // 1. Kontrollera träff på bossen om bossstriden pågår
    if (bossActive) {
        const hitBoss = Math.abs(xPct - bossX) <= 10.5 && Math.abs(yPct - bossY) <= 16.0;
        if (!hitBoss) return;

        bossHp--;
        hitsCount++;
        updateBossHud();

        bossEntityEl.classList.add("boss-hit");
        setTimeout(() => bossEntityEl.classList.remove("boss-hit"), 140);

        if (bossHp > 0) {
            score += 15;
            scoreLabelEl.textContent = `🎯 ${score} p`;
            feedbackTextEl.textContent = `💥 Träff på ${BOSS_CONFIG.name}! ${bossHp} träffar kvar!`;
            showFloatingText(bossX, bossY - 12, "💥 -1 HP (+15 p)", true);
        } else {
            bossActive = false;
            bossDefeated = true;
            cancelAnimationFrame(bossMoveFrame);

            score += BOSS_CONFIG.bonusPoints;
            scoreLabelEl.textContent = `🎯 ${score} p`;
            feedbackTextEl.textContent = `🏆 Du besegrade ${BOSS_CONFIG.name}! +${BOSS_CONFIG.bonusPoints} bonuspoäng!`;
            showFloatingText(bossX, bossY - 12, `🏆 +${BOSS_CONFIG.bonusPoints} p!`, true);

            bossEntityEl.classList.add("hidden");
            bossHudEl.classList.add("hidden");

            setTimeout(() => finishGame(), 850);
        }
        return;
    }

    // 2. Kontrollera träff på fönsterfigurer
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

    // Kontrollera om poänggränsen för bossen har uppnåtts
    const threshold = LEVEL_SETTINGS[currentLevel].bossThreshold;
    if (!bossSpawned && score >= threshold) {
        triggerBossEncounter();
    }
}

function finishGame() {
    stopGameLoops();

    const threshold = LEVEL_SETTINGS[currentLevel].bossThreshold;
    snowballsEl.textContent = ammoSnowballs;

    if (bossDefeated) {
        endTitleEl.textContent = `🏆 ${BOSS_CONFIG.name} besegrad!`;
        endMessageEl.textContent = `Vilken insats! Du nådde ${threshold} poäng, besegrade bossen och slutade på ${score} poäng (${hitsCount} träffar på ${throwsCount} kast)!`;
    } else if (bossSpawned) {
        endTitleEl.textContent = "⏱️ Bossen smet undan!";
        endMessageEl.textContent = `Du lockade fram ${BOSS_CONFIG.name} och fick ${score} poäng, men hann inte besegra honom den här gången.`;
    } else {
        endTitleEl.textContent = "🎉 Tiden är ute!";
        endMessageEl.textContent = `Du fick ${score} poäng (${hitsCount} träffar på ${throwsCount} kast). Nå ${threshold} poäng på ${LEVEL_SETTINGS[currentLevel].label} för att möta bossen!`;
    }

    endRewardEl.textContent = ammoSnowballs > 0
        ? `Du har ${ammoSnowballs} ❄️ kvar i din snöbollshög.`
        : "Snöbollarna är slut – spela de andra spelen för att samla ihop fler! ❄️";

    endModal.classList.remove("hidden");
}

playAgainBtn.addEventListener("click", () => {
    endModal.classList.add("hidden");
    startModal.classList.remove("hidden");
});

// ============================================================================
// KALIBRERINGSVERKTYG FÖR FÖNSTER
// ============================================================================
function renderCalibratePreview(windowList) {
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

calibrateToggleBtn.addEventListener("click", () => {
    isCalibrating = !isCalibrating;
    calibrateToggleBtn.classList.toggle("active", isCalibrating);
    calibratePanelEl.classList.toggle("hidden", !isCalibrating);
    gameStageEl.classList.toggle("calibrating", isCalibrating);

    if (isCalibrating) {
        stopGameLoops();
        calibratedWindows = [];
        updateCalibrateOutput();
        renderCalibratePreview([]);
        feedbackTextEl.textContent = "🎯 Klicka mitt i varje fönster på bilden!";
    } else {
        startLevel(currentLevel);
    }
});

function updateCalibrateOutput() {
    const lines = calibratedWindows.map(
        w => `    { x: ${w.x}, y: ${w.y}, w: ${w.w}, h: ${w.h} }`
    );
    calibrateOutputEl.value = `const WINDOWS = [\n${lines.join(",\n")}\n];`;
}

calibrateCopyBtn.addEventListener("click", () => {
    calibrateOutputEl.select();
    navigator.clipboard?.writeText(calibrateOutputEl.value);
    feedbackTextEl.textContent = "✅ Koordinaterna är kopierade! Klistra in dem högst upp i js/snobollskastning.js.";
});

calibrateClearBtn.addEventListener("click", () => {
    calibratedWindows = [];
    renderCalibratePreview([]);
    updateCalibrateOutput();
});

document.querySelectorAll(".diff-btn[data-level]").forEach(btn => {
    btn.addEventListener("click", () => {
        const level = btn.getAttribute("data-level");
        startModal.classList.add("hidden");
        startLevel(level);
    });
});
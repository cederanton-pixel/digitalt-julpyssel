const board = document.getElementById("game-board");
const player = document.getElementById("player");
const obstacles = document.querySelectorAll(".obstacle");
const chimneys = document.querySelectorAll(".chimney");

const livesEl = document.getElementById("lives");
const scoreEl = document.getElementById("score");
const snowballsEl = document.getElementById("snowballs");
const startModal = document.getElementById("start-modal");
const mathModal = document.getElementById("math-modal");
const endModal = document.getElementById("end-modal");
const endTitleEl = document.getElementById("end-title");
const endMessageEl = document.getElementById("end-message");
const endRewardEl = document.getElementById("end-reward");
const chimneyTitleEl = document.getElementById("chimney-title");
const mathTimerEl = document.getElementById("math-timer");
const mathQuestionEl = document.getElementById("math-question");
const mathFeedbackEl = document.getElementById("math-feedback");
const mathOptionsEl = document.getElementById("math-options");

let playerX = 12;
let playerY = 12;
const playerSize = 36;
const speed = 3;
let isPaused = true;
let isInvulnerable = false;

let lives = 3;
let completedHouses = 0;
let currentDifficulty = "easy";
let activeChimney = null;
let questionTimer = null;
let timeLeft = 30;
let kids = [];
let scatterTimer = 0;

// Läs in sparade snöbollar från localStorage
const SNOWBALL_KEY = "nissarnas_snowballs";
function getSnowballs() {
    return parseInt(localStorage.getItem(SNOWBALL_KEY) || "0", 10);
}
function addSnowballs(amount) {
    const updated = getSnowballs() + amount;
    localStorage.setItem(SNOWBALL_KEY, updated.toString());
    if (snowballsEl) snowballsEl.textContent = updated;
    return updated;
}
if (snowballsEl) snowballsEl.textContent = getSnowballs();

// Håller koll på vilka riktningar som hålls nedtryckta
const activeKeys = {
    up: false,
    down: false,
    left: false,
    right: false
};

function updatePlayerPosition() {
    player.style.left = playerX + "px";
    player.style.top = playerY + "px";
}

// Kontrollerar om en rektangel krockar med ett annat element
function isColliding(x, y, targetElement, margin = 0) {
    const targetX = targetElement.offsetLeft;
    const targetY = targetElement.offsetTop;
    const targetW = targetElement.offsetWidth;
    const targetH = targetElement.offsetHeight;

    return (
        x + margin < targetX + targetW &&
        x + playerSize - margin > targetX &&
        y + margin < targetY + targetH &&
        y + playerSize - margin > targetY
    );
}

// Kontrollerar kollision mot spelplanens kanter och alla hus
function canMoveTo(newX, newY) {
    if (newX < 0 || newX + playerSize > board.offsetWidth ||
        newY < 0 || newY + playerSize > board.offsetHeight) {
        return false;
    }

    // Hinder (husen) - 4px marginal gör det lättare att runda hörn
    for (const obstacle of obstacles) {
        if (isColliding(newX, newY, obstacle, 4)) {
            return false;
        }
    }

    return true;
}

// Kontrollerar om Tomten nuddar en skorsten
function checkChimneys() {
    for (const chimney of chimneys) {
        if (!chimney.classList.contains("completed") && isColliding(playerX, playerY, chimney, 4)) {
            openChimneyChallenge(chimney);
            break;
        }
    }
}

// Starta spelet när elev väljer svårighetsgrad
document.querySelectorAll(".diff-btn[data-level]").forEach(btn => {
    btn.addEventListener("click", () => {
        currentDifficulty = btn.getAttribute("data-level");
        setupKids(currentDifficulty);
        startModal.classList.add("hidden");
        isPaused = false;
    });
});

// Generera mattetal utifrån svårighetsgrad
function generateMathProblem(level) {
    let question = "";
    let answer = 0;

    if (level === "easy") {
        // F–1: Addition och subtraktion upp till 10
        const isAdd = Math.random() < 0.5;
        if (isAdd) {
            const a = Math.floor(Math.random() * 6) + 1;
            const b = Math.floor(Math.random() * 5) + 1;
            question = `${a} + ${b} = ?`;
            answer = a + b;
        } else {
            const a = Math.floor(Math.random() * 6) + 4;
            const b = Math.floor(Math.random() * a) + 1;
            question = `${a} - ${b} = ?`;
            answer = a - b;
        }
    } else if (level === "medium") {
        // Åk 2–3: Addition/subtraktion upp till 40 eller enklare multiplikation
        const type = Math.floor(Math.random() * 3);
        if (type === 0) {
            const a = Math.floor(Math.random() * 20) + 10;
            const b = Math.floor(Math.random() * 15) + 5;
            question = `${a} + ${b} = ?`;
            answer = a + b;
        } else if (type === 1) {
            const a = Math.floor(Math.random() * 20) + 15;
            const b = Math.floor(Math.random() * 12) + 3;
            question = `${a} - ${b} = ?`;
            answer = a - b;
        } else {
            const tables = [2, 3, 4, 5, 10];
            const a = tables[Math.floor(Math.random() * tables.length)];
            const b = Math.floor(Math.random() * 9) + 2;
            question = `${a} × ${b} = ?`;
            answer = a * b;
        }
    } else {
        // Åk 4–6: Multiplikation, division eller tvåstegstal
        const type = Math.floor(Math.random() * 3);
        if (type === 0) {
            const a = Math.floor(Math.random() * 7) + 4;
            const b = Math.floor(Math.random() * 8) + 3;
            question = `${a} × ${b} = ?`;
            answer = a * b;
        } else if (type === 1) {
            const divisor = Math.floor(Math.random() * 7) + 3;
            const quotient = Math.floor(Math.random() * 8) + 2;
            const dividend = divisor * quotient;
            question = `${dividend} / ${divisor} = ?`;
            answer = quotient;
        } else {
            const a = Math.floor(Math.random() * 5) + 3;
            const b = Math.floor(Math.random() * 5) + 2;
            const c = Math.floor(Math.random() * 10) + 1;
            question = `${a} × ${b} + ${c} = ?`;
            answer = a * b + c;
        }
    }

    // Skapa 3 unika felaktiga svarsalternativ
    const options = new Set([answer]);
    const offsets = [-3, -2, -1, 1, 2, 3, 4, 5, 10];
    while (options.size < 4) {
        const offset = offsets[Math.floor(Math.random() * offsets.length)];
        const wrong = answer + offset;
        if (wrong >= 0 && wrong !== answer) {
            options.add(wrong);
        }
    }

    const shuffledOptions = Array.from(options).sort(() => Math.random() - 0.5);
    return { question, answer, options: shuffledOptions };
}

function openChimneyChallenge(chimney) {
    isPaused = true;
    resetMovement();
    activeChimney = chimney;

    const chimneyId = chimney.getAttribute("data-id");
    chimneyTitleEl.textContent = `🏠 Hus ${chimneyId}`;
    mathFeedbackEl.textContent = "";
    mathFeedbackEl.className = "feedback-text";

    const problem = generateMathProblem(currentDifficulty);
    mathQuestionEl.textContent = problem.question;
    mathOptionsEl.innerHTML = "";

    problem.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.textContent = opt;
        btn.addEventListener("click", () => handleMathAnswer(opt === problem.answer));
        mathOptionsEl.appendChild(btn);
    });

    // Starta nedräkning beroende på svårighetsgrad (30s lätt, 20s medel, 10s svår)
    const timeLimits = { easy: 30, medium: 20, hard: 10 };
    timeLeft = timeLimits[currentDifficulty] || 30;
    const warningThreshold = Math.min(10, Math.ceil(timeLeft / 2));

    mathTimerEl.textContent = `⏱️ ${timeLeft}s`;
    mathTimerEl.classList.remove("warning");
    mathModal.classList.remove("hidden");

    clearInterval(questionTimer);
    questionTimer = setInterval(() => {
        timeLeft--;
        mathTimerEl.textContent = `⏱️ ${timeLeft}s`;
        if (timeLeft <= warningThreshold) {
            mathTimerEl.classList.add("warning");
        }
        if (timeLeft <= 0) {
            handleMathAnswer(false, true);
        }
    }, 1000);
}

function handleMathAnswer(isCorrect, isTimeout = false) {
    clearInterval(questionTimer);

    // Lås svarsknapparna direkt efter klick
    mathOptionsEl.querySelectorAll("button").forEach(b => (b.disabled = true));

    if (isCorrect) {
        mathFeedbackEl.textContent = "Rätt svar! Klappen är levererad 🎁";
        mathFeedbackEl.classList.add("feedback-good");

        activeChimney.classList.add("completed");
        completedHouses++;
        scoreEl.textContent = completedHouses;
        scatterKidsAway();

        setTimeout(() => {
            mathModal.classList.add("hidden");
            if (completedHouses >= 5) {
                showEndScreen(true);
            } else {
                isPaused = false;
            }
        }, 900);
    } else {
        lives--;
        livesEl.textContent = lives;
        mathFeedbackEl.textContent = isTimeout
            ? "Tiden tog slut! Du förlorade ett liv."
            : "Fel svar! Du kastades ut från taket.";
        mathFeedbackEl.classList.add("feedback-bad");

        setTimeout(() => {
            mathModal.classList.add("hidden");
            if (lives <= 0) {
                showEndScreen(false);
            } else {
                bounceBackFromChimney(activeChimney);
                isPaused = false;
            }
        }, 1000);
    }
}

// Flyttar bort Tomten från skorstenen vid fel svar så den inte triggas direkt igen
function bounceBackFromChimney(chimney) {
    const chimneyCenterX = chimney.offsetLeft + chimney.offsetWidth / 2;
    const chimneyCenterY = chimney.offsetTop + chimney.offsetHeight / 2;
    const playerCenterX = playerX + playerSize / 2;
    const playerCenterY = playerY + playerSize / 2;

    const dx = playerCenterX - chimneyCenterX;
    const dy = playerCenterY - chimneyCenterY;
    const dist = Math.hypot(dx, dy) || 1;

    const pushDist = 35;
    const targetX = Math.round(playerX + (dx / dist) * pushDist);
    const targetY = Math.round(playerY + (dy / dist) * pushDist);

    if (canMoveTo(targetX, targetY)) {
        playerX = targetX;
        playerY = targetY;
    } else {
        const fallbacks = [
            { x: playerX, y: playerY + 35 },
            { x: playerX, y: playerY - 35 },
            { x: playerX + 35, y: playerY },
            { x: playerX - 35, y: playerY }
        ];
        for (const pos of fallbacks) {
            if (canMoveTo(pos.x, pos.y)) {
                playerX = pos.x;
                playerY = pos.y;
                break;
            }
        }
    }
    updatePlayerPosition();
}

function resetMovement() {
    activeKeys.up = false;
    activeKeys.down = false;
    activeKeys.left = false;
    activeKeys.right = false;
}

// Skapa patrullerande barn på gatorna beroende på svårighetsgrad
function setupKids(level) {
    kids.forEach(k => k.element.remove());
    kids = [];
    scatterTimer = 0;

    const kidSpeed = level === "easy" ? 1.1 : level === "medium" ? 1.5 : 2.0;

    const routes = [
        { emoji: "👧", x: 40, y: 165, axis: "x", min: 30, max: 530, dir: 1, speed: kidSpeed },
        { emoji: "👦", x: 190, y: 160, axis: "y", min: 155, max: 350, dir: 1, speed: kidSpeed * 0.9 }
    ];

    if (level !== "easy") {
        routes.push({ emoji: "🧒", x: 520, y: 345, axis: "x", min: 40, max: 525, dir: -1, speed: kidSpeed });
    }

    routes.forEach(route => {
        const el = document.createElement("div");
        el.className = "kid";
        el.textContent = route.emoji;
        el.style.left = route.x + "px";
        el.style.top = route.y + "px";
        board.appendChild(el);
        kids.push({ ...route, element: el });
    });
}

function scatterKidsAway() {
    scatterTimer = 150; // Barnen går bort från Tomten i ca 2,5 sekunder
}

function updateKids() {
    if (scatterTimer > 0) {
        scatterTimer--;
    }

    const chaseRange = currentDifficulty === "easy" ? 150 : currentDifficulty === "medium" ? 200 : 250;

    for (const kid of kids) {
        const prevX = kid.x;
        const prevY = kid.y;
        const dx = playerX - kid.x;
        const dy = playerY - kid.y;
        const dist = Math.hypot(dx, dy) || 1;

        if (scatterTimer > 0) {
            // Gå bort från Tomten efter en klarad skorsten
            const fleeSpeed = kid.speed * 1.1;
            const nextX = kid.x - (dx / dist) * fleeSpeed;
            const nextY = kid.y - (dy / dist) * fleeSpeed;
            if (canMoveTo(nextX, kid.y)) kid.x = nextX;
            if (canMoveTo(kid.x, nextY)) kid.y = nextY;

            // Vänd patrullriktningen bort från Tomten
            kid.dir = kid.axis === "x" ? (dx > 0 ? -1 : 1) : (dy > 0 ? -1 : 1);
        } else if (!isInvulnerable && dist < chaseRange) {
            // Följ efter Tomten när han kommer nära
            const chaseSpeed = kid.speed * 0.85;
            const nextX = kid.x + (dx / dist) * chaseSpeed;
            const nextY = kid.y + (dy / dist) * chaseSpeed;
            if (canMoveTo(nextX, kid.y)) kid.x = nextX;
            if (canMoveTo(kid.x, nextY)) kid.y = nextY;

            // Glid längs husväggen om ett hus blockerar raka vägen
            if (Math.hypot(kid.x - prevX, kid.y - prevY) < chaseSpeed * 0.35) {
                const slideX = kid.x + kid.speed * kid.dir * 0.8;
                if (canMoveTo(slideX, kid.y)) {
                    kid.x = slideX;
                } else {
                    kid.dir *= -1;
                }
            }
        } else {
            // Vanlig patrullering när Tomten är utom synhåll
            if (kid.axis === "x") {
                kid.x += kid.speed * kid.dir;
                if (kid.x >= kid.max) { kid.x = kid.max; kid.dir = -1; }
                if (kid.x <= kid.min) { kid.x = kid.min; kid.dir = 1; }
            } else {
                kid.y += kid.speed * kid.dir;
                if (kid.y >= kid.max) { kid.y = kid.max; kid.dir = -1; }
                if (kid.y <= kid.min) { kid.y = kid.min; kid.dir = 1; }
            }
        }

        kid.element.style.left = kid.x + "px";
        kid.element.style.top = kid.y + "px";

        if (!isInvulnerable && isColliding(playerX, playerY, kid.element, 6)) {
            handleSpottedByKid();
            break;
        }
    }
}

function handleSpottedByKid() {
    lives--;
    livesEl.textContent = lives;
    resetMovement();

    if (lives <= 0) {
        isPaused = true;
        showEndScreen(false);
        return;
    }

    // Skicka tillbaka Tomten till start och ge 1,5 sekunders skydd
    playerX = 12;
    playerY = 12;
    updatePlayerPosition();

    isInvulnerable = true;
    player.classList.add("invulnerable");

    const banner = document.createElement("div");
    banner.className = "alert-banner";
    banner.textContent = "👀 Ett barn såg dig! -1 liv";
    board.appendChild(banner);

    setTimeout(() => banner.remove(), 1400);
    setTimeout(() => {
        isInvulnerable = false;
        player.classList.remove("invulnerable");
    }, 1500);
}

function showEndScreen(isWin) {
    isPaused = true;
    resetMovement();

    if (isWin) {
        const totalSnowballs = addSnowballs(2);
        endTitleEl.textContent = "🎉 Grattis!";
        endMessageEl.textContent = "Tomten lyckades leverera klappar i alla 5 skorstenarna utan att bli avslöjad!";
        endRewardEl.textContent = `Belöning: +2 ❄️ (Totalt: ${totalSnowballs} snöbollar)`;
    } else {
        endTitleEl.textContent = "🙈 Upptäckt!";
        endMessageEl.textContent = "Liven tog slut innan alla klappar hann delas ut.";
        endRewardEl.textContent = `Du klarade ${completedHouses} av 5 skorstenar.`;
    }

    endModal.classList.remove("hidden");
}

document.getElementById("play-again-btn").addEventListener("click", () => {
    window.location.reload();
});

// Huvudloop för rörelse
function gameLoop() {
    if (!isPaused) {
        let nextX = playerX;
        let nextY = playerY;

        if (activeKeys.up) nextY -= speed;
        if (activeKeys.down) nextY += speed;
        if (activeKeys.left) nextX -= speed;
        if (activeKeys.right) nextX += speed;

        // Testar X och Y separat så Tomten kan glida längs husväggar
        if (canMoveTo(nextX, playerY)) {
            playerX = nextX;
        }
        if (canMoveTo(playerX, nextY)) {
            playerY = nextY;
        }

        updatePlayerPosition();
        checkChimneys();
        updateKids();
    }

    requestAnimationFrame(gameLoop);
}

// Tangentbordsstyrning (Dator / Chromebook)
window.addEventListener("keydown", (e) => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
    }
    if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") activeKeys.up = true;
    if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") activeKeys.down = true;
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") activeKeys.left = true;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") activeKeys.right = true;
});

window.addEventListener("keyup", (e) => {
    if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") activeKeys.up = false;
    if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") activeKeys.down = false;
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") activeKeys.left = false;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") activeKeys.right = false;
});

// Touch- och musknappar (iPad / Mobil)
function bindDpadButton(btnId, direction) {
    const btn = document.getElementById(btnId);
    if (!btn) return;

    const startMove = (e) => {
        e.preventDefault();
        activeKeys[direction] = true;
    };
    const stopMove = (e) => {
        e.preventDefault();
        activeKeys[direction] = false;
    };

    btn.addEventListener("touchstart", startMove, { passive: false });
    btn.addEventListener("touchend", stopMove, { passive: false });
    btn.addEventListener("touchcancel", stopMove, { passive: false });
    btn.addEventListener("mousedown", startMove);
    btn.addEventListener("mouseup", stopMove);
    btn.addEventListener("mouseleave", stopMove);
}

bindDpadButton("btn-up", "up");
bindDpadButton("btn-down", "down");
bindDpadButton("btn-left", "left");
bindDpadButton("btn-right", "right");

// Starta spelet
updatePlayerPosition();
gameLoop();
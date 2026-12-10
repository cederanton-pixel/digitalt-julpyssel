const gridEl = document.getElementById("workshop-grid");
const startModal = document.getElementById("start-modal");
const levelLabelEl = document.getElementById("level-label");
const loopBtn = document.getElementById("loop-btn");
const snowballsEl = document.getElementById("snowballs");
const statusBannerEl = document.getElementById("status-banner");
const sequenceEl = document.getElementById("code-sequence");
const blockCountEl = document.getElementById("block-count");
const runBtn = document.getElementById("run-btn");
const undoBtn = document.getElementById("undo-btn");
const clearBtn = document.getElementById("clear-btn");
const endModal = document.getElementById("end-modal");
const endTitleEl = document.getElementById("end-title");
const endMessageEl = document.getElementById("end-message");
const endRewardEl = document.getElementById("end-reward");
const nextBtn = document.getElementById("next-btn");

const timerEl = document.getElementById("timer");
const SNOWBALL_KEY = "nissarnas_snowballs";

let elapsedSeconds = 0;
let timerInterval = null;

function getSnowballs() {
    return parseInt(localStorage.getItem(SNOWBALL_KEY) || "0", 10);
}

function addSnowballs(amount) {
    const updated = getSnowballs() + amount;
    localStorage.setItem(SNOWBALL_KEY, updated.toString());
    snowballsEl.textContent = updated;
    return updated;
}

snowballsEl.textContent = getSnowballs();

function formatTime(totalSeconds) {
    const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const secs = String(totalSeconds % 60).padStart(2, "0");
    return `${mins}:${secs}`;
}

function startTimer() {
    stopTimer();
    timerEl.textContent = formatTime(elapsedSeconds);
    timerInterval = setInterval(() => {
        elapsedSeconds++;
        timerEl.textContent = formatTime(elapsedSeconds);
    }, 1000);
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

const DIR_ICONS = {
    UP: "⬆️",
    DOWN: "⬇️",
    LEFT: "⬅️",
    RIGHT: "➡️"
};

const DIR_LABELS = {
    UP: "Upp",
    DOWN: "Ner",
    LEFT: "Vänster",
    RIGHT: "Höger"
};

const DIR_ORDER = ["RIGHT", "DOWN", "LEFT", "UP"];

// 3 banor per svårighetsgrad (5x5, 7x7 och 10x10)
const LEVELS = {
    easy: [
        {
            size: 5,
            wallIcon: "⚙️",
            start: { r: 0, c: 0 },
            goal: { r: 4, c: 4 },
            walls: [[0, 2], [1, 2], [3, 1], [3, 2], [2, 4]],
            stains: [],
            conveyors: []
        },
        {
            size: 5,
            wallIcon: "⚙️",
            start: { r: 4, c: 0 },
            goal: { r: 0, c: 4 },
            walls: [[2, 0], [2, 1], [1, 3], [2, 3], [4, 2]],
            stains: [],
            conveyors: []
        },
        {
            size: 5,
            wallIcon: "⚙️",
            start: { r: 0, c: 4 },
            goal: { r: 4, c: 0 },
            walls: [[0, 1], [1, 3], [2, 1], [2, 2], [3, 3]],
            stains: [],
            conveyors: []
        }
    ],
    medium: [
        {
            size: 7,
            wallIcon: "⚙️",
            start: { r: 0, c: 0 },
            goal: { r: 6, c: 6 },
            walls: [
                [1, 0], [1, 1], [1, 2], [1, 3], [1, 4],
                [3, 2], [3, 3], [3, 4], [3, 5], [3, 6],
                [5, 0], [5, 1], [5, 2], [5, 3], [5, 4]
            ],
            stains: [],
            conveyors: []
        },
        {
            size: 7,
            wallIcon: "⚙️",
            start: { r: 6, c: 0 },
            goal: { r: 0, c: 6 },
            walls: [
                [2, 1], [3, 1], [4, 1], [5, 1], [6, 1],
                [0, 3], [1, 3], [2, 3], [3, 3], [4, 3],
                [2, 5], [3, 5], [4, 5], [5, 5], [6, 5]
            ],
            stains: [],
            conveyors: []
        },
        {
            size: 7,
            wallIcon: "⚙️",
            start: { r: 0, c: 0 },
            goal: { r: 3, c: 3 },
            walls: [
                [1, 0], [1, 1], [1, 2], [1, 3], [1, 4], [1, 5],
                [2, 5], [3, 5], [4, 5], [5, 5],
                [5, 1], [5, 2], [5, 3], [5, 4],
                [3, 1], [4, 1]
            ],
            stains: [],
            conveyors: []
        }
    ],
    hard: [
        {
            size: 10,
            wallIcon: "⚙️",
            start: { r: 0, c: 0 },
            goal: { r: 9, c: 9 },
            walls: [
                [1, 0], [1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [1, 7],
                [3, 2], [3, 3], [3, 4], [3, 5], [3, 6], [3, 7], [3, 8], [3, 9],
                [5, 0], [5, 1], [5, 2], [5, 3], [5, 4], [5, 5], [5, 6], [5, 7],
                [7, 2], [7, 3], [7, 4], [7, 5], [7, 6], [7, 7], [7, 8], [7, 9]
            ],
            stains: [
                [0, 9], [5, 8], [8, 3], [8, 8], [9, 6]
            ],
            conveyors: []
        },
        {
            size: 10,
            wallIcon: "⚙️",
            start: { r: 9, c: 0 },
            goal: { r: 0, c: 9 },
            walls: [
                [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1],
                [0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3],
                [2, 5], [3, 5], [4, 5], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5],
                [0, 7], [1, 7], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7], [7, 7]
            ],
            stains: [
                [1, 1], [1, 5], [2, 8], [4, 9], [7, 8]
            ],
            conveyors: []
        },
        {
            size: 10,
            wallIcon: "⚙️",
            start: { r: 0, c: 0 },
            goal: { r: 9, c: 0 },
            walls: [
                [4, 0], [4, 1], [4, 2], [4, 3], [4, 4], [4, 5], [4, 6], [4, 7],
                [5, 0], [5, 1], [5, 2], [5, 3], [5, 4], [5, 5], [5, 6], [5, 7],
                [1, 3], [2, 3], [1, 6], [2, 6],
                [7, 3], [8, 3], [7, 6], [8, 6]
            ],
            stains: [
                [0, 2], [3, 5], [3, 8], [6, 5], [8, 8], [9, 4]
            ],
            conveyors: []
        }
    ]
};

let currentDifficulty = "easy";
let currentStageIndex = 0;
let santaPos = { r: 0, c: 0 };
let program = []; // Varje post: { type: "STEP", dir: "RIGHT" } eller { type: "LOOP", count: 3, dir: "RIGHT" }
let isRunning = false;

function getCurrentLevel() {
    return LEVELS[currentDifficulty][currentStageIndex];
}

function loadStage(difficulty, stageIndex) {
    currentDifficulty = difficulty;
    currentStageIndex = stageIndex;
    const level = getCurrentLevel();

    santaPos = { ...level.start };
    program = [];

    const diffNames = { easy: "Lätt", medium: "Medel", hard: "Svår" };
    levelLabelEl.textContent = `${diffNames[difficulty]} – Bana ${stageIndex + 1}/3`;
    loopBtn.classList.toggle("hidden", difficulty !== "hard");

    statusBannerEl.textContent = difficulty === "hard"
        ? "Tips: Använd 🔁 Upprepa och undvik kugghjulen och de mörka fläckarna!"
        : "Planera hela vägen till dörren och tryck på Kör!";

    if (stageIndex === 0) {
        elapsedSeconds = 0;
        startTimer();
    }

    renderBoard();
    renderProgram();
}

function renderBoard() {
    const level = getCurrentLevel();
    const size = level.size;

    gridEl.style.setProperty("--grid-size", size);
    gridEl.innerHTML = "";

    for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
            const cell = document.createElement("div");
            cell.className = "grid-cell";

            const isWall = level.walls.some(([wr, wc]) => wr === r && wc === c);
            const isStain = (level.stains || []).some(([sr, sc]) => sr === r && sc === c);
            const conveyor = level.conveyors.find(cv => cv.r === r && cv.c === c);
            const isGoal = level.goal.r === r && level.goal.c === c;
            const isSanta = santaPos.r === r && santaPos.c === c;

            if (isWall) {
                cell.classList.add("wall");
                cell.textContent = level.wallIcon;
            } else if (isStain) {
                cell.classList.add("stain");
                cell.innerHTML = `<svg viewBox="0 0 40 40" width="76%" height="76%" aria-hidden="true"><path d="M12 10 C18 6, 28 8, 31 14 C35 20, 32 30, 25 32 C18 35, 9 32, 8 25 C6 19, 8 13, 12 10 Z" fill="#1e1b18" stroke="#0c0a09" stroke-width="1.5"/><circle cx="32" cy="10" r="2.3" fill="#1e1b18"/><circle cx="9" cy="31" r="1.8" fill="#1e1b18"/></svg>`;
            } else {
                if (conveyor) {
                    cell.classList.add("conveyor");
                    const arrow = document.createElement("span");
                    arrow.className = "conveyor-arrow";
                    arrow.textContent = DIR_ICONS[conveyor.dir];
                    cell.appendChild(arrow);
                }

                if (isGoal) {
                    cell.classList.add("goal");
                    if (!isSanta) cell.append("🚪");
                }

                if (isSanta) {
                    cell.append("🎅");
                }
            }

            gridEl.appendChild(cell);
        }
    }
}

function renderProgram() {
    blockCountEl.textContent = program.length;
    sequenceEl.innerHTML = "";

    if (program.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-msg";
        empty.textContent = "Tryck på pilarna ovan för att lägga till steg...";
        sequenceEl.appendChild(empty);
        return;
    }

    program.forEach((block, index) => {
        const el = document.createElement("div");
        el.className = "code-block";
        el.dataset.index = index;

        if (block.type === "STEP") {
            el.textContent = `${DIR_ICONS[block.dir]} ${DIR_LABELS[block.dir]}`;
            el.title = "Tryck för att ta bort";
            el.addEventListener("click", () => {
                if (isRunning) return;
                program.splice(index, 1);
                renderProgram();
            });
        } else if (block.type === "LOOP") {
            el.classList.add("loop-block");

            const label = document.createElement("span");
            label.textContent = "🔁";

            const countBtn = document.createElement("button");
            countBtn.type = "button";
            countBtn.className = "loop-chip";
            countBtn.textContent = `${block.count}×`;
            countBtn.title = "Tryck för att ändra antal";
            countBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                if (isRunning) return;
                block.count = block.count >= 8 ? 2 : block.count + 1;
                renderProgram();
            });

            const dirBtn = document.createElement("button");
            dirBtn.type = "button";
            dirBtn.className = "loop-chip";
            dirBtn.textContent = DIR_ICONS[block.dir];
            dirBtn.title = "Tryck för att byta riktning";
            dirBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                if (isRunning) return;
                const nextDirIdx = (DIR_ORDER.indexOf(block.dir) + 1) % DIR_ORDER.length;
                block.dir = DIR_ORDER[nextDirIdx];
                renderProgram();
            });

            const removeX = document.createElement("span");
            removeX.className = "remove-block-x";
            removeX.textContent = "✕";
            removeX.title = "Ta bort block";
            removeX.addEventListener("click", (e) => {
                e.stopPropagation();
                if (isRunning) return;
                program.splice(index, 1);
                renderProgram();
            });

            el.append(label, countBtn, dirBtn, removeX);
        }

        sequenceEl.appendChild(el);
    });

    sequenceEl.scrollTop = sequenceEl.scrollHeight;
}

// Lägg till kommandon i programmet
document.querySelectorAll(".cmd-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        if (isRunning) return;
        const cmd = btn.getAttribute("data-cmd");

        if (cmd === "LOOP") {
            program.push({ type: "LOOP", count: 3, dir: "RIGHT" });
        } else {
            program.push({ type: "STEP", dir: cmd });
        }

        renderProgram();
    });
});

undoBtn.addEventListener("click", () => {
    if (isRunning || program.length === 0) return;
    program.pop();
    renderProgram();
});

clearBtn.addEventListener("click", () => {
    if (isRunning) return;
    program = [];
    renderProgram();
});

const DELTAS = {
    UP: { dr: -1, dc: 0 },
    DOWN: { dr: 1, dc: 0 },
    LEFT: { dr: 0, dc: -1 },
    RIGHT: { dr: 0, dc: 1 }
};

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function setStatus(text, type = "") {
    statusBannerEl.textContent = text;
    statusBannerEl.className = "status-text";
    if (type) statusBannerEl.classList.add(type);
}

function setControlsDisabled(disabled) {
    document.querySelectorAll(".cmd-btn").forEach(btn => (btn.disabled = disabled));
    runBtn.disabled = disabled;
    undoBtn.disabled = disabled;
    clearBtn.disabled = disabled;
}

function highlightBlock(index, state = "") {
    document.querySelectorAll(".code-block").forEach(el => {
        el.classList.remove("active-step", "error-step");
    });
    if (index === null) return;

    const target = sequenceEl.querySelector(`.code-block[data-index="${index}"]`);
    if (target) {
        if (state === "active") target.classList.add("active-step");
        if (state === "error") target.classList.add("error-step");
        target.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
}

function isValidCell(r, c, level) {
    if (r < 0 || r >= level.size || c < 0 || c >= level.size) {
        return false;
    }
    const hitsWall = level.walls.some(([wr, wc]) => wr === r && wc === c);
    const hitsStain = (level.stains || []).some(([sr, sc]) => sr === r && sc === c);
    return !hitsWall && !hitsStain;
}

// Packar upp både vanliga steg och loopar till en lista av enskilda förflyttningar
function expandProgram() {
    const steps = [];
    program.forEach((block, blockIndex) => {
        if (block.type === "STEP") {
            steps.push({ dir: block.dir, blockIndex });
        } else if (block.type === "LOOP") {
            for (let i = 0; i < block.count; i++) {
                steps.push({ dir: block.dir, blockIndex });
            }
        }
    });
    return steps;
}

async function handleCrash(blockIndex, message) {
    highlightBlock(blockIndex, "error");
    setStatus(message, "error");
    await sleep(1200);

    const level = getCurrentLevel();
    santaPos = { ...level.start };
    renderBoard();
    highlightBlock(null);
    setStatus("Justera din kod och tryck på Kör igen!");
    isRunning = false;
    setControlsDisabled(false);
}

function handleStageWin() {
    stopTimer();
    highlightBlock(null);
    setStatus("Snyggt jobbat! Tomten hittade ut!", "success");
    isRunning = false;
    setControlsDisabled(false);

    const isLastStage = currentStageIndex >= LEVELS[currentDifficulty].length - 1;
    if (!isLastStage) {
        endTitleEl.textContent = `🎉 Bana ${currentStageIndex + 1}/3 klarad!`;
        endMessageEl.textContent = `Tid hittills: ${formatTime(elapsedSeconds)}. Redo för nästa utmaning?`;
        endRewardEl.textContent = "";
        nextBtn.textContent = "Nästa bana";
        nextBtn.dataset.action = "next";
    } else {
        const earned = 3;
        const totalSnowballs = addSnowballs(earned);

        endTitleEl.textContent = "🏆 Alla banor klara!";
        endMessageEl.textContent = `Grymt! Du klarade alla 3 banorna på ${formatTime(elapsedSeconds)}!`;
        endRewardEl.textContent = `Belöning: +3 ❄️ (Totalt: ${totalSnowballs} snöbollar)`;
        nextBtn.textContent = "Spela igen";
        nextBtn.dataset.action = "restart";
    }

    endModal.classList.remove("hidden");
}

async function runProgram() {
    if (isRunning) return;
    if (program.length === 0) {
        setStatus("Lägg till minst ett kodblock först!", "error");
        return;
    }

    const level = getCurrentLevel();
    santaPos = { ...level.start };
    renderBoard();

    isRunning = true;
    setControlsDisabled(true);
    setStatus("Kör programmet...");

    const steps = expandProgram();

    for (const step of steps) {
        highlightBlock(step.blockIndex, "active");

        const delta = DELTAS[step.dir];
        const nextR = santaPos.r + delta.dr;
        const nextC = santaPos.c + delta.dc;

        if (!isValidCell(nextR, nextC, level)) {
            await handleCrash(step.blockIndex, "💥 Oj! Tomten gick in i ett hinder eller en fläck. Ändra blocket och testa igen!");
            return;
        }

        santaPos = { r: nextR, c: nextC };
        renderBoard();
        await sleep(340);

        if (santaPos.r === level.goal.r && santaPos.c === level.goal.c) {
            handleStageWin();
            return;
        }

        // Kontrollera om Tomten klivit på ett eller flera transportband i följd
        let conveyor = level.conveyors.find(cv => cv.r === santaPos.r && cv.c === santaPos.c);
        let safety = 0;
        while (conveyor && safety < 10) {
            safety++;
            setStatus(`Transportbandet flyttar Tomten ${DIR_ICONS[conveyor.dir]}!`);
            await sleep(200);

            const cDelta = DELTAS[conveyor.dir];
            const convR = santaPos.r + cDelta.dr;
            const convC = santaPos.c + cDelta.dc;

            if (!isValidCell(convR, convC, level)) {
                await handleCrash(step.blockIndex, "💥 Transportbandet förde Tomten rakt in i ett hinder!");
                return;
            }

            santaPos = { r: convR, c: convC };
            renderBoard();
            await sleep(300);

            if (santaPos.r === level.goal.r && santaPos.c === level.goal.c) {
                handleStageWin();
                return;
            }

            conveyor = level.conveyors.find(cv => cv.r === santaPos.r && cv.c === santaPos.c);
        }
    }

    // Koden tog slut innan Tomten nådde dörren
    highlightBlock(null);
    setStatus("Tomten stannade innan dörren! Lägg till fler steg.", "error");
    await sleep(1200);

    santaPos = { ...level.start };
    renderBoard();
    setStatus("Bygg vidare på din kod och tryck på Kör!");
    isRunning = false;
    setControlsDisabled(false);
}

runBtn.addEventListener("click", runProgram);

nextBtn.addEventListener("click", () => {
    endModal.classList.add("hidden");
    if (nextBtn.dataset.action === "next") {
        loadStage(currentDifficulty, currentStageIndex + 1);
        startTimer();
    } else {
        loadStage(currentDifficulty, 0);
    }
});

// Val av svårighetsgrad vid start
document.querySelectorAll(".diff-btn[data-level]").forEach(btn => {
    btn.addEventListener("click", () => {
        const level = btn.getAttribute("data-level");
        startModal.classList.add("hidden");
        loadStage(level, 0);
    });
});
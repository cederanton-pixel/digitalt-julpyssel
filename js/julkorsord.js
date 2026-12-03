// ============================================================================
// IT-NISSARNAS KORSORDSLISTA
// Ändra orden och ledtrådarna under "easy" (F–1), "medium" (Åk 2–3) eller
// "hard" (Åk 4–6).
// Varje ord anges med:
//   number: Siffra i startrutan
//   dir:    "across" (vågrätt) eller "down" (lodrätt)
//   row:    Startrad (0 är översta raden)
//   col:    Startkolumn (0 är kolumnen längst till vänster)
//   answer: Ordet med STORA BOKSTÄVER
//   clue:   Ledtråden som visas för eleven
// Viktigt: Där två ord korsar varandra måste båda orden ha samma bokstav i
// den gemensamma rutan.
// ============================================================================
const CROSSWORDS = {
easy: {
        rows: 4,
        cols: 6,
        words: [
            { number: 1, dir: "across", row: 3, col: 0, answer: "TOMTE", clue: "Har vitt skägg och delar ut julklappar" },
            { number: 2, dir: "down",   row: 0, col: 3, answer: "GRÖT",  clue: "Äts med kanel och mjölk till jul" },
            { number: 3, dir: "across", row: 1, col: 3, answer: "REN",   clue: "Djur som drar tomtens släde" },
            { number: 4, dir: "down",   row: 0, col: 5, answer: "SNÖ",   clue: "Kallt och vitt som faller från himlen" }
        ]
    },
    medium: {
        rows: 8,
        cols: 8,
        words: [
            { number: 1, dir: "across", row: 1, col: 0, answer: "SNÖGUBBE", clue: "Rullas ihop av tre stora snöbollar" },
            { number: 2, dir: "down",   row: 0, col: 7, answer: "REN",      clue: "Rudolf är en sådan med röd mule" },
            { number: 3, dir: "down",   row: 1, col: 3, answer: "GRAN",     clue: "Man dansar runt den på julafton" },
            { number: 4, dir: "across", row: 3, col: 2, answer: "PAKET",    clue: "Inslagen julklapp med snöre runt" },
            { number: 5, dir: "down",   row: 3, col: 6, answer: "TOMTE",    clue: "Bor i verkstaden på Nordpolen" }
        ]
    },
    hard: {
        rows: 11,
        cols: 10,
        words: [
            { number: 1, dir: "across", row: 1, col: 0, answer: "PEPPARKAKA", clue: "Kryddig småkaka som ofta formas som gubbar eller hjärtan" },
            { number: 2, dir: "down",   row: 0, col: 4, answer: "SAFFRAN",    clue: "Gul krydda som används i lussekatter" },
            { number: 3, dir: "down",   row: 1, col: 8, answer: "KNÄCK",      clue: "Seg julkola som kokas av sirap, grädde och socker" },
            { number: 4, dir: "across", row: 4, col: 3, answer: "GRAN",       clue: "Barrträd som tas in och pyntas till jul" },
            { number: 5, dir: "across", row: 6, col: 0, answer: "ADVENT",     clue: "De fyra söndagarna före jul" },
            { number: 6, dir: "down",   row: 6, col: 2, answer: "VANTE",      clue: "Värmer händerna när man kastar snöboll" }
        ]
    }
};

// ============================================================================
// SPELLOGIK
// ============================================================================
const startModal = document.getElementById("start-modal");
const levelLabelEl = document.getElementById("level-label");
const wordsProgressEl = document.getElementById("words-progress");
const snowballsEl = document.getElementById("snowballs");
const activeClueBannerEl = document.getElementById("active-clue-banner");
const gridEl = document.getElementById("crossword-grid");
const acrossCluesEl = document.getElementById("across-clues");
const downCluesEl = document.getElementById("down-clues");
const feedbackTextEl = document.getElementById("feedback-text");
const hintBtn = document.getElementById("hint-btn");
const checkBtn = document.getElementById("check-btn");
const keyboardEl = document.getElementById("virtual-keyboard");
const endModal = document.getElementById("end-modal");
const endTitleEl = document.getElementById("end-title");
const endMessageEl = document.getElementById("end-message");
const endRewardEl = document.getElementById("end-reward");
const playAgainBtn = document.getElementById("play-again-btn");

const SNOWBALL_KEY = "nissarnas_snowballs";

const LEVEL_NAMES = {
    easy: "Lätt (F–1)",
    medium: "Medel (Åk 2–3)",
    hard: "Svår (Åk 4–6)"
};

const KEYBOARD_ROWS = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "Å"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L", "Ö", "Ä"],
    ["Z", "X", "C", "V", "B", "N", "M", "⌫"]
];

function getSnowballs() {
    return parseInt(localStorage.getItem(SNOWBALL_KEY) || "0", 10);
}

function setSnowballs(amount) {
    const safeAmount = Math.max(0, amount);
    localStorage.setItem(SNOWBALL_KEY, safeAmount.toString());
    snowballsEl.textContent = safeAmount;
    return safeAmount;
}

snowballsEl.textContent = getSnowballs();

let currentLevel = "easy";
let puzzleData = null;
let cellMap = []; // 2D-matris med { solution, userChar, number, words: [] } eller null
let activeCell = null; // { row, col }
let activeWord = null;
let hintsUsed = 0;
let crosswordSolved = false;

function buildBoardModel(data) {
    cellMap = Array.from({ length: data.rows }, () => Array(data.cols).fill(null));

    data.words.forEach(word => {
        const chars = word.answer.toUpperCase().split("");
        chars.forEach((ch, idx) => {
            const r = word.dir === "down" ? word.row + idx : word.row;
            const c = word.dir === "across" ? word.col + idx : word.col;

            if (!cellMap[r][c]) {
                cellMap[r][c] = {
                    row: r,
                    col: c,
                    solution: ch,
                    userChar: "",
                    number: null,
                    status: "", // "", "correct", "wrong"
                    words: []
                };
            }

            if (idx === 0) {
                cellMap[r][c].number = word.number;
            }
            cellMap[r][c].words.push(word);
        });
    });
}

function getWordCells(word) {
    const cells = [];
    for (let i = 0; i < word.answer.length; i++) {
        const r = word.dir === "down" ? word.row + i : word.row;
        const c = word.dir === "across" ? word.col + i : word.col;
        cells.push(cellMap[r][c]);
    }
    return cells;
}

function isWordSolved(word) {
    return getWordCells(word).every(cell => cell.userChar === cell.solution);
}

function startLevel(level) {
    currentLevel = level;
    puzzleData = CROSSWORDS[level];
    hintsUsed = 0;
    crosswordSolved = false;

    buildBoardModel(puzzleData);

    levelLabelEl.textContent = `Nivå: ${LEVEL_NAMES[level]}`;
    feedbackTextEl.textContent = "";
    feedbackTextEl.className = "feedback-text";
    hintBtn.disabled = false;
    checkBtn.disabled = false;

    // Markera första ordet automatiskt
    const firstWord = puzzleData.words[0];
    selectWord(firstWord);
    renderAll();
}

function selectWord(word) {
    activeWord = word;
    const cells = getWordCells(word);
    const firstEmpty = cells.find(c => c.userChar !== c.solution && c.userChar === "") || cells[0];
    activeCell = { row: firstEmpty.row, col: firstEmpty.col };
}

function handleCellClick(r, c) {
    if (crosswordSolved) return;
    const cell = cellMap[r][c];
    if (!cell) return;

    if (activeCell && activeCell.row === r && activeCell.col === c && cell.words.length > 1) {
        // Byt riktning om eleven trycker på samma korsande ruta igen
        const nextWord = cell.words.find(w => w !== activeWord) || cell.words[0];
        activeWord = nextWord;
    } else {
        activeCell = { row: r, col: c };
        if (!activeWord || !cell.words.includes(activeWord)) {
            activeWord = cell.words[0];
        }
    }

    renderAll();
}

function renderAll() {
    renderGrid();
    renderClues();
    updateHeaderAndBanner();
}

function renderGrid() {
    gridEl.style.setProperty("--grid-cols", puzzleData.cols);
    gridEl.style.setProperty("--grid-rows", puzzleData.rows);
    gridEl.innerHTML = "";

    const activeWordCells = activeWord ? getWordCells(activeWord) : [];

    for (let r = 0; r < puzzleData.rows; r++) {
        for (let c = 0; c < puzzleData.cols; c++) {
            const cellData = cellMap[r][c];
            const cellEl = document.createElement("div");

            if (!cellData) {
                cellEl.className = "cw-cell blocked";
                gridEl.appendChild(cellEl);
                continue;
            }

            cellEl.className = "cw-cell letter";

            if (activeWordCells.includes(cellData)) {
                cellEl.classList.add("in-active-word");
            }
            if (activeCell && activeCell.row === r && activeCell.col === c) {
                cellEl.classList.add("active-cell");
            }
            if (cellData.status === "correct") {
                cellEl.classList.add("correct-cell");
            } else if (cellData.status === "wrong") {
                cellEl.classList.add("wrong-cell");
            }

            if (cellData.number !== null) {
                const numSpan = document.createElement("span");
                numSpan.className = "cell-num";
                numSpan.textContent = cellData.number;
                cellEl.appendChild(numSpan);
            }

            if (cellData.userChar) {
                cellEl.append(cellData.userChar);
            }

            cellEl.addEventListener("click", () => handleCellClick(r, c));
            gridEl.appendChild(cellEl);
        }
    }
}

function renderClues() {
    acrossCluesEl.innerHTML = "";
    downCluesEl.innerHTML = "";

    puzzleData.words.forEach(word => {
        const li = document.createElement("li");
        li.className = "clue-item";
        if (word === activeWord) li.classList.add("active-clue");
        if (isWordSolved(word)) li.classList.add("solved-clue");

        li.innerHTML = `<strong>${word.number}.</strong> ${word.clue}`;
        li.addEventListener("click", () => {
            if (crosswordSolved) return;
            selectWord(word);
            renderAll();
        });

        if (word.dir === "across") {
            acrossCluesEl.appendChild(li);
        } else {
            downCluesEl.appendChild(li);
        }
    });
}

function updateHeaderAndBanner() {
    const solvedCount = puzzleData.words.filter(isWordSolved).length;
    wordsProgressEl.textContent = `Ord: ${solvedCount}/${puzzleData.words.length}`;

    if (activeWord) {
        const dirText = activeWord.dir === "across" ? "Vågrätt" : "Lodrätt";
        activeClueBannerEl.textContent = `${activeWord.number}. ${dirText}: ${activeWord.clue} (${activeWord.answer.length} bokstäver)`;
    }
}

function handleLetterInput(char) {
    if (crosswordSolved || !activeCell || !activeWord) return;

    const cell = cellMap[activeCell.row][activeCell.col];
    if (!cell) return;

    // Lås inte upp eller ändra redan grönmarkerade hjälpbokstäver
    if (cell.status !== "correct") {
        cell.userChar = char;
        cell.status = "";
    }

    feedbackTextEl.textContent = "";

    // Hoppa till nästa ruta i det aktiva ordet
    const cells = getWordCells(activeWord);
    const currentPos = cells.indexOf(cell);
    if (currentPos >= 0 && currentPos + 1 < cells.length) {
        const nextCell = cells[currentPos + 1];
        activeCell = { row: nextCell.row, col: nextCell.col };
    }

    renderAll();
    checkAutomaticWin();
}

function handleBackspace() {
    if (crosswordSolved || !activeCell || !activeWord) return;

    const cell = cellMap[activeCell.row][activeCell.col];
    const cells = getWordCells(activeWord);
    const currentPos = cells.indexOf(cell);

    if (cell.userChar && cell.status !== "correct") {
        cell.userChar = "";
        cell.status = "";
    } else if (currentPos > 0) {
        const prevCell = cells[currentPos - 1];
        activeCell = { row: prevCell.row, col: prevCell.col };
        if (prevCell.status !== "correct") {
            prevCell.userChar = "";
            prevCell.status = "";
        }
    }

    feedbackTextEl.textContent = "";
    renderAll();
}

function renderKeyboard() {
    keyboardEl.innerHTML = "";
    KEYBOARD_ROWS.forEach(row => {
        const rowEl = document.createElement("div");
        rowEl.className = "kb-row";
        row.forEach(key => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "kb-key" + (key === "⌫" ? " kb-wide" : "");
            btn.textContent = key;
            btn.addEventListener("click", () => {
                if (key === "⌫") {
                    handleBackspace();
                } else {
                    handleLetterInput(key);
                }
            });
            rowEl.appendChild(btn);
        });
        keyboardEl.appendChild(rowEl);
    });
}

// Stöd för fysiskt tangentbord på Chromebook/dator
document.addEventListener("keydown", e => {
    if (crosswordSolved || !startModal.classList.contains("hidden")) return;

    if (e.key === "Backspace" || e.key === "Delete") {
        e.preventDefault();
        handleBackspace();
        return;
    }

    const upper = e.key.toUpperCase();
    if (/^[A-ZÅÄÖ]$/.test(upper)) {
        e.preventDefault();
        handleLetterInput(upper);
    }
});

// Köp bokstav för 1 snöboll
hintBtn.addEventListener("click", () => {
    if (crosswordSolved || !activeWord) return;

    const currentSnowballs = getSnowballs();
    if (currentSnowballs < 1) {
        feedbackTextEl.textContent = "❄️ Du behöver minst 1 snöboll för att köpa en bokstav!";
        feedbackTextEl.className = "feedback-text feedback-bad";
        return;
    }

    const wordCells = getWordCells(activeWord);
    const currentCell = activeCell ? cellMap[activeCell.row][activeCell.col] : null;
    const targetCell = (currentCell && currentCell.userChar !== currentCell.solution)
        ? currentCell
        : wordCells.find(c => c.userChar !== c.solution);

    if (!targetCell) {
        feedbackTextEl.textContent = "Alla bokstäver i det här ordet är redan rätt!";
        feedbackTextEl.className = "feedback-text feedback-good";
        return;
    }

    setSnowballs(currentSnowballs - 1);
    hintsUsed++;

    targetCell.userChar = targetCell.solution;
    targetCell.status = "correct";
    activeCell = { row: targetCell.row, col: targetCell.col };

    feedbackTextEl.textContent = `💡 Bokstaven "${targetCell.solution}" är upplåst!`;
    feedbackTextEl.className = "feedback-text feedback-good";

    renderAll();
    checkAutomaticWin();
});

// Kontrollera hela korsordet manuellt
checkBtn.addEventListener("click", () => {
    if (crosswordSolved) return;

    let allFilledAndCorrect = true;
    let wrongCount = 0;

    for (let r = 0; r < puzzleData.rows; r++) {
        for (let c = 0; c < puzzleData.cols; c++) {
            const cell = cellMap[r][c];
            if (!cell) continue;

            if (!cell.userChar) {
                allFilledAndCorrect = false;
            } else if (cell.userChar === cell.solution) {
                cell.status = "correct";
            } else {
                cell.status = "wrong";
                allFilledAndCorrect = false;
                wrongCount++;
            }
        }
    }

    renderAll();

    if (allFilledAndCorrect) {
        onCrosswordSolved();
    } else if (wrongCount > 0) {
        feedbackTextEl.textContent = `❌ ${wrongCount} ${wrongCount === 1 ? "ruta" : "rutor"} har fel bokstav (markerade i rött).`;
        feedbackTextEl.className = "feedback-text feedback-bad";
    } else {
        feedbackTextEl.textContent = "👍 Alla ifyllda bokstäver stämmer! Fyll i resten av rutorna.";
        feedbackTextEl.className = "feedback-text feedback-good";
    }
});

function checkAutomaticWin() {
    for (let r = 0; r < puzzleData.rows; r++) {
        for (let c = 0; c < puzzleData.cols; c++) {
            const cell = cellMap[r][c];
            if (cell && cell.userChar !== cell.solution) {
                return;
            }
        }
    }
    onCrosswordSolved();
}

function onCrosswordSolved() {
    crosswordSolved = true;
    hintBtn.disabled = true;
    checkBtn.disabled = true;

    for (let r = 0; r < puzzleData.rows; r++) {
        for (let c = 0; c < puzzleData.cols; c++) {
            if (cellMap[r][c]) {
                cellMap[r][c].status = "correct";
            }
        }
    }
    renderAll();

    const noHintsUsed = hintsUsed === 0;
    const earned = noHintsUsed ? 3 : 2;
    const totalSnowballs = setSnowballs(getSnowballs() + earned);

    endTitleEl.textContent = noHintsUsed
        ? "🏆 Korsordet löst utan ledtrådar!"
        : "🎉 Korsordet är löst!";

    endMessageEl.textContent = `Du klarade alla ${puzzleData.words.length} ord på nivån ${LEVEL_NAMES[currentLevel]}.`;
    endRewardEl.textContent = noHintsUsed
        ? `Belöning: +${earned} ❄️ inkl. bonus! (Totalt: ${totalSnowballs} snöbollar)`
        : `Belöning: +${earned} ❄️ (Totalt: ${totalSnowballs} snöbollar)`;

    endModal.classList.remove("hidden");
}

playAgainBtn.addEventListener("click", () => {
    endModal.classList.add("hidden");
    startModal.classList.remove("hidden");
});

document.querySelectorAll(".diff-btn[data-level]").forEach(btn => {
    btn.addEventListener("click", () => {
        const level = btn.getAttribute("data-level");
        startModal.classList.add("hidden");
        startLevel(level);
    });
});

renderKeyboard();
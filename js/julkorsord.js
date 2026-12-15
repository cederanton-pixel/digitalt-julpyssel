// ============================================================================
// IT-NISSARNAS KORSORD (FRÅN PDF-MALLARNA: LÄTT, MEDEL & SVÅR)
// ============================================================================
const CROSSWORDS = {
    easy: {
        title: "Lätt (F–1)",
        reward: 1,
        rows: 8,
        cols: 9,
        words: [
            { number: 2, dir: "across", row: 0, col: 4, answer: "LJUS", clue: "Det brinner med en liten låga" },
            { number: 4, dir: "across", row: 2, col: 1, answer: "JULKLAPP", clue: "Inslaget paket med rosett som du får på julafton" },
            { number: 6, dir: "across", row: 5, col: 0, answer: "SNÖ", clue: "Vita flingor som faller från himlen på vintern" },
            { number: 7, dir: "across", row: 6, col: 4, answer: "ÄNGEL", clue: "Figur med vingar och gloria" },

            { number: 1, dir: "down", row: 0, col: 1, answer: "STJÄRNA", clue: "Lyser på himlen om natten och sitter i toppen av granen" },
            { number: 3, dir: "down", row: 0, col: 5, answer: "JULGRAN", clue: "Grönt träd som pyntas i vardagsrummet" },
            { number: 5, dir: "down", row: 4, col: 8, answer: "KULA", clue: "Rund, blank pynt som hänger på en gren" }
        ]
    },
    medium: {
        title: "Medel (Åk 2–3)",
        reward: 2,
        rows: 12,
        cols: 10,
        words: [
            { number: 3, dir: "across", row: 1, col: 0, answer: "GRÖT", clue: "Varm mat med smörklick som ställs ut till honom" },
            { number: 6, dir: "across", row: 3, col: 2, answer: "SKORSTEN", clue: "Där klättrar han ner om natten" },
            { number: 9, dir: "across", row: 7, col: 0, answer: "ÖNSKELISTA", clue: "Lappen där barnen skriver upp vad de vill ha i julklapp" },

            { number: 1, dir: "down", row: 0, col: 2, answer: "MÖSSA", clue: "Rött huvudplagg med vit tofs" },
            { number: 2, dir: "down", row: 0, col: 7, answer: "TOMTE", clue: "Mannen i rött som kommer på julafton" },
            { number: 4, dir: "down", row: 1, col: 5, answer: "NORDPOLEN", clue: "Den kalla platsen högst upp på jordklotet där han bor" },
            { number: 5, dir: "down", row: 1, col: 9, answer: "RENAR", clue: "Djuren med horn som drar honom genom luften" },
            { number: 7, dir: "down", row: 5, col: 0, answer: "STÖVLAR", clue: "Svarta skor som går upp till knät" },
            { number: 8, dir: "down", row: 6, col: 3, answer: "SKÄGG", clue: "Långt vitt hår på hakan" },
            { number: 10, dir: "down", row: 7, col: 7, answer: "SLÄDE", clue: "Den flyger över himlen med paket" }
        ]
    },
    hard: {
        title: "Svår (Åk 4–6)",
        reward: 3,
        rows: 14,
        cols: 15,
        words: [
            { number: 1, dir: "across", row: 0, col: 6, answer: "DECEMBER", clue: "Julens månad" },
            { number: 3, dir: "across", row: 2, col: 6, answer: "VERKSTAD", clue: "Där tomtens nissar gör leksakerna" },
            { number: 8, dir: "across", row: 5, col: 8, answer: "JULSÅNG", clue: "Stilla natt och Nu tändas tusen juleljus är kända ..." },
            { number: 12, dir: "across", row: 8, col: 0, answer: "LUSSEBULLE", clue: "Gult saffransbakverk med russin som äts vid Lucia" },
            { number: 13, dir: "across", row: 11, col: 8, answer: "RUDOLF", clue: "Renen med den röda nosen" },
            { number: 14, dir: "across", row: 13, col: 8, answer: "JULKORT", clue: "Hälsning man skickar med posten före jul" },

            { number: 2, dir: "down", row: 0, col: 10, answer: "MISTEL", clue: "Växt med vita bär som man kysser varandra under" },
            { number: 4, dir: "down", row: 4, col: 2, answer: "SKORSTEN", clue: "Tomten klättrar ner genom den" },
            { number: 5, dir: "down", row: 4, col: 4, answer: "BETLEHEM", clue: "Staden där Jesus föddes" },
            { number: 6, dir: "down", row: 4, col: 6, answer: "SNÖGUBBE", clue: "Figur av tre snöbollar med en morot till näsa" },
            { number: 7, dir: "down", row: 4, col: 8, answer: "BJÄLLROR", clue: "Små klockor som pinglar på släden" },
            { number: 9, dir: "down", row: 5, col: 14, answer: "GRÖT", clue: "Risrätt med kanel och socker; den som hittar mandeln får önska sig något" },
            { number: 10, dir: "down", row: 6, col: 0, answer: "JULAFTON", clue: "Den 24:e, kvällen när paketen öppnas" },
            { number: 11, dir: "down", row: 7, col: 11, answer: "JULBOCK", clue: "Figur av halm som står under granen" }
        ]
    }
};

// ============================================================================
// SPELLOGIK
// ============================================================================
const gridEl = document.getElementById("crossword-grid");
const nativeInputEl = document.getElementById("native-keyboard-input");
const activeClueBannerEl = document.getElementById("active-clue-banner");
const acrossCluesEl = document.getElementById("across-clues");
const downCluesEl = document.getElementById("down-clues");
const levelLabelEl = document.getElementById("level-label");
const wordsProgressEl = document.getElementById("words-progress");
const snowballsEl = document.getElementById("snowballs");
const feedbackTextEl = document.getElementById("feedback-text");

const hintBtn = document.getElementById("hint-btn");
const checkBtn = document.getElementById("check-btn");

const startModal = document.getElementById("start-modal");
const endModal = document.getElementById("end-modal");
const endTitleEl = document.getElementById("end-title");
const endMessageEl = document.getElementById("end-message");
const endRewardEl = document.getElementById("end-reward");
const playAgainBtn = document.getElementById("play-again-btn");

const SNOWBALL_KEY = "nissarnas_snowballs";

function getSnowballs() {
    return parseInt(localStorage.getItem(SNOWBALL_KEY) || "0", 10);
}

function setSnowballs(amount) {
    const safeAmount = Math.max(0, amount);
    localStorage.setItem(SNOWBALL_KEY, safeAmount.toString());
    if (snowballsEl) snowballsEl.textContent = safeAmount;
    return safeAmount;
}

if (snowballsEl) snowballsEl.textContent = getSnowballs();

let currentKey = "easy";
let cellMap = new Map();
let activeWord = null;
let activeCellKey = null;
let isPuzzleSolved = false;
let hintsUsed = 0;

function keyOf(r, c) {
    return `${r},${c}`;
}

function setFeedback(text, type = "") {
    feedbackTextEl.textContent = text;
    feedbackTextEl.className = "feedback-text";
    if (type) feedbackTextEl.classList.add(type);
}

// ============================================================================
// IPAD- & PEKSKÄRMSTANGENTBORD
// ============================================================================
function resetNativeInput() {
    if (!nativeInputEl) return;
    nativeInputEl.value = " ";
    try {
        nativeInputEl.setSelectionRange(1, 1);
    } catch (_) {}
}

function syncNativeInputPosition() {
    if (!nativeInputEl || !activeCellKey) return;
    const activeEl = gridEl.querySelector(`.cw-cell.letter[data-key="${activeCellKey}"]`);
    if (!activeEl) return;

    nativeInputEl.style.left = `${activeEl.offsetLeft}px`;
    nativeInputEl.style.top = `${activeEl.offsetTop}px`;
    nativeInputEl.style.width = `${activeEl.offsetWidth}px`;
    nativeInputEl.style.height = `${activeEl.offsetHeight}px`;
}

function focusNativeKeyboard() {
    if (!nativeInputEl || isPuzzleSolved) return;
    syncNativeInputPosition();
    resetNativeInput();
    nativeInputEl.focus();
}

if (nativeInputEl) {
    nativeInputEl.addEventListener("input", () => {
        if (isPuzzleSolved || !startModal.classList.contains("hidden")) {
            resetNativeInput();
            return;
        }

        const val = nativeInputEl.value;
        if (val.length === 0) {
            // Referensmellanslaget raderades -> suddtangent (Backspace) på iPad/pekskärm
            handleBackspace();
        } else {
            const typed = val.replace(/\s+/g, "");
            if (typed.length > 0) {
                const lastChar = typed[typed.length - 1];
                if (/^[a-zA-ZåäöÅÄÖ]$/.test(lastChar)) {
                    inputLetter(lastChar);
                }
            }
        }

        resetNativeInput();
    });
}

// ============================================================================
// KORSORDSLOGIK
// ============================================================================
function startCrossword(levelKey) {
    currentKey = levelKey;
    const cw = CROSSWORDS[levelKey];
    cellMap = new Map();
    isPuzzleSolved = false;
    hintsUsed = 0;

    levelLabelEl.textContent = `Nivå: ${cw.title}`;
    setFeedback("");

    cw.words.forEach(word => {
        const letters = word.answer.split("");
        letters.forEach((char, idx) => {
            const r = word.dir === "down" ? word.row + idx : word.row;
            const c = word.dir === "across" ? word.col + idx : word.col;
            const k = keyOf(r, c);

            if (!cellMap.has(k)) {
                cellMap.set(k, {
                    row: r,
                    col: c,
                    solution: char,
                    userChar: "",
                    number: idx === 0 ? word.number : null,
                    words: [word],
                    wrong: false
                });
            } else {
                const existing = cellMap.get(k);
                existing.words.push(word);
                if (idx === 0 && !existing.number) {
                    existing.number = word.number;
                }
                existing.solution = char;
            }
        });
    });

    activeWord = cw.words[0];
    activeCellKey = keyOf(activeWord.row, activeWord.col);

    renderClues();
    renderGrid();
    updateStatusAndHighlight();
}

function renderClues() {
    const cw = CROSSWORDS[currentKey];
    acrossCluesEl.innerHTML = "";
    downCluesEl.innerHTML = "";

    const acrossWords = cw.words.filter(w => w.dir === "across").sort((a, b) => a.number - b.number);
    const downWords = cw.words.filter(w => w.dir === "down").sort((a, b) => a.number - b.number);

    acrossWords.forEach(w => acrossCluesEl.appendChild(createClueElement(w)));
    downWords.forEach(w => downCluesEl.appendChild(createClueElement(w)));
}

function createClueElement(word) {
    const li = document.createElement("li");
    li.className = "clue-item";
    li.dataset.wordId = `${word.dir}-${word.number}`;
    li.textContent = `${word.number}. ${word.clue} (${word.answer.length})`;

    li.addEventListener("click", () => {
        if (isPuzzleSolved) return;
        activeWord = word;
        const cells = getWordCells(word);
        const firstEmpty = cells.find(c => !c.userChar) || cells[0];
        activeCellKey = keyOf(firstEmpty.row, firstEmpty.col);
        updateStatusAndHighlight();
        focusNativeKeyboard();
    });

    return li;
}

function getWordCells(word) {
    const cells = [];
    for (let i = 0; i < word.answer.length; i++) {
        const r = word.dir === "down" ? word.row + i : word.row;
        const c = word.dir === "across" ? word.col + i : word.col;
        const cell = cellMap.get(keyOf(r, c));
        if (cell) cells.push(cell);
    }
    return cells;
}

function isWordSolved(word) {
    const cells = getWordCells(word);
    return cells.every((cell, idx) => cell.userChar === word.answer[idx]);
}

function renderGrid() {
    const cw = CROSSWORDS[currentKey];
    gridEl.style.setProperty("--grid-cols", cw.cols);
    gridEl.style.setProperty("--grid-rows", cw.rows);
    gridEl.innerHTML = "";

    for (let r = 0; r < cw.rows; r++) {
        for (let c = 0; c < cw.cols; c++) {
            const k = keyOf(r, c);
            const cellData = cellMap.get(k);

            if (!cellData) {
                const empty = document.createElement("div");
                empty.className = "cw-cell blocked";
                gridEl.appendChild(empty);
                continue;
            }

            const cellEl = document.createElement("div");
            cellEl.className = "cw-cell letter";
            cellEl.dataset.key = k;

            if (cellData.number) {
                const numEl = document.createElement("span");
                numEl.className = "cell-num";
                numEl.textContent = cellData.number;
                cellEl.appendChild(numEl);
            }

            const letterSpan = document.createElement("span");
            letterSpan.className = "cell-letter";
            letterSpan.textContent = cellData.userChar;
            cellEl.appendChild(letterSpan);

            cellEl.addEventListener("click", () => handleCellClick(k));
            gridEl.appendChild(cellEl);
        }
    }
}

function handleCellClick(k) {
    if (isPuzzleSolved) return;
    const cellData = cellMap.get(k);
    if (!cellData) return;

    if (activeCellKey === k && cellData.words.length > 1) {
        const otherWord = cellData.words.find(w => w !== activeWord);
        if (otherWord) activeWord = otherWord;
    } else if (!cellData.words.includes(activeWord)) {
        activeWord = cellData.words[0];
    }

    activeCellKey = k;
    updateStatusAndHighlight();
    focusNativeKeyboard();
}

function updateStatusAndHighlight() {
    const cw = CROSSWORDS[currentKey];
    const activeWordCells = activeWord ? getWordCells(activeWord) : [];
    const activeKeys = new Set(activeWordCells.map(c => keyOf(c.row, c.col)));

    const solvedWordsSet = new Set();
    cw.words.forEach(w => {
        if (isWordSolved(w)) solvedWordsSet.add(w);
    });
    wordsProgressEl.textContent = `Ord: ${solvedWordsSet.size}/${cw.words.length}`;

    document.querySelectorAll(".clue-item").forEach(el => {
        const id = el.dataset.wordId;
        const isCurrent = activeWord && `${activeWord.dir}-${activeWord.number}` === id;
        const wordObj = cw.words.find(w => `${w.dir}-${w.number}` === id);
        el.classList.toggle("active-clue", Boolean(isCurrent));
        el.classList.toggle("solved-clue", Boolean(wordObj && solvedWordsSet.has(wordObj)));
    });

    if (activeWord) {
        const dirText = activeWord.dir === "across" ? "Vågrätt" : "Lodrätt";
        activeClueBannerEl.textContent = `${activeWord.number}. ${dirText}: ${activeWord.clue}`;
    }

    document.querySelectorAll(".cw-cell.letter").forEach(el => {
        const k = el.dataset.key;
        const data = cellMap.get(k);
        const letterSpan = el.querySelector(".cell-letter");
        if (letterSpan) letterSpan.textContent = data.userChar;

        const partOfSolvedWord = data.words.some(w => solvedWordsSet.has(w));
        el.classList.toggle("in-active-word", activeKeys.has(k));
        el.classList.toggle("active-cell", k === activeCellKey);
        el.classList.toggle("correct-cell", partOfSolvedWord);
        el.classList.toggle("wrong-cell", Boolean(data.wrong));
    });

    syncNativeInputPosition();

    if (!isPuzzleSolved && solvedWordsSet.size === cw.words.length) {
        onPuzzleCompleted();
    }
}

function inputLetter(char) {
    if (isPuzzleSolved || !activeCellKey || !activeWord) return;
    const cellData = cellMap.get(activeCellKey);
    if (!cellData) return;

    cellData.userChar = char.toUpperCase();
    cellData.wrong = false;

    const cells = getWordCells(activeWord);
    const currentIdx = cells.findIndex(c => keyOf(c.row, c.col) === activeCellKey);
    if (currentIdx !== -1 && currentIdx + 1 < cells.length) {
        const nextCell = cells[currentIdx + 1];
        activeCellKey = keyOf(nextCell.row, nextCell.col);
    }

    updateStatusAndHighlight();
}

function handleBackspace() {
    if (isPuzzleSolved || !activeCellKey || !activeWord) return;
    const cellData = cellMap.get(activeCellKey);
    if (!cellData) return;

    if (cellData.userChar) {
        cellData.userChar = "";
        cellData.wrong = false;
    } else {
        const cells = getWordCells(activeWord);
        const currentIdx = cells.findIndex(c => keyOf(c.row, c.col) === activeCellKey);
        if (currentIdx > 0) {
            const prevCell = cells[currentIdx - 1];
            prevCell.userChar = "";
            prevCell.wrong = false;
            activeCellKey = keyOf(prevCell.row, prevCell.col);
        }
    }

    updateStatusAndHighlight();
}

document.addEventListener("keydown", (e) => {
    if (isPuzzleSolved || !startModal.classList.contains("hidden")) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === "Backspace" || e.key === "Delete") {
        e.preventDefault();
        handleBackspace();
        return;
    }

    if (/^[a-zA-ZåäöÅÄÖ]$/.test(e.key)) {
        e.preventDefault();
        inputLetter(e.key);
    }
});

checkBtn.addEventListener("click", () => {
    if (isPuzzleSolved) return;
    let wrongCount = 0;

    cellMap.forEach(cell => {
        if (cell.userChar && cell.userChar !== cell.solution) {
            cell.wrong = true;
            wrongCount++;
        } else {
            cell.wrong = false;
        }
    });

    updateStatusAndHighlight();

    if (wrongCount > 0) {
        setFeedback(`❌ ${wrongCount} ${wrongCount === 1 ? "bokstav" : "bokstäver"} är fel.`, "feedback-bad");
    } else {
        setFeedback("✔️ Alla ifyllda bokstäver hittills är rätt!", "feedback-good");
    }
});

hintBtn.addEventListener("click", () => {
    if (isPuzzleSolved || !activeCellKey || !activeWord) return;

    const currentSnowballs = getSnowballs();
    if (currentSnowballs < 1) {
        setFeedback("❄️ Du behöver minst 1 snöboll för att köpa en bokstav!", "feedback-bad");
        return;
    }

    const cellData = cellMap.get(activeCellKey);
    if (!cellData) return;

    const cells = getWordCells(activeWord);
    const idx = cells.findIndex(c => keyOf(c.row, c.col) === activeCellKey);
    const correctChar = idx !== -1 ? activeWord.answer[idx] : cellData.solution;

    if (cellData.userChar === correctChar) {
        setFeedback("Den här rutan har redan rätt bokstav!", "");
        return;
    }

    setSnowballs(currentSnowballs - 1);
    hintsUsed++;
    inputLetter(correctChar);
    setFeedback("💡 En bokstav upplåst (-1 ❄️)!", "feedback-good");
    focusNativeKeyboard();
});

function onPuzzleCompleted() {
    isPuzzleSolved = true;
    if (nativeInputEl) nativeInputEl.blur();

    const cw = CROSSWORDS[currentKey];
    const earned = cw.reward;
    const totalSnowballs = setSnowballs(getSnowballs() + earned);
    const label = earned === 1 ? "snöboll" : "snöbollar";

    setFeedback("🎉 Alla ord är rätt! Korsordet är klart!", "feedback-good");

    setTimeout(() => {
        endTitleEl.textContent = "🎉 Korsordet är löst!";
        endMessageEl.textContent = hintsUsed === 0
            ? `Grymt jobbat! Du löste ${cw.title} helt utan ledtrådar.`
            : `Snyggt jobbat! Du löste ${cw.title} (med ${hintsUsed} köpta bokstäver).`;
        endRewardEl.textContent = `Belöning: +${earned} ${label} ❄️ (Totalt: ${totalSnowballs} snöbollar)`;
        endModal.classList.remove("hidden");
    }, 550);
}

playAgainBtn.addEventListener("click", () => {
    endModal.classList.add("hidden");
    startModal.classList.remove("hidden");
});

document.querySelectorAll(".diff-btn[data-level]").forEach(btn => {
    btn.addEventListener("click", () => {
        const level = btn.getAttribute("data-level");
        startModal.classList.add("hidden");
        startCrossword(level);
    });
});
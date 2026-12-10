// ============================================================================
// IT-NISSARNAS BILDLISTA
// ============================================================================
const PUZZLES = [
    {
        title: "Slöjdfiguren",
        image: "../images/Nette.jpeg"
    },
    {
        title: "Djursagan",
        image: "../images/djursaga.jpeg"
    },
    {
        title: "Julgranen",
        image: "../images/julgran.jpeg"
    }
];

// ============================================================================
// SPELLOGIK
// ============================================================================
const boardEl = document.getElementById("puzzle-board");
const previewOverlay = document.getElementById("preview-overlay");
const previewImage = document.getElementById("preview-image");
const statusTextEl = document.getElementById("status-text");
const moveCountEl = document.getElementById("move-count");
const puzzleLabelEl = document.getElementById("puzzle-label");
const snowballsEl = document.getElementById("snowballs");

const startModal = document.getElementById("start-modal");
const motifButtonsEl = document.getElementById("motif-buttons");
const peekBtn = document.getElementById("peek-btn");
const shuffleBtn = document.getElementById("shuffle-btn");
const menuBtn = document.getElementById("menu-btn");

const endModal = document.getElementById("end-modal");
const endTitleEl = document.getElementById("end-title");
const endMessageEl = document.getElementById("end-message");
const endRewardEl = document.getElementById("end-reward");
const nextPuzzleBtn = document.getElementById("next-puzzle-btn");

const SNOWBALL_KEY = "nissarnas_snowballs";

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

let selectedMotifIndex = 0;
let currentSize = 3;
let pieces = []; // Sparar vilken ursprungsbit (0 .. size*size-1) som ligger på varje plats
let selectedSlot = null;
let moves = 0;
let isSolved = false;

function renderMotifSelector() {
    motifButtonsEl.innerHTML = "";
    PUZZLES.forEach((puzzle, index) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "motif-btn" + (index === selectedMotifIndex ? " active" : "");
        btn.textContent = puzzle.title;
        btn.addEventListener("click", () => {
            selectedMotifIndex = index;
            renderMotifSelector();
        });
        motifButtonsEl.appendChild(btn);
    });
}

function createShuffledPieces(size) {
    const total = size * size;
    const arr = Array.from({ length: total }, (_, i) => i);

    // Blanda tills ordningen garanterat inte redan är löst
    do {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    } while (arr.every((val, idx) => val === idx));

    return arr;
}

function startPuzzle(motifIndex, size) {
    selectedMotifIndex = motifIndex;
    currentSize = size;
    pieces = createShuffledPieces(size);
    selectedSlot = null;
    moves = 0;
    isSolved = false;

    const currentPuzzle = PUZZLES[selectedMotifIndex];
    puzzleLabelEl.textContent = `${currentPuzzle.title} (${size}×${size})`;
    moveCountEl.textContent = "0";
    previewImage.src = currentPuzzle.image;
    hidePreview();

    statusTextEl.textContent = "Tryck på en pusselbit och sedan på en annan för att byta plats!";
    boardEl.classList.remove("solved");
    renderBoard();
}

function renderBoard() {
    const currentPuzzle = PUZZLES[selectedMotifIndex];
    boardEl.style.setProperty("--grid-size", currentSize);
    boardEl.innerHTML = "";

    pieces.forEach((correctIndex, slotIndex) => {
        const pieceEl = document.createElement("div");
        pieceEl.className = "puzzle-piece";

        if (selectedSlot === slotIndex) {
            pieceEl.classList.add("selected");
        }

        const origRow = Math.floor(correctIndex / currentSize);
        const origCol = correctIndex % currentSize;
        const posX = currentSize === 1 ? 0 : (origCol / (currentSize - 1)) * 100;
        const posY = currentSize === 1 ? 0 : (origRow / (currentSize - 1)) * 100;

        pieceEl.style.backgroundImage = `url("${currentPuzzle.image}")`;
        pieceEl.style.backgroundSize = `${currentSize * 100}% ${currentSize * 100}%`;
        pieceEl.style.backgroundPosition = `${posX}% ${posY}%`;

        pieceEl.addEventListener("click", () => handlePieceClick(slotIndex));
        boardEl.appendChild(pieceEl);
    });
}

function handlePieceClick(slotIndex) {
    if (isSolved || !previewOverlay.classList.contains("hidden")) return;

    if (selectedSlot === null) {
        selectedSlot = slotIndex;
        renderBoard();
        return;
    }

    if (selectedSlot === slotIndex) {
        selectedSlot = null;
        renderBoard();
        return;
    }

    // Byt plats på de två valda bitarna
    [pieces[selectedSlot], pieces[slotIndex]] = [pieces[slotIndex], pieces[selectedSlot]];
    selectedSlot = null;
    moves++;
    moveCountEl.textContent = moves;

    const nowSolved = pieces.every((val, idx) => val === idx);
    if (nowSolved) {
        isSolved = true;
        boardEl.classList.add("solved");
        renderBoard();
        onPuzzleSolved();
    } else {
        renderBoard();
    }
}

function onPuzzleSolved() {
    const currentPuzzle = PUZZLES[selectedMotifIndex];
    statusTextEl.textContent = `🎉 Snyggt! Du klarade "${currentPuzzle.title}" på ${moves} drag!`;

    // Belöning efter svårighetsgrad: 3x3 = 1, 4x4 = 2, 5x5 = 3 snöbollar
    const rewardBySize = { 3: 1, 4: 2, 5: 3 };
    const earned = rewardBySize[currentSize] || 1;
    const totalSnowballs = addSnowballs(earned);

    // Kort fördröjning så att eleven hinner se den färdiga bilden innan rutan öppnas
    setTimeout(() => {
        endTitleEl.textContent = "🎉 Pusslet är klart!";
        endMessageEl.textContent = `Du löste "${currentPuzzle.title}" (${currentSize}×${currentSize}) på ${moves} drag.`;
        endRewardEl.textContent = `Belöning: +${earned} ❄️ (Totalt: ${totalSnowballs} snöbollar)`;
        endModal.classList.remove("hidden");
    }, 650);
}

nextPuzzleBtn.addEventListener("click", () => {
    endModal.classList.add("hidden");
    const nextIndex = (selectedMotifIndex + 1) % PUZZLES.length;
    startPuzzle(nextIndex, currentSize);
});

function hidePreview() {
    previewOverlay.classList.add("hidden");
    peekBtn.textContent = "👁️ Tjuvkika på bilden";
}

peekBtn.addEventListener("click", () => {
    if (isSolved) return;
    const isHidden = previewOverlay.classList.contains("hidden");
    if (isHidden) {
        previewOverlay.classList.remove("hidden");
        peekBtn.textContent = "🙈 Dölj förhandsvisning";
    } else {
        hidePreview();
    }
});

shuffleBtn.addEventListener("click", () => {
    startPuzzle(selectedMotifIndex, currentSize);
});

menuBtn.addEventListener("click", () => {
    hidePreview();
    renderMotifSelector();
    startModal.classList.remove("hidden");
});

document.querySelectorAll(".diff-btn[data-size]").forEach(btn => {
    btn.addEventListener("click", () => {
        const size = parseInt(btn.getAttribute("data-size"), 10);
        startModal.classList.add("hidden");
        startPuzzle(selectedMotifIndex, size);
    });
});

renderMotifSelector();
// ============================================================================
// IT-NISSARNAS BILDLISTA
// Lägg egna bilder i t.ex. mappen "images/pussel/" och lägg till dem i listan
// nedan med titel och sökväg, t.ex:
// { title: "Skolgården i snö", image: "../images/pussel/skolgarden.jpg" },
// ============================================================================
const PUZZLES = [
    {
        title: "Exempel 1: Tomtegranen",
        image: createSampleSvg("tree")
    },
    {
        title: "Exempel 2: Snögubben",
        image: createSampleSvg("snowman")
    }
];

// Skapar två inbyggda exempelmotiv så att spelet fungerar utan externa bildfiler
function createSampleSvg(type) {
    let svg = "";
    if (type === "tree") {
        svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
            <rect width="400" height="400" fill="#0f172a"/>
            <circle cx="60" cy="60" r="6" fill="#f8fafc"/>
            <circle cx="330" cy="80" r="8" fill="#f8fafc"/>
            <circle cx="110" cy="130" r="5" fill="#f8fafc"/>
            <circle cx="300" cy="170" r="6" fill="#f8fafc"/>
            <rect y="330" width="400" height="70" fill="#e2e8f0"/>
            <rect x="180" y="280" width="40" height="55" fill="#78350f"/>
            <polygon points="200,55 95,180 305,180" fill="#15803d"/>
            <polygon points="200,115 75,245 325,245" fill="#166534"/>
            <polygon points="200,175 55,300 345,300" fill="#14532d"/>
            <polygon points="200,25 210,48 235,48 215,62 222,85 200,71 178,85 185,62 165,48 190,48" fill="#facc15"/>
            <circle cx="165" cy="155" r="10" fill="#ef4444"/>
            <circle cx="235" cy="160" r="10" fill="#38bdf8"/>
            <circle cx="140" cy="220" r="11" fill="#facc15"/>
            <circle cx="255" cy="215" r="11" fill="#ef4444"/>
            <circle cx="120" cy="275" r="12" fill="#38bdf8"/>
            <circle cx="205" cy="265" r="12" fill="#ef4444"/>
            <circle cx="280" cy="280" r="12" fill="#facc15"/>
            <rect x="95" y="305" width="45" height="35" rx="4" fill="#dc2626"/>
            <rect x="113" y="305" width="9" height="35" fill="#facc15"/>
            <rect x="260" y="300" width="50" height="40" rx="4" fill="#0284c7"/>
            <rect x="280" y="300" width="10" height="40" fill="#ffffff"/>
        </svg>`;
    } else {
        svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
            <rect width="400" height="400" fill="#1e3a8a"/>
            <circle cx="330" cy="70" r="32" fill="#fef08a"/>
            <rect y="320" width="400" height="80" fill="#f1f5f9"/>
            <circle cx="200" cy="270" r="68" fill="#ffffff" stroke="#cbd5e1" stroke-width="4"/>
            <circle cx="200" cy="180" r="48" fill="#ffffff" stroke="#cbd5e1" stroke-width="4"/>
            <circle cx="200" cy="112" r="34" fill="#ffffff" stroke="#cbd5e1" stroke-width="4"/>
            <rect x="165" y="74" width="70" height="10" rx="3" fill="#0f172a"/>
            <rect x="176" y="42" width="48" height="34" rx="3" fill="#0f172a"/>
            <rect x="176" y="66" width="48" height="8" fill="#ef4444"/>
            <circle cx="188" cy="105" r="4" fill="#0f172a"/>
            <circle cx="212" cy="105" r="4" fill="#0f172a"/>
            <polygon points="200,112 232,118 200,124" fill="#f97316"/>
            <rect x="168" y="138" width="64" height="14" rx="6" fill="#dc2626"/>
            <rect x="212" y="146" width="14" height="42" rx="4" fill="#dc2626"/>
            <circle cx="200" cy="175" r="5" fill="#0f172a"/>
            <circle cx="200" cy="198" r="5" fill="#0f172a"/>
            <circle cx="200" cy="250" r="5" fill="#0f172a"/>
            <line x1="152" y1="175" x2="95" y2="140" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>
            <line x1="248" y1="175" x2="305" y2="140" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>
        </svg>`;
    }
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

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
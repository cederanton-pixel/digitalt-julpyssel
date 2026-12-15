// ============================================================================
// IT-NISSARNAS BILDLISTA FÖR PIXELGISSNING
// ============================================================================
const PIXEL_LEVELS = {
    easy: [
        {
            image: "../images/Gitarr.jpeg",
            answer: "Gitarr",
            options: ["Gitarr", "Fiol", "Trumma", "Piano"]
        },
        {
            image: "../images/Klocka.jpeg",
            answer: "Klocka",
            options: ["Klocka", "Kompass", "Tallrik", "Spegel"]
        },
        {
            image: "../images/Bok.jpeg",
            answer: "Bok",
            options: ["Bok", "Surfplatta", "Brevlåda", "Paket"]
        }
    ],
    medium: [
        {
            image: "../images/Tomtenisse.jpeg",
            answer: "Tomtenisse",
            options: ["Tomtenisse", "Polkagris", "Pepparkaksgubbe", "Julstrumpa"]
        },
        {
            image: "../images/Julgranskula.jpeg",
            answer: "Julgranskula",
            options: ["Julgranskula", "Äpple", "Snöboll", "Ballong"]
        },
        {
            image: "../images/Soptunna.jpeg",
            answer: "Soptunna",
            options: ["Soptunna", "Brevlåda", "Ryggsäck", "Hink"]
        }
    ],
    hard: [
        {
            image: "../images/Lykta.jpeg",
            answer: "Lykta",
            options: ["Lykta", "Fågelholk", "Brevlåda", "Kamin"]
        },
        {
            image: "../images/Nissedorr.jpeg",
            answer: "Nissedörr",
            options: ["Nissedörr", "Fönster", "Bokhylla", "Skåp"]
        },
        {
            image: "../images/Tavla.jpeg",
            answer: "Tavla",
            options: ["Tavla", "Karta", "Fönster", "TV-skärm"]
        }
    ]
};

// ============================================================================
// SPELLOGIK & POÄNGSYSTEM
// ============================================================================
const startModal = document.getElementById("start-modal");
const levelLabelEl = document.getElementById("level-label");
const progressLabelEl = document.getElementById("progress-label");
const snowballsEl = document.getElementById("snowballs");
const clarityLabelEl = document.getElementById("clarity-label");
const canvas = document.getElementById("pixel-canvas");
const ctx = canvas.getContext("2d");
const sharpenBtn = document.getElementById("sharpen-btn");
const optionsEl = document.getElementById("pixel-options");
const feedbackTextEl = document.getElementById("feedback-text");
const nextImageBtn = document.getElementById("next-image-btn");

const endModal = document.getElementById("end-modal");
const endTitleEl = document.getElementById("end-title");
const endMessageEl = document.getElementById("end-message");
const endRewardEl = document.getElementById("end-reward");
const playAgainBtn = document.getElementById("play-again-btn");

const offscreenCanvas = document.createElement("canvas");
const offCtx = offscreenCanvas.getContext("2d");

const SNOWBALL_KEY = "nissarnas_snowballs";

const LEVEL_NAMES = {
    easy: "Lätt (F–1)",
    medium: "Medel (Åk 2–3)",
    hard: "Svår (Åk 4–6)"
};

// Antal pixlar på bredden/höjden i de 4 skärpestegen per svårighetsgrad
const PIXEL_STEPS = {
    easy: [12, 20, 36, 320],
    medium: [8, 14, 24, 320],
    hard: [5, 9, 16, 320]
};

// Poäng för varje skärpesteg (1/4 -> 4/4)
const STEP_POINTS = [100, 75, 50, 25];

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

let currentLevel = "easy";
let currentImages = [];
let currentIndex = 0;
let clarityStep = 0;
let wrongOnFinalStep = false;
let imageSolved = false;
let totalPoints = 0;
let loadedImg = null;

function shuffleArray(items) {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function getCurrentImagePoints() {
    if (wrongOnFinalStep) return 10;
    return STEP_POINTS[clarityStep] || 25;
}

function updateClarityUI() {
    const currentPts = getCurrentImagePoints();
    clarityLabelEl.textContent = `Skärpa: ${clarityStep + 1}/4 (${currentPts} p)`;

    if (clarityStep >= 3) {
        sharpenBtn.disabled = true;
        sharpenBtn.textContent = `🔍 Högsta skärpan visas (${currentPts} p)`;
    } else {
        const nextPts = STEP_POINTS[clarityStep + 1];
        sharpenBtn.disabled = false;
        sharpenBtn.textContent = `🔍 Gör bilden tydligare (nästa: ${nextPts} p)`;
    }
}

function advanceClarity() {
    if (clarityStep >= 3) return;
    clarityStep++;
    updateClarityUI();
    if (loadedImg) {
        drawPixelatedCanvas(loadedImg, clarityStep);
    }
}

function startLevel(level) {
    currentLevel = level;
    currentImages = [...PIXEL_LEVELS[level]];
    currentIndex = 0;
    totalPoints = 0;

    levelLabelEl.textContent = `Nivå: ${LEVEL_NAMES[level]}`;
    loadCurrentImage();
}

function loadCurrentImage() {
    const item = currentImages[currentIndex];
    clarityStep = 0;
    wrongOnFinalStep = false;
    imageSolved = false;
    loadedImg = null;

    progressLabelEl.textContent = `Bild ${currentIndex + 1}/${currentImages.length} • ${totalPoints} p`;
    updateClarityUI();

    feedbackTextEl.textContent = "";
    feedbackTextEl.className = "feedback-text";
    nextImageBtn.classList.add("hidden");

    // Rita en neutral laddningsbakgrund medan bilden läses in
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const img = new Image();
    img.onload = () => {
        loadedImg = img;
        drawPixelatedCanvas(img, clarityStep);
    };
    img.onerror = () => {
        feedbackTextEl.textContent = `⚠️ Hittar inte bilden: ${item.image}`;
        feedbackTextEl.className = "feedback-text feedback-bad";
    };
    img.src = item.image;

    // Blanda och rita ut svarsknapparna
    optionsEl.innerHTML = "";
    const shuffledOptions = shuffleArray(item.options);

    shuffledOptions.forEach(optionText => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.textContent = optionText;
        btn.addEventListener("click", () => handleOptionClick(btn, optionText, item.answer));
        optionsEl.appendChild(btn);
    });
}

// Beskär bilden centrerat till en kvadrat så att stående foton inte dras ut
function drawImageCover(targetCtx, img, targetW, targetH) {
    const side = Math.min(img.naturalWidth, img.naturalHeight);
    const sx = (img.naturalWidth - side) / 2;
    const sy = (img.naturalHeight - side) / 2;
    targetCtx.drawImage(img, sx, sy, side, side, 0, 0, targetW, targetH);
}

function drawPixelatedCanvas(img, step) {
    const gridSize = PIXEL_STEPS[currentLevel][step];

    if (gridSize >= canvas.width) {
        renderSharpCanvas(img);
        return;
    }

    offscreenCanvas.width = gridSize;
    offscreenCanvas.height = gridSize;

    offCtx.imageSmoothingEnabled = true;
    offCtx.clearRect(0, 0, gridSize, gridSize);
    drawImageCover(offCtx, img, gridSize, gridSize);

    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(offscreenCanvas, 0, 0, gridSize, gridSize, 0, 0, canvas.width, canvas.height);
}

function renderSharpCanvas(img) {
    ctx.imageSmoothingEnabled = true;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawImageCover(ctx, img, canvas.width, canvas.height);
}

sharpenBtn.addEventListener("click", () => {
    if (imageSolved || clarityStep >= 3) return;
    advanceClarity();
});

function handleOptionClick(clickedBtn, chosenOption, correctAnswer) {
    if (imageSolved) return;

    if (chosenOption === correctAnswer) {
        imageSolved = true;
        clickedBtn.classList.add("correct");

        // Avslöja hela bilden i full skärpa
        if (loadedImg) {
            renderSharpCanvas(loadedImg);
        }

        const earnedPoints = getCurrentImagePoints();
        totalPoints += earnedPoints;
        progressLabelEl.textContent = `Bild ${currentIndex + 1}/${currentImages.length} • ${totalPoints} p`;

        optionsEl.querySelectorAll(".option-btn").forEach(btn => (btn.disabled = true));
        sharpenBtn.disabled = true;

        feedbackTextEl.textContent = `🎉 Rätt svar! +${earnedPoints} poäng (Totalt: ${totalPoints} p)`;
        feedbackTextEl.className = "feedback-text feedback-good";

        const isLast = currentIndex >= currentImages.length - 1;
        nextImageBtn.textContent = isLast ? "Visa resultat 🏆" : "Nästa bild ➡️";
        nextImageBtn.classList.remove("hidden");
    } else {
        clickedBtn.classList.add("wrong");
        clickedBtn.disabled = true;

        if (clarityStep < 3) {
            advanceClarity();
            feedbackTextEl.textContent = `❌ Inte riktigt! Bilden blev tydligare (nu ${getCurrentImagePoints()} p).`;
        } else {
            wrongOnFinalStep = true;
            updateClarityUI();
            feedbackTextEl.textContent = "❌ Inte riktigt! Försök igen (nu 10 p).";
        }
        feedbackTextEl.className = "feedback-text feedback-bad";
    }
}

nextImageBtn.addEventListener("click", () => {
    if (currentIndex + 1 < currentImages.length) {
        currentIndex++;
        loadCurrentImage();
    } else {
        onAllImagesFinished();
    }
});

function calculateSnowballReward(points) {
    if (points >= 225) return 3;
    if (points >= 150) return 2;
    return 1;
}

function onAllImagesFinished() {
    nextImageBtn.classList.add("hidden");

    const maxPoints = currentImages.length * 100;
    const earned = calculateSnowballReward(totalPoints);
    const totalSnowballs = addSnowballs(earned);
    const label = earned === 1 ? "snöboll" : "snöbollar";

    endTitleEl.textContent = earned === 3
        ? "🏆 Skarpblick! Vilket resultat!"
        : "🎉 Alla bilder klarade!";

    endMessageEl.textContent = `Du samlade ihop ${totalPoints} av ${maxPoints} poäng på nivån ${LEVEL_NAMES[currentLevel]}.`;
    endRewardEl.textContent = `Belöning: +${earned} ${label} ❄️ (Totalt: ${totalSnowballs} snöbollar)`;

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
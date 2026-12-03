// ============================================================================
// IT-NISSARNAS BILDLISTA FÖR PIXELGISSNING
// Lägg egna kvadratiska bilder (.jpg eller .png) i t.ex. "images/pixel/" och
// lägg till dem under "easy" (F–1), "medium" (Åk 2–3) eller "hard" (Åk 4–6):
// {
//     image: "../images/pixel/tomte.jpg",
//     answer: "Skolans tomte",
//     options: ["Skolans tomte", "Pepparkaka", "Julgran", "Snögubbe"]
// },
// Viktigt: Texten i "answer" måste finnas med exakt likadant i "options".
// ============================================================================
const PIXEL_IMAGES = {
    easy: [
        {
            image: createSamplePixelSvg("gift"),
            answer: "Julklapp",
            options: ["Julklapp", "Snögubbe", "Julgran", "Polkagris"]
        },
        {
            image: createSamplePixelSvg("tree"),
            answer: "Julgran",
            options: ["Julgran", "Julklapp", "Pepparkaksgubbe", "Julstjärna"]
        },
        {
            image: createSamplePixelSvg("snowman"),
            answer: "Snögubbe",
            options: ["Snögubbe", "Rudolf", "Julstrumpa", "Julgran"]
        }
    ],
    medium: [
        {
            image: createSamplePixelSvg("candycane"),
            answer: "Polkagris",
            options: ["Polkagris", "Julstrumpa", "Julklapp", "Adventsljus"]
        },
        {
            image: createSamplePixelSvg("gingerbread"),
            answer: "Pepparkaksgubbe",
            options: ["Pepparkaksgubbe", "Rudolf", "Snögubbe", "Tomten"]
        },
        {
            image: createSamplePixelSvg("stocking"),
            answer: "Julstrumpa",
            options: ["Julstrumpa", "Julklapp", "Polkagris", "Julstjärna"]
        }
    ],
    hard: [
        {
            image: createSamplePixelSvg("rudolf"),
            answer: "Rudolf",
            options: ["Rudolf", "Pepparkaksgubbe", "Julgran", "Adventsljus"]
        },
        {
            image: createSamplePixelSvg("candle"),
            answer: "Adventsljus",
            options: ["Adventsljus", "Julstjärna", "Polkagris", "Snögubbe"]
        },
        {
            image: createSamplePixelSvg("star"),
            answer: "Julstjärna",
            options: ["Julstjärna", "Adventsljus", "Julklapp", "Rudolf"]
        }
    ]
};

// Skapar 9 tydliga exempelillustrationer så att spelet fungerar utan externa filer
function createSamplePixelSvg(type) {
    const illustrations = {
        gift: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320">
            <rect width="320" height="320" fill="#1e3a8a"/>
            <rect x="65" y="105" width="190" height="165" rx="12" fill="#dc2626"/>
            <rect x="55" y="85" width="210" height="34" rx="8" fill="#b91c1c"/>
            <rect x="144" y="85" width="32" height="185" fill="#facc15"/>
            <rect x="65" y="172" width="190" height="28" fill="#facc15"/>
            <ellipse cx="132" cy="68" rx="30" ry="18" fill="#facc15"/>
            <ellipse cx="188" cy="68" rx="30" ry="18" fill="#facc15"/>
            <circle cx="160" cy="74" r="14" fill="#eab308"/>
        </svg>`,
        tree: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320">
            <rect width="320" height="320" fill="#0f172a"/>
            <rect y="275" width="320" height="45" fill="#e2e8f0"/>
            <rect x="140" y="235" width="40" height="45" fill="#78350f"/>
            <polygon points="160,45 75,145 245,145" fill="#16a34a"/>
            <polygon points="160,95 55,200 265,200" fill="#15803d"/>
            <polygon points="160,145 40,250 280,250" fill="#166534"/>
            <circle cx="160" cy="36" r="18" fill="#facc15"/>
            <circle cx="130" cy="130" r="11" fill="#ef4444"/>
            <circle cx="195" cy="135" r="11" fill="#38bdf8"/>
            <circle cx="115" cy="185" r="12" fill="#facc15"/>
            <circle cx="205" cy="180" r="12" fill="#ef4444"/>
            <circle cx="100" cy="230" r="13" fill="#38bdf8"/>
            <circle cx="165" cy="222" r="13" fill="#ef4444"/>
            <circle cx="225" cy="232" r="13" fill="#facc15"/>
        </svg>`,
        snowman: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320">
            <rect width="320" height="320" fill="#0284c7"/>
            <rect y="265" width="320" height="55" fill="#f8fafc"/>
            <circle cx="160" cy="225" r="58" fill="#ffffff"/>
            <circle cx="160" cy="145" r="42" fill="#ffffff"/>
            <circle cx="160" cy="86" r="30" fill="#ffffff"/>
            <rect x="128" y="54" width="64" height="9" fill="#0f172a"/>
            <rect x="138" y="26" width="44" height="30" fill="#0f172a"/>
            <circle cx="150" cy="80" r="4" fill="#0f172a"/>
            <circle cx="170" cy="80" r="4" fill="#0f172a"/>
            <polygon points="160,86 196,92 160,98" fill="#f97316"/>
            <rect x="132" y="110" width="56" height="14" rx="6" fill="#dc2626"/>
        </svg>`,
        candycane: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320">
            <rect width="320" height="320" fill="#1e293b"/>
            <path d="M120 115 A45 45 0 0 1 210 115 L210 265" fill="none" stroke="#ffffff" stroke-width="38" stroke-linecap="round"/>
            <path d="M120 115 A45 45 0 0 1 210 115 L210 265" fill="none" stroke="#dc2626" stroke-width="38" stroke-dasharray="28 28" stroke-linecap="butt"/>
        </svg>`,
        gingerbread: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320">
            <rect width="320" height="320" fill="#0f172a"/>
            <circle cx="160" cy="75" r="42" fill="#b45309"/>
            <rect x="75" y="122" width="170" height="34" rx="17" fill="#b45309"/>
            <rect x="122" y="115" width="76" height="95" rx="20" fill="#b45309"/>
            <rect x="122" y="190" width="32" height="85" rx="16" fill="#b45309"/>
            <rect x="166" y="190" width="32" height="85" rx="16" fill="#b45309"/>
            <circle cx="146" cy="66" r="6" fill="#ffffff"/>
            <circle cx="174" cy="66" r="6" fill="#ffffff"/>
            <path d="M144 88 Q160 102 176 88" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
            <circle cx="160" cy="145" r="8" fill="#ef4444"/>
            <circle cx="160" cy="175" r="8" fill="#22c55e"/>
        </svg>`,
        stocking: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320">
            <rect width="320" height="320" fill="#14532d"/>
            <path d="M135 65 H215 V195 Q215 255 155 255 H105 A35 35 0 0 1 105 185 H135 Z" fill="#dc2626"/>
            <rect x="125" y="45" width="100" height="38" rx="12" fill="#f8fafc"/>
            <circle cx="105" cy="220" r="24" fill="#facc15"/>
        </svg>`,
        rudolf: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320">
            <rect width="320" height="320" fill="#1e3a8a"/>
            <path d="M125 95 L95 35 M110 65 L80 60 M195 95 L225 35 M210 65 L240 60" stroke="#fef3c7" stroke-width="12" stroke-linecap="round"/>
            <ellipse cx="160" cy="175" rx="68" ry="82" fill="#92400e"/>
            <ellipse cx="160" cy="205" rx="48" ry="38" fill="#d97706"/>
            <circle cx="136" cy="148" r="9" fill="#ffffff"/>
            <circle cx="184" cy="148" r="9" fill="#ffffff"/>
            <circle cx="136" cy="148" r="4" fill="#0f172a"/>
            <circle cx="184" cy="148" r="4" fill="#0f172a"/>
            <circle cx="160" cy="198" r="20" fill="#ef4444"/>
        </svg>`,
        candle: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320">
            <rect width="320" height="320" fill="#0f172a"/>
            <ellipse cx="160" cy="268" rx="85" ry="22" fill="#16a34a"/>
            <rect x="132" y="125" width="56" height="140" rx="8" fill="#dc2626"/>
            <rect x="157" y="102" width="6" height="24" fill="#f8fafc"/>
            <path d="M160 42 Q184 78 160 104 Q136 78 160 42 Z" fill="#facc15"/>
            <path d="M160 62 Q172 82 160 98 Q148 82 160 62 Z" fill="#f97316"/>
        </svg>`,
        star: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320">
            <rect width="320" height="320" fill="#0f172a"/>
            <circle cx="160" cy="160" r="115" fill="rgba(250,204,21,0.16)"/>
            <polygon points="160,35 193,118 282,124 214,181 235,268 160,220 85,268 106,181 38,124 127,118" fill="#facc15"/>
            <circle cx="160" cy="160" r="26" fill="#fef08a"/>
        </svg>`
    };
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(illustrations[type]);
}

// ============================================================================
// SPELLOGIK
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

let currentLevel = "easy";
let currentImages = [];
let currentIndex = 0;
let clarityStep = 0;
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

function startLevel(level) {
    currentLevel = level;
    currentImages = [...PIXEL_IMAGES[level]];
    currentIndex = 0;
    totalPoints = 0;

    levelLabelEl.textContent = `Nivå: ${LEVEL_NAMES[level]}`;
    loadCurrentImage();
}

function loadCurrentImage() {
    const item = currentImages[currentIndex];
    clarityStep = 0;
    imageSolved = false;
    loadedImg = null;

    progressLabelEl.textContent = `Bild ${currentIndex + 1}/${currentImages.length}`;
    clarityLabelEl.textContent = "Skärpa: 1/4";
    sharpenBtn.disabled = false;
    sharpenBtn.textContent = "🔍 Gör bilden tydligare";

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
    offCtx.drawImage(img, 0, 0, gridSize, gridSize);

    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(offscreenCanvas, 0, 0, gridSize, gridSize, 0, 0, canvas.width, canvas.height);
}

function renderSharpCanvas(img) {
    ctx.imageSmoothingEnabled = true;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
}

sharpenBtn.addEventListener("click", () => {
    if (imageSolved || clarityStep >= 3) return;

    clarityStep++;
    clarityLabelEl.textContent = `Skärpa: ${clarityStep + 1}/4`;

    if (loadedImg) {
        drawPixelatedCanvas(loadedImg, clarityStep);
    }

    if (clarityStep >= 3) {
        sharpenBtn.disabled = true;
        sharpenBtn.textContent = "🔍 Högsta skärpan visas";
    }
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

        const earnedPoints = Math.max(1, 4 - clarityStep);
        totalPoints += earnedPoints;

        optionsEl.querySelectorAll(".option-btn").forEach(btn => (btn.disabled = true));
        sharpenBtn.disabled = true;

        feedbackTextEl.textContent = `🎉 Rätt svar! (+${earnedPoints} poäng)`;
        feedbackTextEl.className = "feedback-text feedback-good";

        const isLast = currentIndex >= currentImages.length - 1;
        nextImageBtn.textContent = isLast ? "Visa resultat 🏆" : "Nästa bild ➡️";
        nextImageBtn.classList.remove("hidden");
    } else {
        clickedBtn.classList.add("wrong");
        clickedBtn.disabled = true;

        feedbackTextEl.textContent = "❌ Inte riktigt! Prova ett annat alternativ eller skärp bilden.";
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

function onAllImagesFinished() {
    nextImageBtn.classList.add("hidden");

    const maxPoints = currentImages.length * 4;
    const gotSharpBonus = totalPoints >= maxPoints - 2;
    const earned = gotSharpBonus ? 3 : 2;
    const totalSnowballs = addSnowballs(earned);

    endTitleEl.textContent = gotSharpBonus
        ? "🏆 Skarpblick! Vilket resultat!"
        : "🎉 Alla bilder klarade!";

    endMessageEl.textContent = `Du samlade ihop ${totalPoints} av ${maxPoints} poäng på nivån ${LEVEL_NAMES[currentLevel]}.`;
    endRewardEl.textContent = gotSharpBonus
        ? `Belöning: +${earned} ❄️ inkl. skärpebonus! (Totalt: ${totalSnowballs} snöbollar)`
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

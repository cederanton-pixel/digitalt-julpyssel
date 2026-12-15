// ============================================================================
// IT-NISSARNAS REBUSLISTA (6 REBUSAR PER NIVÅ)
// ============================================================================
const REBUSES = {
    easy: [
        {
            parts: [
                { type: "icon", icon: "❄️" },
                { type: "op", value: "+" },
                { type: "icon", icon: "👨" }
            ],
            answer: "Snögubbe",
            options: ["Snögubbe", "Tomtenisse", "Snöängel", "Pepparkaksgubbe"]
        },
        {
            parts: [
                { type: "icon", icon: "❄️" },
                { type: "op", value: "+" },
                { type: "icon", icon: "⚽" }
            ],
            answer: "Snöboll",
            options: ["Snöboll", "Julgranskula", "Snöflinga", "Isbit"]
        },
        {
            parts: [
                { type: "icon", icon: "🎄" },
                { type: "op", value: "+" },
                { type: "icon", icon: "🎁" }
            ],
            answer: "Julklapp",
            options: ["Julklapp", "Julgran", "Julstrumpa", "Julkort"]
        },
        {
            parts: [
                { type: "icon", icon: "🎄" },
                { type: "op", value: "+" },
                { type: "icon", icon: "⭐" }
            ],
            answer: "Julstjärna",
            options: ["Julstjärna", "Julkula", "Julklapp", "Tomteluva"]
        },
        {
            parts: [
                { type: "icon", icon: "⭐" },
                { type: "op", value: "+" },
                { type: "icon", icon: "👦" }
            ],
            answer: "Stjärngosse",
            options: ["Stjärngosse", "Tomtenisse", "Pepparkaksgubbe", "Lucia"]
        },
        {
            parts: [
                { type: "icon", icon: "🎄" },
                { type: "op", value: "+" },
                { type: "icon", icon: "🍬" }
            ],
            answer: "Julgodis",
            options: ["Julgodis", "Julgröt", "Julmust", "Pepparkaka"]
        }
    ],
    medium: [
        {
            parts: [
                { type: "icon", icon: "🎅" },
                { type: "op", value: "+" },
                { type: "icon", icon: "🏭" }
            ],
            answer: "Tomteverkstad",
            options: ["Tomteverkstad", "Tomtenisse", "Tomtesläde", "Pepparkakshus"]
        },
        {
            parts: [
                { type: "icon", icon: "🎄" },
                { type: "op", value: "+" },
                { type: "icon", icon: "🍖" }
            ],
            answer: "Julskinka",
            options: ["Julskinka", "Julgröt", "Köttbullar", "Julkorv"]
        },
        {
            parts: [
                { type: "icon", icon: "🍫" },
                { type: "op", value: "+" },
                { type: "icon", icon: "📅" }
            ],
            answer: "Chokladkalender",
            options: ["Chokladkalender", "Chokladask", "Julkort", "Önskelista"]
        },
        {
            parts: [
                { type: "icon", icon: "🤫" },
                { type: "op", value: "+" },
                { type: "icon", icon: "🌙" }
            ],
            answer: "Stilla natt",
            options: ["Stilla natt", "Midnatt", "Julafton", "Vinternatt"]
        },
        {
            parts: [
                { type: "icon", icon: "🦌" },
                { type: "op", value: "+" },
                { type: "icon", icon: "🔴" },
                { type: "op", value: "+" },
                { type: "icon", icon: "👃" }
            ],
            answer: "Rudolf med röda mulen",
            options: ["Rudolf med röda mulen", "Tomtens släde", "Bjällerklang", "Tomtenissen"]
        },
        {
            parts: [
                { type: "text", value: "Peppar" },
                { type: "op", value: "+" },
                { type: "icon", icon: "🍪" },
                { type: "op", value: "+" },
                { type: "icon", icon: "👨" }
            ],
            answer: "Pepparkaksgubbe",
            options: ["Pepparkaksgubbe", "Pepparkakshus", "Lussebulle", "Sockerbagare"]
        }
    ],
    hard: [
        {
            parts: [
                { type: "text", value: "(JUBEL − BE)" },
                { type: "op", value: "+" },
                { type: "text", value: "(GRANNE − NE)" }
            ],
            answer: "Julgran",
            options: ["Julgran", "Jubelfest", "Granne", "Julgransfot"]
        },
        {
            parts: [
                { type: "text", value: "(JULI − I)" },
                { type: "op", value: "+" },
                { type: "text", value: "(MUSTASCH − ASCH)" }
            ],
            answer: "Julmust",
            options: ["Julmust", "Julmat", "Mustasch", "Glögg"]
        },
        {
            parts: [
                { type: "icon", icon: "❄️" },
                { type: "op", value: "+" },
                { type: "icon", icon: "⚽" },
                { type: "op", value: "+" },
                { type: "icon", icon: "⚔️" }
            ],
            answer: "Snöbollskrig",
            options: ["Snöbollskrig", "Snöstorm", "Snögubbe", "Snöfästning"]
        },
        {
            parts: [
                { type: "text", value: "(TOMTEN − N)" },
                { type: "op", value: "+" },
                { type: "text", value: "(BLOSSAR − AR)" }
            ],
            answer: "Tomtebloss",
            options: ["Tomtebloss", "Tomteluva", "Fyrverkeri", "Stearinljus"]
        },
        {
            parts: [
                { type: "text", value: "(SNÖA − A)" },
                { type: "op", value: "+" },
                { type: "text", value: "(LYKTAN − N)" }
            ],
            answer: "Snölykta",
            options: ["Snölykta", "Snöflinga", "Gatlykta", "Snögrotta"]
        },
        {
            parts: [
                { type: "text", value: "(JULI − I)" },
                { type: "op", value: "+" },
                { type: "text", value: "(BORDET − ET)" }
            ],
            answer: "Julbord",
            options: ["Julbord", "Julkort", "Skrivbord", "Julgodis"]
        }
    ]
};

// ============================================================================
// SPELLOGIK
// ============================================================================
const startModal = document.getElementById("start-modal");
const levelLabelEl = document.getElementById("level-label");
const progressLabelEl = document.getElementById("progress-label");
const snowballsEl = document.getElementById("snowballs");
const rebusBoardEl = document.getElementById("rebus-board");
const optionsEl = document.getElementById("rebus-options");
const feedbackTextEl = document.getElementById("feedback-text");
const nextRebusBtn = document.getElementById("next-rebus-btn");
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
let currentRebuses = [];
let currentIndex = 0;
let firstTryCorrect = 0;
let hadWrongAttempt = false;
let rebusSolved = false;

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
    currentRebuses = [...REBUSES[level]];
    currentIndex = 0;
    firstTryCorrect = 0;

    levelLabelEl.textContent = `Nivå: ${LEVEL_NAMES[level]}`;
    renderRebus();
}

function renderRebus() {
    const rebus = currentRebuses[currentIndex];
    hadWrongAttempt = false;
    rebusSolved = false;

    progressLabelEl.textContent = `Rebus ${currentIndex + 1}/${currentRebuses.length}`;

    // Rita ut rebusens byggblock
    rebusBoardEl.innerHTML = "";
    rebus.parts.forEach(part => {
        if (part.type === "icon") {
            const tile = document.createElement("div");
            tile.className = "rebus-tile";

            const iconSpan = document.createElement("span");
            iconSpan.className = "rebus-icon";
            iconSpan.textContent = part.icon;
            tile.appendChild(iconSpan);

            rebusBoardEl.appendChild(tile);
        } else if (part.type === "text") {
            const token = document.createElement("div");
            token.className = "rebus-text-token";
            token.textContent = part.value;
            rebusBoardEl.appendChild(token);
        } else if (part.type === "op") {
            const op = document.createElement("span");
            op.className = "rebus-operator";
            op.textContent = part.value;
            rebusBoardEl.appendChild(op);
        }
    });

    const equalsOp = document.createElement("span");
    equalsOp.className = "rebus-operator";
    equalsOp.textContent = "=";

    const mysteryBox = document.createElement("div");
    mysteryBox.id = "rebus-mystery";
    mysteryBox.className = "rebus-mystery";
    mysteryBox.textContent = "❓";

    rebusBoardEl.append(equalsOp, mysteryBox);

    // Återställ återkoppling och nästa-knapp
    feedbackTextEl.textContent = "";
    feedbackTextEl.className = "feedback-text";
    nextRebusBtn.classList.add("hidden");

    // Blanda och rita ut svarsalternativen
    optionsEl.innerHTML = "";
    const shuffledOptions = shuffleArray(rebus.options);

    shuffledOptions.forEach(optionText => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.textContent = optionText;
        btn.addEventListener("click", () => handleOptionClick(btn, optionText, rebus.answer));
        optionsEl.appendChild(btn);
    });
}

function handleOptionClick(clickedBtn, chosenOption, correctAnswer) {
    if (rebusSolved) return;

    if (chosenOption === correctAnswer) {
        rebusSolved = true;
        clickedBtn.classList.add("correct");

        if (!hadWrongAttempt) {
            firstTryCorrect++;
        }

        const mysteryBox = document.getElementById("rebus-mystery");
        if (mysteryBox) {
            mysteryBox.textContent = `✅ ${correctAnswer}`;
        }

        optionsEl.querySelectorAll(".option-btn").forEach(btn => (btn.disabled = true));

        feedbackTextEl.textContent = "🎉 Rätt svar!";
        feedbackTextEl.className = "feedback-text feedback-good";

        const isLast = currentIndex >= currentRebuses.length - 1;
        nextRebusBtn.textContent = isLast ? "Visa resultat 🏆" : "Nästa rebus ➡️";
        nextRebusBtn.classList.remove("hidden");
    } else {
        hadWrongAttempt = true;
        clickedBtn.classList.add("wrong");
        clickedBtn.disabled = true;

        feedbackTextEl.textContent = "❌ Inte riktigt! Försök med ett annat svar.";
        feedbackTextEl.className = "feedback-text feedback-bad";
    }
}

nextRebusBtn.addEventListener("click", () => {
    if (currentIndex + 1 < currentRebuses.length) {
        currentIndex++;
        renderRebus();
    } else {
        onAllRebusesFinished();
    }
});

function onAllRebusesFinished() {
    nextRebusBtn.classList.add("hidden");

    const earned = Math.ceil(firstTryCorrect * 0.5);
    const totalSnowballs = setSnowballs(getSnowballs() + earned);
    const snowballWord = earned === 1 ? "snöboll" : "snöbollar";

    endTitleEl.textContent = firstTryCorrect === currentRebuses.length
        ? "🏆 Alla rätt på första försöket!"
        : "🎉 Alla rebusar klarade!";

    endMessageEl.textContent = `Du klarade ${firstTryCorrect} av ${currentRebuses.length} rebusar på första försöket på nivån ${LEVEL_NAMES[currentLevel]}.`;
    endRewardEl.textContent = `Belöning: +${earned} ${snowballWord} ❄️ (Totalt: ${totalSnowballs} snöbollar)`;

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
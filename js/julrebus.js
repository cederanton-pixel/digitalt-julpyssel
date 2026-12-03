// ============================================================================
// IT-NISSARNAS REBUSLISTA
// Lägg till fler rebusar under "easy" (F–1), "medium" (Åk 2–3) eller "hard" (Åk 4–6).
// Varje rebus byggs upp av byggblock i "parts":
//   { type: "icon", icon: "❄️", label: "Snö" }  -> Bildbricka (ta bort "label" för svårare nivå)
//   { type: "text", value: "POLKA" }            -> Textbricka eller bokstavsbyte (t.ex. "H → J")
//   { type: "op", value: "+" }                  -> Räknetecken ("+" eller "−")
// Viktigt: Texten i "answer" måste finnas med exakt likadant i "options".
// ============================================================================
const REBUSES = {
    easy: [
        {
            parts: [
                { type: "icon", icon: "❄️", label: "Snö" },
                { type: "op", value: "+" },
                { type: "icon", icon: "⚽", label: "Boll" }
            ],
            hint: "Den är vit, kall och man kan kasta den på vintern.",
            answer: "Snöboll",
            options: ["Snöboll", "Snögubbe", "Isboll", "Julklapp"]
        },
        {
            parts: [
                { type: "icon", icon: "🎅", label: "Tomte" },
                { type: "op", value: "+" },
                { type: "icon", icon: "👩", label: "Mor" }
            ],
            hint: "Hon bor i tomteverkstaden och kokar julgröt.",
            answer: "Tomtemor",
            options: ["Tomtemor", "Tomtenisse", "Pepparkaksgumma", "Lucia"]
        },
        {
            parts: [
                { type: "icon", icon: "🦌", label: "Ren" },
                { type: "op", value: "+" },
                { type: "icon", icon: "🛷", label: "Släde" }
            ],
            hint: "Det är så här jultomten färdas genom natten.",
            answer: "Rensläde",
            options: ["Rensläde", "Snöskoter", "Tomteverkstad", "Julgran"]
        }
    ],
    medium: [
        {
            parts: [
                { type: "text", value: "POLKA" },
                { type: "op", value: "+" },
                { type: "icon", icon: "🐷" }
            ],
            hint: "En rödvit randig karamell som kommer från Gränna.",
            answer: "Polkagris",
            options: ["Polkagris", "Marsipangris", "Skumtomte", "Knäck"]
        },
        {
            parts: [
                { type: "text", value: "LUSSE" },
                { type: "op", value: "+" },
                { type: "icon", icon: "🐱" }
            ],
            hint: "Ett gult saffransbröd med russin som äts den 13 december.",
            answer: "Lussekatt",
            options: ["Lussekatt", "Pepparkaka", "Kanelbulle", "Julskinka"]
        },
        {
            parts: [
                { type: "icon", icon: "🌶️" },
                { type: "op", value: "+" },
                { type: "icon", icon: "🍪" }
            ],
            hint: "Första bilden är stark (peppar) och den andra är en kaka.",
            answer: "Pepparkaka",
            options: ["Pepparkaka", "Saffransbulle", "Chokladboll", "Struva"]
        }
    ],
    hard: [
        {
            parts: [
                { type: "icon", icon: "🎡" },
                { type: "text", value: "H → J" },
                { type: "op", value: "+" },
                { type: "icon", icon: "👏" }
            ],
            hint: "Första bilden är ett hjul (byt H mot J) och andra bilden visar händer som klappar.",
            answer: "Julklapp",
            options: ["Julklapp", "Julgran", "Hjultomte", "Snöflinga"]
        },
        {
            parts: [
                { type: "icon", icon: "❄️" },
                { type: "op", value: "+" },
                { type: "icon", icon: "🪰" },
                { type: "text", value: "U → IN" }
            ],
            hint: "Lägg ihop snö med fluga, men byt ut U i fluga mot IN.",
            answer: "Snöflinga",
            options: ["Snöflinga", "Snöstorm", "Flugsvamp", "Istapp"]
        },
        {
            parts: [
                { type: "icon", icon: "🌶️" },
                { type: "op", value: "+" },
                { type: "icon", icon: "🍰" },
                { type: "text", value: "A → S" },
                { type: "op", value: "+" },
                { type: "icon", icon: "🏠" }
            ],
            hint: "Lägg ihop peppar, kaka (byt sista A mot S) och hus.",
            answer: "Pepparkakshus",
            options: ["Pepparkakshus", "Tomteverkstad", "Pepparkaksdeg", "Snölykta"]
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
const hintBtn = document.getElementById("hint-btn");
const hintBox = document.getElementById("hint-box");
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
let hintUnlocked = false;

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
    hintUnlocked = false;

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

            if (part.label) {
                const subLabel = document.createElement("span");
                subLabel.className = "rebus-sublabel";
                subLabel.textContent = part.label;
                tile.appendChild(subLabel);
            }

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

    // Återställ ledtråd
    hintBox.classList.add("hidden");
    hintBox.textContent = "";
    hintBtn.disabled = false;
    hintBtn.textContent = "💡 Köp ledtråd (1 ❄️)";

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
        hintBtn.disabled = true;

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

hintBtn.addEventListener("click", () => {
    if (rebusSolved || hintUnlocked) return;

    const currentSnowballs = getSnowballs();
    if (currentSnowballs < 1) {
        feedbackTextEl.textContent = "❄️ Du behöver minst 1 snöboll för att köpa en ledtråd!";
        feedbackTextEl.className = "feedback-text feedback-bad";
        return;
    }

    setSnowballs(currentSnowballs - 1);
    hintUnlocked = true;

    const rebus = currentRebuses[currentIndex];
    hintBox.textContent = `💡 Ledtråd: ${rebus.hint}`;
    hintBox.classList.remove("hidden");
    hintBtn.disabled = true;
    hintBtn.textContent = "💡 Ledtråd upplåst";

    if (!hadWrongAttempt) {
        feedbackTextEl.textContent = "";
    }
});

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

    const allOnFirstTry = firstTryCorrect === currentRebuses.length;
    const earned = allOnFirstTry ? 3 : 2;
    const totalSnowballs = setSnowballs(getSnowballs() + earned);

    endTitleEl.textContent = allOnFirstTry
        ? "🏆 Alla rätt på första försöket!"
        : "🎉 Alla rebusar klarade!";

    endMessageEl.textContent = `Du löste ${firstTryCorrect} av ${currentRebuses.length} rebusar på första försöket på nivån ${LEVEL_NAMES[currentLevel]}.`;
    endRewardEl.textContent = allOnFirstTry
        ? `Belöning: +${earned} ❄️ inkl. felfri-bonus! (Totalt: ${totalSnowballs} snöbollar)`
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
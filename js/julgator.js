// ============================================================================
// IT-NISSARNAS GÅTLISTA
// ============================================================================
const RIDDLES = {
    easy: [
        {
            question: "Vilken gubbe har aldrig varit barn?",
            answer: "Snögubbe",
            options: ["Tomten", "Snögubbe", "En ren", "En tomtenisse"],
            hint: "Han byggs ute på vintern och har ofta en morot som näsa."
        },
        {
            question: "Vilka katter mår bäst i hög värme?",
            answer: "Lussekatter",
            options: ["Bondkatter", "Isbjörnar", "Lussekatter", "Lejon"],
            hint: "De är gula, har russin på sig och gräddas i ugnen till lucia."
        },
        {
            question: "Vem raskar över isen?",
            answer: "Räven",
            options: ["Snögubben", "Pepparkakan", "Tomten", "Räven"],
            hint: "Ett orange skogsdjur med yvig svans som man sjunger om när man dansar runt granen."
        }
    ],
    medium: [
        {
            question: "Vem har aldrig klätt sig själv trots att den är gammal?",
            answer: "Julgranen",
            options: ["Snögubben", "Julgranen", "Tomten", "Julbocken"],
            hint: "Den står inne i rummet och får kulor, glitter och en stjärna i toppen."
        },
        {
            question: "Jag växer neråt istället för uppåt, har rötter i taket och dör när solen tittar fram. Vad är jag?",
            answer: "Istapp",
            options: ["Snödriva", "Rimfrost", "Istapp", "Istunnel"],
            hint: "Den är spetsig, genomskinlig och hänger ofta längs hustaken på vintern."
        },
        {
            question: "Vad äter snögubben till frukost?",
            answer: "Snöflingor",
            options: ["Isbitar", "Snöbollar", "Snöflingor", "Istappar"],
            hint: "Det faller från himlen när det snöar, men låter också som något man häller på filen på morgonen."
        }
    ],
    hard: [
        {
            question: "Vad är det som jämrar sig när det är kallt, dansar när det blåser och gråter när det är varmt?",
            answer: "Snön",
            acceptedAnswers: [
                "snö",
                "snön",
                "snöflinga",
                "en snöflinga",
                "snöflingor"
            ],
            hint: "Det faller från himlen på vintern, knarrar under skorna i kylan och smälter till vatten när det blir plusgrader."
        },
        {
            question: "Jag har 24 luckor men inga fönster, och krymper lite grann varje morgon i december. Vad är jag?",
            answer: "Adventskalender",
            acceptedAnswers: [
                "adventskalender",
                "en adventskalender",
                "adventskalendern",
                "advents kalender",
                "julkalender",
                "en julkalender",
                "julkalendern",
                "jul kalender",
                "chokladkalender",
                "en chokladkalender",
                "chokladkalendern",
                "kalender",
                "en kalender",
                "kalendern"
            ],
            hint: "Den räknar ner dagarna fram till julafton och har en siffra för varje dag fram till den 24:e."
        },
        {
            question: "Jag är född ur vatten, men om du lägger mig i varmt vatten försvinner jag. Vad är jag?",
            answer: "Is",
            acceptedAnswers: [
                "is",
                "isen",
                "isbit",
                "en isbit",
                "isbiten",
                "isbitar",
                "istapp",
                "en istapp",
                "istappen",
                "istappar"
            ],
            hint: "Det är fruset vatten som är halt att gå på och ofta läggs i glas för att kyla ner drycker."
        }
    ]
};

// ============================================================================
// SPELLOGIK & SNÖBOLLSSYSTEM (1 ❄️ PER GÅTA)
// ============================================================================
const startModal = document.getElementById("start-modal");
const levelLabelEl = document.getElementById("level-label");
const progressLabelEl = document.getElementById("progress-label");
const snowballsEl = document.getElementById("snowballs");
const riddleTextEl = document.getElementById("riddle-text");
const hintBtn = document.getElementById("hint-btn");
const hintBox = document.getElementById("hint-box");
const optionsEl = document.getElementById("riddle-options");
const feedbackTextEl = document.getElementById("feedback-text");
const nextRiddleBtn = document.getElementById("next-riddle-btn");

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

// Max antal gissningar per gåta (2 på flerval, 3 på fritext)
const MAX_ATTEMPTS = {
    easy: 2,
    medium: 2,
    hard: 3
};

function getSnowballs() {
    return parseInt(localStorage.getItem(SNOWBALL_KEY) || "0", 10);
}

function addSnowballs(amount) {
    const updated = Math.max(0, getSnowballs() + amount);
    localStorage.setItem(SNOWBALL_KEY, updated.toString());
    if (snowballsEl) snowballsEl.textContent = updated;
    return updated;
}

if (snowballsEl) snowballsEl.textContent = getSnowballs();

let currentLevel = "easy";
let currentRiddles = [];
let currentIndex = 0;
let earnedSnowballs = 0;
let wrongAttempts = 0;
let riddleSnowballAvailable = true;
let riddleFinished = false;
let hintUnlocked = false;

function shuffleArray(items) {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function updateRiddleHeader() {
    const valueText = riddleSnowballAvailable ? "1 ❄️" : "0 ❄️";
    progressLabelEl.textContent = `Gåta ${currentIndex + 1}/${currentRiddles.length} • Värde: ${valueText}`;
}

function startLevel(level) {
    currentLevel = level;
    currentRiddles = [...RIDDLES[level]];
    currentIndex = 0;
    earnedSnowballs = 0;

    levelLabelEl.textContent = `Nivå: ${LEVEL_NAMES[level]}`;
    renderRiddle();
}

function renderRiddle() {
    const riddle = currentRiddles[currentIndex];
    wrongAttempts = 0;
    riddleSnowballAvailable = true;
    riddleFinished = false;
    hintUnlocked = false;

    updateRiddleHeader();
    riddleTextEl.textContent = riddle.question;

    // Återställ ledtråd
    hintBox.classList.add("hidden");
    hintBox.textContent = "";
    hintBtn.disabled = false;
    hintBtn.textContent = "💡 Ta ledtråd (kostar gåtans ❄️)";

    // Återställ återkoppling och nästa-knapp
    feedbackTextEl.textContent = "";
    feedbackTextEl.className = "feedback-text";
    nextRiddleBtn.classList.add("hidden");

    optionsEl.innerHTML = "";

    if (Array.isArray(riddle.options) && riddle.options.length > 0) {
        // Flervalsknappar (Lätt och Medel)
        const shuffledOptions = shuffleArray(riddle.options);

        shuffledOptions.forEach(optionText => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "option-btn";
            btn.textContent = optionText;
            btn.addEventListener("click", () => handleOptionClick(btn, optionText, riddle.answer));
            optionsEl.appendChild(btn);
        });
    } else {
        // Fritextfält + svarsknapp (Svår)
        const inputWrap = document.createElement("div");
        inputWrap.style.gridColumn = "1 / -1";
        inputWrap.style.display = "flex";
        inputWrap.style.flexDirection = "column";
        inputWrap.style.gap = "10px";
        inputWrap.style.width = "100%";

        const inputEl = document.createElement("input");
        inputEl.type = "text";
        inputEl.id = "riddle-text-input";
        inputEl.placeholder = "Skriv ditt svar här...";
        inputEl.autocomplete = "off";
        inputEl.spellcheck = false;
        inputEl.style.padding = "14px 16px";
        inputEl.style.fontSize = "1.1rem";
        inputEl.style.borderRadius = "10px";
        inputEl.style.border = "2px solid #38bdf8";
        inputEl.style.backgroundColor = "#0f172a";
        inputEl.style.color = "#ffffff";
        inputEl.style.textAlign = "center";

        const submitBtn = document.createElement("button");
        submitBtn.type = "button";
        submitBtn.className = "option-btn";
        submitBtn.textContent = "✔️ Svara";

        const submitHandler = () => handleTextSubmit(inputEl, submitBtn, riddle);

        submitBtn.addEventListener("click", submitHandler);
        inputEl.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                submitHandler();
            }
        });

        inputWrap.append(inputEl, submitBtn);
        optionsEl.appendChild(inputWrap);
        setTimeout(() => inputEl.focus(), 50);
    }
}

function showNextButton() {
    const isLast = currentIndex >= currentRiddles.length - 1;
    nextRiddleBtn.textContent = isLast ? "Visa resultat 🏆" : "Nästa gåta ➡️";
    nextRiddleBtn.classList.remove("hidden");
}

function handleOptionClick(clickedBtn, chosenOption, correctAnswer) {
    if (riddleFinished) return;

    if (chosenOption === correctAnswer) {
        riddleFinished = true;
        clickedBtn.classList.add("correct");
        optionsEl.querySelectorAll(".option-btn").forEach(btn => (btn.disabled = true));
        hintBtn.disabled = true;

        if (riddleSnowballAvailable) {
            earnedSnowballs++;
            feedbackTextEl.textContent = "🎉 Rätt på första försöket! (+1 ❄️)";
        } else {
            const reason = hintUnlocked ? "ledtråd använd" : "fel tidigare";
            feedbackTextEl.textContent = `🎉 Rätt svar! (0 ❄️ – ${reason})`;
        }
        feedbackTextEl.className = "feedback-text feedback-good";
        showNextButton();
        return;
    }

    // Fel gissning på flerval
    wrongAttempts++;
    riddleSnowballAvailable = false;
    updateRiddleHeader();

    clickedBtn.classList.add("wrong");
    clickedBtn.disabled = true;

    const attemptsLeft = MAX_ATTEMPTS[currentLevel] - wrongAttempts;

    if (attemptsLeft > 0) {
        feedbackTextEl.textContent = `❌ Fel svar! ${attemptsLeft} försök kvar (snöbollen för denna gåta är förlorad).`;
        feedbackTextEl.className = "feedback-text feedback-bad";
    } else {
        // Slut på försök – lås knappar och visa rätt svar
        riddleFinished = true;
        hintBtn.disabled = true;

        optionsEl.querySelectorAll(".option-btn").forEach(btn => {
            btn.disabled = true;
            if (btn.textContent === correctAnswer) {
                btn.classList.add("correct");
            }
        });

        feedbackTextEl.textContent = `❌ Slut på försök! Rätt svar var: ${correctAnswer} (0 ❄️).`;
        feedbackTextEl.className = "feedback-text feedback-bad";
        showNextButton();
    }
}

function isTextAnswerCorrect(rawInput, riddle) {
    const cleaned = rawInput.trim().toLowerCase();
    if (!cleaned) return false;

    const validAnswers = (riddle.acceptedAnswers || [riddle.answer])
        .map(ans => ans.trim().toLowerCase());

    return validAnswers.includes(cleaned);
}

function handleTextSubmit(inputEl, submitBtn, riddle) {
    if (riddleFinished) return;

    const rawText = inputEl.value;
    if (!rawText.trim()) {
        feedbackTextEl.textContent = "✍️ Skriv ett svar i rutan först!";
        feedbackTextEl.className = "feedback-text feedback-bad";
        inputEl.focus();
        return;
    }

    if (isTextAnswerCorrect(rawText, riddle)) {
        riddleFinished = true;
        inputEl.disabled = true;
        submitBtn.disabled = true;
        inputEl.style.borderColor = "#4ade80";
        submitBtn.classList.add("correct");
        hintBtn.disabled = true;

        if (riddleSnowballAvailable) {
            earnedSnowballs++;
            feedbackTextEl.textContent = `🎉 Rätt på första försöket! ${riddle.answer} (+1 ❄️)`;
        } else {
            const reason = hintUnlocked ? "ledtråd använd" : "fel tidigare";
            feedbackTextEl.textContent = `🎉 Rätt svar! ${riddle.answer} (0 ❄️ – ${reason})`;
        }
        feedbackTextEl.className = "feedback-text feedback-good";
        showNextButton();
        return;
    }

    // Fel gissning på fritext
    wrongAttempts++;
    riddleSnowballAvailable = false;
    updateRiddleHeader();

    const attemptsLeft = MAX_ATTEMPTS[currentLevel] - wrongAttempts;

    if (attemptsLeft > 0) {
        inputEl.style.borderColor = "#ef4444";
        feedbackTextEl.textContent = `❌ Inte riktigt! ${attemptsLeft} försök kvar (0 ❄️ på denna gåta).`;
        feedbackTextEl.className = "feedback-text feedback-bad";
        inputEl.focus();
    } else {
        // Slut på försök – lås fältet och avslöja svaret
        riddleFinished = true;
        inputEl.disabled = true;
        submitBtn.disabled = true;
        inputEl.style.borderColor = "#ef4444";
        hintBtn.disabled = true;

        feedbackTextEl.textContent = `❌ Slut på försök! Rätt svar var: ${riddle.answer} (0 ❄️).`;
        feedbackTextEl.className = "feedback-text feedback-bad";
        showNextButton();
    }
}

hintBtn.addEventListener("click", () => {
    if (riddleFinished || hintUnlocked) return;

    hintUnlocked = true;
    riddleSnowballAvailable = false;
    updateRiddleHeader();

    const riddle = currentRiddles[currentIndex];
    hintBox.textContent = `💡 Ledtråd: ${riddle.hint}`;
    hintBox.classList.remove("hidden");
    hintBtn.disabled = true;
    hintBtn.textContent = "💡 Ledtråd använd (0 ❄️)";

    if (wrongAttempts === 0) {
        feedbackTextEl.textContent = "💡 Ledtråd upplåst – snöbollen för den här gåtan är förbrukad.";
        feedbackTextEl.className = "feedback-text";
    }
});

nextRiddleBtn.addEventListener("click", () => {
    if (currentIndex + 1 < currentRiddles.length) {
        currentIndex++;
        renderRiddle();
    } else {
        onAllRiddlesFinished();
    }
});

function onAllRiddlesFinished() {
    nextRiddleBtn.classList.add("hidden");

    const totalSnowballs = addSnowballs(earnedSnowballs);
    const maxSnowballs = currentRiddles.length;
    const label = earnedSnowballs === 1 ? "snöboll" : "snöbollar";

    if (earnedSnowballs === maxSnowballs) {
        endTitleEl.textContent = "🏆 Full pott! Alla rätt direkt!";
    } else if (earnedSnowballs > 0) {
        endTitleEl.textContent = "🎉 Omgången är klar!";
    } else {
        endTitleEl.textContent = "❄️ Omgången är klar!";
    }

    endMessageEl.textContent = earnedSnowballs > 0
        ? `Du vann ${earnedSnowballs} av ${maxSnowballs} snöbollar på nivån ${LEVEL_NAMES[currentLevel]}.`
        : `Du fick 0 av ${maxSnowballs} snöbollar den här gången. Svara rätt på första försöket utan ledtråd för att vinna snöbollar!`;

    endRewardEl.textContent = `Belöning: +${earnedSnowballs} ${label} ❄️ (Totalt: ${totalSnowballs} snöbollar)`;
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
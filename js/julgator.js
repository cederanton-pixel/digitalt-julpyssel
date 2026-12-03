// ============================================================================
// IT-NISSARNAS GÅTLISTA
// Lägg till fler gåtor under "easy" (F–1), "medium" (Åk 2–3) eller "hard" (Åk 4–6).
// Kopiera ett block med { question, hint, answer, options } och fyll i egna texter.
// Viktigt: Texten i "answer" måste finnas med exakt likadant i "options".
// ============================================================================
const RIDDLES = {
    easy: [
        {
            question: "Jag har en morot till näsa och smälter när vårsolen kommer. Vem är jag?",
            hint: "Man rullar tre stora snöbollar och staplar dem på varandra.",
            answer: "En snögubbe",
            options: ["En snögubbe", "En pepparkaka", "Tomten", "En ren"]
        },
        {
            question: "Jag kommer på natten med en stor säck full av paket och har vitt skägg. Vem är jag?",
            hint: "Jag brukar säga 'Ho, ho, ho!' och åker släde.",
            answer: "Jultomten",
            options: ["Jultomten", "Snögubben", "Pepparkaksgubben", "Lucia"]
        },
        {
            question: "Jag är grön hela året och kläs med kulor, glitter och en stjärna i toppen. Vad är jag?",
            hint: "Man dansar runt mig på julafton och lägger klapparna under mina grenar.",
            answer: "En julgran",
            options: ["En julgran", "En adventsljusstake", "En tomteverkstad", "En julstrumpa"]
        }
    ],
    medium: [
        {
            question: "Jag har fyra ljus som tänds ett i taget varje söndag fram till jul. Vad är jag?",
            hint: "Jag står ofta på bordet eller i fönstret i december.",
            answer: "En adventsljusstake",
            options: ["En adventsljusstake", "En julstjärna", "En fyrverkeripjäs", "En tomtebloss"]
        },
        {
            question: "Jag drar tomtens släde genom natten och har en alldeles röd och lysande mule. Vem är jag?",
            hint: "Jag går längst fram i spannet och visar vägen i dimman.",
            answer: "Rudolf",
            options: ["Rudolf", "Bambi", "Sven", "Blixten"]
        },
        {
            question: "Jag bakas med ingefära, kanel och nejlika och kan formas som gubbar, gummor eller hjärtan. Vad är jag?",
            hint: "En gammal sägen säger att man blir snäll om man äter mig.",
            answer: "Pepparkaka",
            options: ["Pepparkaka", "Lussekatt", "Knäck", "Skumtomte"]
        }
    ],
    hard: [
        {
            question: "Jag faller tyst från himlen utan att slå mig, och ingen av mina miljarder syskon ser likadan ut. Vad är jag?",
            hint: "Jag består av iskristaller och förvandlas till vatten i din varma hand.",
            answer: "En snöflinga",
            options: ["En snöflinga", "En istapp", "Ett hagelkorn", "Ett stjärnfall"]
        },
        {
            question: "Ju mer du tar bort från mig, desto större blir jag – men i december brukar jag fyllas ända upp till kanten. Vad är jag?",
            hint: "Man hänger mig vid öppna spisen eller vid sängen på kvällen före julafton.",
            answer: "En julstrumpa",
            options: ["En julstrumpa", "En snölykta", "En adventskalender", "En pepparkaksburk"]
        },
        {
            question: "Jag har ingen mun men kan ändå berätta vilken dag det är, och jag krymper med en lucka varje morgon fram till julafton. Vad är jag?",
            hint: "Jag har 24 luckor och kan innehålla bilder, choklad eller små uppdrag.",
            answer: "En adventskalender",
            options: ["En adventskalender", "En önskelista", "En julklappsetikett", "En almanacka"]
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
let currentRiddles = [];
let currentIndex = 0;
let firstTryCorrect = 0;
let hadWrongAttempt = false;
let riddleSolved = false;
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
    currentRiddles = [...RIDDLES[level]];
    currentIndex = 0;
    firstTryCorrect = 0;

    levelLabelEl.textContent = `Nivå: ${LEVEL_NAMES[level]}`;
    renderRiddle();
}

function renderRiddle() {
    const riddle = currentRiddles[currentIndex];
    hadWrongAttempt = false;
    riddleSolved = false;
    hintUnlocked = false;

    progressLabelEl.textContent = `Gåta ${currentIndex + 1}/${currentRiddles.length}`;
    riddleTextEl.textContent = riddle.question;

    // Återställ ledtråd
    hintBox.classList.add("hidden");
    hintBox.textContent = "";
    hintBtn.disabled = false;
    hintBtn.textContent = "💡 Köp ledtråd (1 ❄️)";

    // Återställ återkoppling och nästa-knapp
    feedbackTextEl.textContent = "";
    feedbackTextEl.className = "feedback-text";
    nextRiddleBtn.classList.add("hidden");

    // Blanda och rita ut svarsalternativen
    optionsEl.innerHTML = "";
    const shuffledOptions = shuffleArray(riddle.options);

    shuffledOptions.forEach(optionText => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.textContent = optionText;
        btn.addEventListener("click", () => handleOptionClick(btn, optionText, riddle.answer));
        optionsEl.appendChild(btn);
    });
}

function handleOptionClick(clickedBtn, chosenOption, correctAnswer) {
    if (riddleSolved) return;

    if (chosenOption === correctAnswer) {
        riddleSolved = true;
        clickedBtn.classList.add("correct");

        if (!hadWrongAttempt) {
            firstTryCorrect++;
        }

        // Lås alla svarsknappar och ledtrådsknappen
        optionsEl.querySelectorAll(".option-btn").forEach(btn => (btn.disabled = true));
        hintBtn.disabled = true;

        feedbackTextEl.textContent = "🎉 Rätt svar!";
        feedbackTextEl.className = "feedback-text feedback-good";

        const isLast = currentIndex >= currentRiddles.length - 1;
        nextRiddleBtn.textContent = isLast ? "Visa resultat 🏆" : "Nästa gåta ➡️";
        nextRiddleBtn.classList.remove("hidden");
    } else {
        hadWrongAttempt = true;
        clickedBtn.classList.add("wrong");
        clickedBtn.disabled = true;

        feedbackTextEl.textContent = "❌ Inte riktigt! Försök med ett annat svar.";
        feedbackTextEl.className = "feedback-text feedback-bad";
    }
}

hintBtn.addEventListener("click", () => {
    if (riddleSolved || hintUnlocked) return;

    const currentSnowballs = getSnowballs();
    if (currentSnowballs < 1) {
        feedbackTextEl.textContent = "❄️ Du behöver minst 1 snöboll för att köpa en ledtråd!";
        feedbackTextEl.className = "feedback-text feedback-bad";
        return;
    }

    setSnowballs(currentSnowballs - 1);
    hintUnlocked = true;

    const riddle = currentRiddles[currentIndex];
    hintBox.textContent = `💡 Ledtråd: ${riddle.hint}`;
    hintBox.classList.remove("hidden");
    hintBtn.disabled = true;
    hintBtn.textContent = "💡 Ledtråd upplåst";

    if (!hadWrongAttempt) {
        feedbackTextEl.textContent = "";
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

    const allOnFirstTry = firstTryCorrect === currentRiddles.length;
    const earned = allOnFirstTry ? 3 : 2;
    const totalSnowballs = setSnowballs(getSnowballs() + earned);

    endTitleEl.textContent = allOnFirstTry
        ? "🏆 Alla rätt på första försöket!"
        : "🎉 Alla gåtor klarade!";

    endMessageEl.textContent = `Du klarade ${firstTryCorrect} av ${currentRiddles.length} gåtor på första försöket på nivån ${LEVEL_NAMES[currentLevel]}.`;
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
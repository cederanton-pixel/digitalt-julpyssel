const activities = [
    {
        id: 13,
        title: "Nisse-pussel",
        type: "game",
        category: "Julspel",
        icon: "🧩",
        content: "games/nisse-pussel.html",
        description: "Lägg pussel med julmotiv från skolan i tre svårighetsgrader!"
    },
    {
        id: 14,
        title: "Julgåtor",
        category: "Julspel",
        type: "game",
        icon: "🕯️",
        content: "games/julgator.html",
        description: "Lös kluriga julgåtor i tre nivåer och använd snöbollar till ledtrådar!"
    },
    {
        id: 11,
        title: "Tomtesmyg",
        type: "game",
        category: "Julspel",
        icon: "👣",
        content: "games/tomtesmyg.html",
        description: "Smyg förbi barnen och lös mattetal vid skorstenarna!"
    },
    {
        id: 16,
        title: "Julrebus",
        type: "game",
        category: "Julspel",
        icon: "🤔",
        content: "games/julrebus.html",
        description: "Lägg ihop bilder och bokstavsledtrådar för att lista ut rätt julord!"
    },
    {
        id: 10,
        title: "Tomtens julstrumpa",
        type: "game",
        category: "Julspel",
        icon: `<svg width="54" height="54" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="display:inline-block;vertical-align:middle;">
            <path d="M21 11 C15 4, 27 2, 27 11" fill="none" stroke="#22c55e" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M22 16 H44 V36 C44 40, 54 42, 54 50 C54 57, 46 60, 36 58 L24 54 C19 52, 18 46, 20 40 L22 16 Z" fill="#dc2626" stroke="#991b1b" stroke-width="2.5" stroke-linejoin="round"/>
            <path d="M47 42 C51 44, 54 46, 54 50 C54 55, 50 58, 44 58 C46 53, 46 47, 47 42 Z" fill="#fde047"/>
            <path d="M20 43 C24 44, 27 48, 25 54 C20 52, 18 48, 20 43 Z" fill="#fde047"/>
            <rect x="18" y="10" width="30" height="11" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        </svg>`,
        content: "games/julsacken.html",
        description: "Fånga julklappar och polkagrisar men undvik spindlar!"
    },
    {
        id: 12,
        title: "Julkodning",
        type: "game",
        category: "Julspel",
        icon: "💻",
        content: "games/julkodning.html",
        description: "Programmera Tomten ut ur verkstaden med kodblock och loopar!"
    },
    {
        id: 15,
        title: "Pixelgissning",
        type: "game",
        category: "Julspel",
        icon: "🖼️",
        content: "games/pixelgissning.html",
        description: "Gissa vad de pixliga julbilderna föreställer innan skärpan skruvas upp!"
    },
    {
        id: 17,
        title: "Julkorsord",
        type: "game",
        category: "Julspel",
        icon: "📰",
        content: "games/julkorsord.html",
        description: "Fyll i julorden i korsordet och lås upp bokstäver med snöbollar!"
    },
  {
        id: 18,
        title: "Snöbollskastning",
        type: "game",
        category: "Julspel",
        isFinal: true,
        icon: "🧌",
        content: "games/snobollskastning.html",
        description: "Använd dina insamlade snöbollar och jaga bort jultrollen i skolans fönster!"
    }
];

const grid = document.getElementById("activity-grid");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");
const closeModalBtn = document.getElementById("closeModal");

activities.forEach(activity => {
    const card = document.createElement("button");
    card.type = "button";
    card.classList.add("activity-card", activity.type);

    if (activity.isFinal) {
        card.classList.add("final-game");
        card.innerHTML = `
            <div class="card-icon">${activity.icon}</div>
            <div class="final-card-body">
                <span class="final-badge">🏆 FINALSPEL – RÄDDA JOHANNES SKOLA</span>
                <h3>${activity.title}</h3>
                <p class="final-desc">${activity.description}</p>
            </div>
        `;
    } else {
        card.innerHTML = `
            <div class="card-icon">${activity.icon}</div>
            <h3>${activity.title}</h3>
        `;
    }

    card.addEventListener("click", () => {
        if (activity.type === "game" || activity.type === "video") {
            window.location.href = activity.content;
        } else {
            modalBody.innerHTML = activity.content;
            modal.classList.remove("hidden");
        }
    });

    grid.appendChild(card);
});

if (closeModalBtn) {
    closeModalBtn.addEventListener("click", () => {
        modal.classList.add("hidden");
    });
}

// Läser in och visar totalt antal insamlade snöbollar
function updateSnowballCounter() {
    const counterEl = document.getElementById("total-snowballs");
    if (counterEl) {
        const savedSnowballs = localStorage.getItem("nissarnas_snowballs") || "0";
        counterEl.textContent = savedSnowballs;
    }
}

updateSnowballCounter();
window.addEventListener("pageshow", updateSnowballCounter);

// Infofönster vid första besöket + knapp för att öppna igen
const welcomeModal = document.getElementById("welcome-modal");
const closeWelcomeBtn = document.getElementById("close-welcome-btn");
const openMissionBtn = document.getElementById("open-mission-btn");
const WELCOME_SEEN_KEY = "nissarnas_welcome_seen";

if (welcomeModal) {
    if (!sessionStorage.getItem(WELCOME_SEEN_KEY)) {
        welcomeModal.classList.remove("hidden");
    }

    if (closeWelcomeBtn) {
        closeWelcomeBtn.addEventListener("click", () => {
            sessionStorage.setItem(WELCOME_SEEN_KEY, "true");
            welcomeModal.classList.add("hidden");
        });
    }

    if (openMissionBtn) {
        openMissionBtn.addEventListener("click", () => {
            welcomeModal.classList.remove("hidden");
        });
    }
}

// Skapar ett diskret snöfall i bakgrunden
function createSnowfall() {
    const snowContainer = document.getElementById("snow-container");
    if (!snowContainer) return;

    const flakeCount = 32;
    for (let i = 0; i < flakeCount; i++) {
        const flake = document.createElement("span");
        flake.className = "snowflake";

        const size = (Math.random() * 4 + 3).toFixed(1);
        flake.style.width = `${size}px`;
        flake.style.height = `${size}px`;
        flake.style.left = `${(Math.random() * 100).toFixed(2)}%`;
        flake.style.opacity = (Math.random() * 0.5 + 0.25).toFixed(2);
        flake.style.animationDuration = `${(Math.random() * 8 + 7).toFixed(1)}s`;
        flake.style.animationDelay = `-${(Math.random() * 10).toFixed(1)}s`;

        snowContainer.appendChild(flake);
    }
}

createSnowfall();
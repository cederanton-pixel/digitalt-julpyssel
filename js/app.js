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
    icon: `<svg width="48" height="48" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="display:inline-block;vertical-align:middle;">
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
    icon: "⛄",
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
    card.classList.add("activity-card", activity.type);

    card.innerHTML = `
        <div class="card-icon">${activity.icon}</div>
        <h3>${activity.title}</h3>
    `;

    // NYTT: Lyssnare som aktiveras när man klickar på kortet
    card.addEventListener("click", () => {
        if (activity.type === "game" || activity.type === "video") {
            // Skicka användaren direkt till spelsidan eller videon
            window.location.href = activity.content;
        } else {
            // Öppna text och läsning i den inbyggda popup-rutan (modalen)
            modalBody.innerHTML = activity.content;
            modal.classList.remove("hidden");
        }
    });

    grid.appendChild(card);
});

// NYTT: Funktion för att stänga popup-rutan för text-aktiviteter
if (closeModalBtn) {
    closeModalBtn.addEventListener("click", () => {
        modal.classList.add("hidden");
    });
// Läser in och visar totalt antal insamlade snöbollar
function updateSnowballCounter() {
    const counterEl = document.getElementById("total-snowballs");
    if (counterEl) {
        const savedSnowballs = localStorage.getItem("nissarnas_snowballs") || "0";
        counterEl.textContent = savedSnowballs;
    }
}

updateSnowballCounter();
// Uppdaterar räknaren även när elever backar tillbaka till startsidan på iPad
window.addEventListener("pageshow", updateSnowballCounter);
}

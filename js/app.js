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
        title: "Tomtens Julsäck",
        type: "game",
        category: "Julspel",
        icon: "🎅",
        content: "games/julsacken.html",
        description: "Fånga julklappar och polkagrisar men undvik kolbitar!"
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

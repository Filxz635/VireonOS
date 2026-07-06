// =========================
// 🛡️ VIREON OS
// Lekcja 1
// =========================

// Tworzenie mapy
const map = L.map("map").setView([50.06143, 19.93658], 13);

// Warstwa OpenStreetMap
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap"
}).addTo(map);

// Główny marker Vireon
const marker = L.marker([50.06143, 19.93658]).addTo(map);

marker.bindPopup(`
<h3>🛡️ Vireon OS</h3>
<p>System uruchomiony.</p>
`).openPopup();

// Panel AI
document.getElementById("ai").innerHTML =
"✅ Vireon AI online.";

// Panel urządzeń
document.getElementById("devices").innerHTML =
`
🟢 Vireon Core
`;

// Panel alertów
document.getElementById("events").innerHTML =
`
Brak alertów.
`;

console.log("✅ Vireon OS uruchomiony.");

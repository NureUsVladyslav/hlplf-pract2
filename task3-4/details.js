function getEvents() {
  const saved = localStorage.getItem("events");
  return saved ? JSON.parse(saved) : [];
}

const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

const events = getEvents();
const eventItem = events.find((event) => event.id === id);

const details = document.getElementById("details");

if (!eventItem) {
  details.innerHTML = "<h1>Подію не знайдено</h1>";
} else {
  details.innerHTML = `
    <h1>${eventItem.title}</h1>
    <p><strong>Тип:</strong> ${eventItem.type}</p>
    <p><strong>Дата:</strong> ${eventItem.date}</p>
    <p><strong>Місце:</strong> ${eventItem.place}</p>
    <p><strong>Опис:</strong> ${eventItem.description}</p>
    <p><strong>Широта:</strong> ${eventItem.lat}</p>
    <p><strong>Довгота:</strong> ${eventItem.lng}</p>
  `;

  const map = L.map("details-map").setView([eventItem.lat, eventItem.lng], 12);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
  }).addTo(map);

  L.marker([eventItem.lat, eventItem.lng])
    .addTo(map)
    .bindPopup(eventItem.title)
    .openPopup();
}

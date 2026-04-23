const defaultEvents = [
  {
    id: 1,
    title: "Літній концерт",
    type: "Концерт",
    date: "2026-06-20",
    place: "Київ",
    description: "Великий концерт просто неба.",
    lat: 50.4501,
    lng: 30.5234,
  },
  {
    id: 2,
    title: "Арт-виставка",
    type: "Виставка",
    date: "2026-07-05",
    place: "Львів",
    description: "Виставка сучасного мистецтва.",
    lat: 49.8397,
    lng: 24.0297,
  },
];

function getEvents() {
  const saved = localStorage.getItem("events");
  if (saved) return JSON.parse(saved);

  localStorage.setItem("events", JSON.stringify(defaultEvents));
  return defaultEvents;
}

function saveEvents(events) {
  localStorage.setItem("events", JSON.stringify(events));
}

let events = getEvents();

const map = L.map("map").setView([49.0, 31.0], 6);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

const markersLayer = L.layerGroup().addTo(map);

function renderMarkers() {
  markersLayer.clearLayers();

  events.forEach((event) => {
    L.marker([event.lat, event.lng]).addTo(markersLayer).bindPopup(`
        <strong>${event.title}</strong><br>
        ${event.type}<br>
        <a href="details.html?id=${event.id}">Детальніше</a>
      `);
  });
}

function renderList() {
  const list = document.getElementById("events-list");
  list.innerHTML = "";

  events.forEach((event) => {
    const card = document.createElement("div");
    card.className = "event-card";

    card.innerHTML = `
      <h3>${event.title}</h3>
      <p><strong>Тип:</strong> ${event.type}</p>
      <p><strong>Дата:</strong> ${event.date}</p>
      <p><strong>Місце:</strong> ${event.place}</p>
      <a href="details.html?id=${event.id}">Перейти до деталей</a>
    `;

    list.appendChild(card);
  });
}

document.getElementById("event-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const newEvent = {
    id: Date.now(),
    title: document.getElementById("title").value.trim(),
    type: document.getElementById("type").value.trim(),
    date: document.getElementById("date").value,
    place: document.getElementById("place").value.trim(),
    description: document.getElementById("description").value.trim(),
    lat: Number(document.getElementById("lat").value),
    lng: Number(document.getElementById("lng").value),
  };

  events.push(newEvent);
  saveEvents(events);

  renderMarkers();
  renderList();

  map.setView([newEvent.lat, newEvent.lng], 10);

  e.target.reset();
});

renderMarkers();
renderList();

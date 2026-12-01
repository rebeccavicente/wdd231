import { places } from "../data/discover.mjs";

/* ---------- Cards ---------- */
const container = document.querySelector("#discover-cards");

function buildCard(place) {
  const card = document.createElement("article");
  card.className = "place-card";

  const title = document.createElement("h2");
  title.textContent = place.name;

  const figure = document.createElement("figure");
  const img = document.createElement("img");
  img.src = place.image;
  img.alt = place.alt;
  img.width = 300;
  img.height = 200;
  img.loading = "lazy";
  figure.appendChild(img);

  const address = document.createElement("address");
  address.textContent = place.address;

  const description = document.createElement("p");
  description.textContent = place.description;

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Learn more";
  button.setAttribute("aria-label", `Learn more about ${place.name}`);

  card.append(title, figure, address, description, button);
  return card;
}

places.forEach((place) => container.appendChild(buildCard(place)));

/* ---------- Visit message (localStorage) ---------- */
const messageBox = document.querySelector("#visit-message");
const messageText = document.querySelector("#visit-message-text");
const closeButton = document.querySelector("#visit-message-close");

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const now = Date.now();
let lastVisit = null;

try {
  lastVisit = localStorage.getItem("lastVisit");
} catch (error) {
  console.warn("localStorage is not available:", error);
}

if (!lastVisit) {
  messageText.textContent = "Welcome! Let us know if you have any questions.";
} else {
  const days = Math.floor((now - Number(lastVisit)) / MS_PER_DAY);

  if (days < 1) {
    messageText.textContent = "Back so soon! Awesome!";
  } else {
    messageText.textContent = `You last visited ${days} ${days === 1 ? "day" : "days"} ago.`;
  }
}

try {
  localStorage.setItem("lastVisit", String(now));
} catch (error) {
  console.warn("Could not save the visit date:", error);
}

messageBox.hidden = false;

closeButton.addEventListener("click", () => {
  messageBox.hidden = true;
});

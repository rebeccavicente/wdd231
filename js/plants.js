import "./nav.js";

const list = document.querySelector("#plant-list");
const status = document.querySelector("#status");
const dialog = document.querySelector("#plant-dialog");
const controlIds = ["light-filter", "difficulty-filter", "pet-filter", "saved-filter"];
let plants = [];
let favorites = readStorage("plantpal-favorites", []);

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function saveFilters() {
  const values = {};
  controlIds.forEach((id) => {
    const el = document.querySelector(`#${id}`);
    values[id] = el.type === "checkbox" ? el.checked : el.value;
  });
  localStorage.setItem("plantpal-filters", JSON.stringify(values));
}

function restoreFilters() {
  Object.entries(readStorage("plantpal-filters", {})).forEach(([id, value]) => {
    const el = document.querySelector(`#${id}`);
    if (!el) return;
    if (el.type === "checkbox") el.checked = value;
    else el.value = value;
  });
}

function filtered() {
  const light = document.querySelector("#light-filter").value;
  const difficulty = document.querySelector("#difficulty-filter").value;
  const petOnly = document.querySelector("#pet-filter").checked;
  const savedOnly = document.querySelector("#saved-filter").checked;
  return plants.filter(
    (p) =>
      (!light || p.light === light) &&
      (!difficulty || p.difficulty === difficulty) &&
      (!petOnly || p.petSafe) &&
      (!savedOnly || favorites.includes(p.id))
  );
}

function render() {
  const shown = filtered();
  status.textContent = `Showing ${shown.length} of ${plants.length} plants. ${favorites.length} saved in My Plants.`;
  list.innerHTML = shown
    .map((p) => {
      const saved = favorites.includes(p.id);
      return `
    <article class="card">
      <h2>${p.name}</h2>
      <dl>
        <dt>Light:</dt><dd>${p.light}</dd>
        <dt>Water:</dt><dd>${p.water}</dd>
        <dt>Difficulty:</dt><dd>${p.difficulty}</dd>
        <dt>Pet-safe:</dt><dd>${p.petSafe ? "Yes" : "No"}</dd>
      </dl>
      <button class="button" type="button" data-details="${p.id}">Details</button>
      <button class="button" type="button" data-save="${p.id}" aria-pressed="${saved}">${saved ? "Saved" : "Save"}</button>
    </article>`;
    })
    .join("");
}

function showDetails(id) {
  const p = plants.find((plant) => plant.id === id);
  document.querySelector("#dialog-title").textContent = p.name;
  document.querySelector("#dialog-body").innerHTML = `
    <p>${p.tips}</p>
    <dl>
      <dt>Ideal temperature</dt><dd>${p.temperature}</dd>
      <dt>Light</dt><dd>${p.light}</dd>
      <dt>Watering</dt><dd>${p.water}</dd>
      <dt>Safe for pets</dt><dd>${p.petSafe ? "Yes" : "No, keep away from cats and dogs"}</dd>
    </dl>`;
  dialog.showModal();
}

list.addEventListener("click", (event) => {
  const details = event.target.closest("[data-details]");
  const save = event.target.closest("[data-save]");
  if (details) showDetails(Number(details.dataset.details));
  if (save) {
    const id = Number(save.dataset.save);
    favorites = favorites.includes(id) ? favorites.filter((f) => f !== id) : [...favorites, id];
    localStorage.setItem("plantpal-favorites", JSON.stringify(favorites));
    render();
  }
});

document.querySelector("#close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const filterForm = document.querySelector("#filters");
filterForm.addEventListener("change", () => {
  saveFilters();
  render();
});
filterForm.addEventListener("submit", (event) => event.preventDefault());

async function loadPlants() {
  try {
    const response = await fetch("data/plants.json");
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
    plants = await response.json();
    restoreFilters();
    render();
  } catch (error) {
    status.textContent = "Sorry, the plants could not be loaded. Please refresh the page.";
    console.error(error);
  }
}

loadPlants();

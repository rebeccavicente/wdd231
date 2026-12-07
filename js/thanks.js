import "./nav.js";

const labels = { name: "Name", email: "Email", light: "Light", water: "Watering", pets: "Pets" };
const results = document.querySelector("#results");

new URLSearchParams(window.location.search).forEach((value, key) => {
  const dt = document.createElement("dt");
  const dd = document.createElement("dd");
  dt.textContent = labels[key] ?? key;
  dd.textContent = value;
  results.append(dt, dd);
});

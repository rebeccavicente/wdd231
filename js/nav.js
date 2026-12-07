const button = document.querySelector("#menu-btn");
const list = document.querySelector("#site-nav");

button.addEventListener("click", () => {
  const open = list.classList.toggle("open");
  button.setAttribute("aria-expanded", open);
});

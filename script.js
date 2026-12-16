const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const workMenu = document.querySelector(".work-menu");
const year = document.querySelector("#year");

if (year) {
  year.textContent = String(new Date().getFullYear());
}

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    primaryNav.classList.toggle("is-open", !isExpanded);
    if (isExpanded && workMenu instanceof HTMLDetailsElement) workMenu.open = false;
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
      if (workMenu) workMenu.open = false;
    }
  });
}

if (workMenu instanceof HTMLDetailsElement) {
  document.addEventListener("click", (event) => {
    if (event.target instanceof Node && !workMenu.contains(event.target)) {
      workMenu.open = false;
    }
  });

  workMenu.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && workMenu.open) {
      workMenu.open = false;
      workMenu.querySelector("summary")?.focus();
    }
  });
}

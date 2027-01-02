const menuButton = document.querySelector("#menuButton");
const dropdownMenu = document.querySelector("#dropdownMenu");
const columnHeaders = document.querySelectorAll(".column-header");

function openMenu() {
  dropdownMenu.hidden = false;
  menuButton.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  dropdownMenu.hidden = true;
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  isOpen ? closeMenu() : openMenu();
});

columnHeaders.forEach((header) => {
  header.addEventListener("click", () => {
    const content = header.nextElementSibling;
    const isExpanded = header.getAttribute("aria-expanded") === "true";

    header.setAttribute("aria-expanded", String(!isExpanded));
    content.classList.toggle("is-collapsed", isExpanded);
  });
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".menu-wrapper") && !event.target.closest(".dropdown-menu")) {
    closeMenu();
  }
});

document.addEventListener("focusin", (event) => {
  if (!dropdownMenu.hidden && event.target !== menuButton && !dropdownMenu.contains(event.target)) {
    closeMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || dropdownMenu.hidden) {
    return;
  }

  const focusWasInMenu = dropdownMenu.contains(document.activeElement);
  closeMenu();

  if (focusWasInMenu) {
    menuButton.focus();
  }
});

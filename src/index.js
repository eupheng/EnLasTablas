// JS Goes here - ES6 supported

import "./css/main.scss";

import initSignIn from "./js/sign-in";
import initDonate from "./js/donate";
import initForms from "./js/forms";
import initClassFilters from "./js/filter";

const mobileMenu = document.querySelector("[data-mobile-menu]");
const nav = document.querySelector("[data-nav]");

function toggleMobileMenu() {
  const isOpen = nav.classList.toggle("menu-open");
  mobileMenu.setAttribute("aria-expanded", String(isOpen));
  const label = isOpen
    ? mobileMenu.dataset.labelClose || "Close menu"
    : mobileMenu.dataset.labelOpen || "Open menu";
  mobileMenu.setAttribute("aria-label", label);
}

if (mobileMenu && nav) {
  mobileMenu.addEventListener("click", toggleMobileMenu);
}

initSignIn();
initDonate();
initForms();
initClassFilters();

// JS Goes here - ES6 supported

import "./css/main.scss";

import initCalendars from "./js/calendar";
import initSignIn from "./js/sign-in";
import initDonate from "./js/donate";

const mobileMenu = document.querySelector("[data-mobile-menu]");
const nav = document.querySelector("[data-nav]");

function toggleMobileMenu() {
  const isOpen = nav.classList.toggle("menu-open");
  mobileMenu.setAttribute("aria-expanded", String(isOpen));
  mobileMenu.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

if (mobileMenu && nav) {
  mobileMenu.addEventListener("click", toggleMobileMenu);
}

initCalendars();
initSignIn();
initDonate();

// Say hello
// eslint-disable-next-line no-console
console.log("🦊 Hello! Edit me in src/index.js");

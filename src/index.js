import "./styles/styles.css";
import { createHomePage } from "./home.js";
import { createAboutPage } from "./about.js";
import { createMenuPage } from "./menu.js";

// Load the homepage content when the entire page has fully loaded.
window.addEventListener("load", () => createHomePage());

// Call the relevant page loading function based on the navbar button clicked.
const navbar = document.querySelector(".navbar");

navbar.addEventListener("click", (event) => {
  // Selecting the element with data-nav, including if child elements are clicked.
  const navButton = event.target.closest("[data-nav]");
  
  // Prevent invalid clicks from triggering page load.
  if (!navButton) return;

  const navButtonName = navButton.dataset.nav;

  // Load page content based on selected clicked tab.
  switch (navButtonName) {
    case "home":
      createHomePage();
      break;
    case "about":
      createAboutPage();
      break;
    case "menu":
      createMenuPage();
      break;
    default:
      createHomePage();
      break;
  }
});

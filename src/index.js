import "./styles/styles.css";
import { createHomePage } from "./modules/home.js";
import { createAboutPage } from "./modules/about.js";
import { createMenuPage } from "./modules/menu.js";

// Load the homepage content when the entire page has fully loaded.
window.addEventListener("load", () => {
  createHomePage();

  // Mark the Home nav button as active on initial load.
  updateActiveTab("home");
});

// Call the relevant page loading function based on the navbar button clicked.
document.body.addEventListener("click", (event) => {
  // Selects the closest button to handle possible child elements or wrappers being clicked.
  const navButton = event.target.closest("[data-nav]");
  
  if (!navButton) return;
  
  // Prevents the page from reloading by default.
  event.preventDefault();

  const navButtonName = navButton.dataset.nav;
  
  updateActiveTab(navButtonName);
  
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

// Sets aria-current="page" on the active nav button for styling + accessibility
const updateActiveTab = (navName) => {
  const navButtons = document.querySelectorAll(".navbar button");
  
  navButtons.forEach((button) => button.removeAttribute("aria-current"));
  
  const matchingButton = document.querySelector(`.navbar button[data-nav="${navName}"]`
  );
  
  // Sets the current page for active tab styling
  if (matchingButton) {
    matchingButton.setAttribute("aria-current", "page");
  }
};

// Update the copyright year based on the current year
const initialiseFooterYear = () => {
    const footerYearSpan = document.querySelector(".footer-year");
    const currentYear = new Date().getFullYear();
    footerYearSpan.textContent = currentYear;
};

initialiseFooterYear();

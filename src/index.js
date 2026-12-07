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
  // Selecting the element with data-nav, including if child elements are clicked.
  const navButton = event.target.closest("[data-nav]");
  
  // Prevent invalid clicks from triggering page load.
  if (!navButton) return;
  
  // Prevent default link behavior (e.g. logo <a href="#">)
  event.preventDefault();

  const navButtonName = navButton.dataset.nav;
  
  // Set the selected button as the active button.
  updateActiveTab(navButtonName);
  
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

// Set the active tab on the navbar for custom styling
const updateActiveTab = (navName) => {
  // Select all navbar buttons
  const navButtons = document.querySelectorAll(".navbar button");
  
  // Remove aria-current from every button
  navButtons.forEach((button) => button.removeAttribute("aria-current"));
  
  // Find the matching nav button by data-nav
  const matchingButton = document.querySelector(`.navbar button[data-nav="${navName}"]`
  );
  
  // 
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

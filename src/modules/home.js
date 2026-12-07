import createVisitUsSection from "./visitUs.js";

import featuredDishImage from "../assets/images/featured_pasta_dish.png";

/**
 * Clears `#content` and populates it with the homepage sections.
 */
const createHomePage = () => {
  // Acts as the main mount point within index.html for page content
  const contentContainer = document.querySelector("#content");

  // Reset #content so previous page sections don't accumulate on navigation
  contentContainer.replaceChildren();

  const heroSection = createHeroSection();
  const featuredSection = createFeaturedSection();
  const visitUsSection = createVisitUsSection();

  // Append in design order: hero → featured → visit-us (per the home page layout)
  contentContainer.append(heroSection, featuredSection, visitUsSection);
};

/**
 * Creates the hero section element with its child elements appended.
 * @returns {HTMLElement} The created hero section element.
 */
const createHeroSection = () => {
  const heroSection = document.createElement("section");
  heroSection.id = "hero-section";
  heroSection.classList.add("hero-section");

  const heroContentContainer = document.createElement("div");
  heroContentContainer.classList.add("hero-container");

  const heroHeader = document.createElement("h2");
  heroHeader.id = "hero-header";
  heroHeader.textContent = "From Single-Origin Wheat to Hand-Rolled Ribbon.";
  heroHeader.classList.add("hero-header");

  const heroMessage = document.createElement("p");
  heroMessage.textContent =
    "Stone-milled flours, naturally fermented loaves, and daily crafted pasta shaped with reverence for tradition in every delicate fold.";

  const heroButton = document.createElement("button");
  heroButton.id = "hero-button";
  heroButton.textContent = "Discover Our Menu";
  heroButton.classList.add("btn-primary");
  
  // data-nav="menu" tells the delegated click handler in index.js to load the menu page
  heroButton.dataset.nav = "menu";

  heroContentContainer.append(heroHeader, heroMessage, heroButton);
  heroSection.append(heroContentContainer);

  return heroSection;
};

/**
 * Creates the featured section element with its child elements appended.
 * @returns {HTMLElement} The created featured section element.
 */
const createFeaturedSection = () => {
  const featuredSection = document.createElement("figure");
  featuredSection.id = "featured-section";
  featuredSection.classList.add("featured-container");

  const featuredImage = document.createElement("img");
  featuredImage.id = "featured-section-image";
  featuredImage.src = featuredDishImage;
  featuredImage.alt =
    "Hand-shaped tagliatelle pasta with roasted squash, crispy sage leaves, pine nuts, and shaved parmesan in a ceramic bowl";
  featuredImage.classList.add("featured-image");

  const featuredHeader = document.createElement("h3");
  featuredHeader.id = "featured-header";
  featuredHeader.textContent = "Heirloom Squash & Crisp Sage Tagliatelle";
  featuredHeader.classList.add("featured-header");

  const featuredCaption = document.createElement("figcaption");
  featuredCaption.id = "featured-caption";
  featuredCaption.textContent =
    "Silken, hand-cut ribbons of 100% stone-milled semolina paired with slow-roasted honeynut squash puree, nutty browned sage butter, toasted wild pine nuts, and coarse ribbons of 24-month aged pecorino fiore sardo.";
  featuredCaption.classList.add("featured-caption");

  featuredSection.append(featuredImage, featuredHeader, featuredCaption);

  return featuredSection;
};

export { createHomePage };

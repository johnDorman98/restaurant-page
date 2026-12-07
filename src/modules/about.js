import createVisitUsSection from "./visitUs.js";

import aboutPageMill from "../assets/images/about_page_mill.png";
import ourCraft from "../assets/images/our_craft.png";

/**
 * Clears `#content` and populates it with the about page sections.
 */
const createAboutPage = () => {
  // Acts as the main mount point within index.html for page content
  const contentContainer = document.querySelector("#content");
  // Reset #content so previous page sections don't accumulate on navigation
  contentContainer.replaceChildren();

  const aboutPageContainer = document.createElement("div");
  aboutPageContainer.classList.add("about-container");

  const aboutPageHeader = document.createElement("h2");
  aboutPageHeader.id = "about-page-header";
  aboutPageHeader.textContent = "OUR STORY & APPROACH";
  aboutPageHeader.classList.add("about-page-header");

  const aboutSection = createAboutSection();
  const visualBreakSection = createVisualBreakSection();
  const visitUsSection = createVisitUsSection();
  aboutPageContainer.append(aboutPageHeader, aboutSection, visualBreakSection);

  // Append in design order: about container → visit-us (per the about page layout)
  contentContainer.append(aboutPageContainer, visitUsSection);
};

/**
 * Creates the about section with heritage text and millstone image.
 * @returns {HTMLElement} The created about section element.
 */
const createAboutSection = () => {
  const aboutSection = document.createElement("section");
  aboutSection.id = "about-section";
  aboutSection.classList.add("about-section");

  const aboutSectionHeader = document.createElement("h3");
  aboutSectionHeader.id = "about-section-header";
  aboutSectionHeader.textContent = "OUR HERITAGE & PHILOSOPHY";
  aboutSectionHeader.classList.add("about-section-header");

  const aboutSectionImage = document.createElement("img");
  aboutSectionImage.id = "about-section-image";
  aboutSectionImage.src = aboutPageMill;
  aboutSectionImage.alt =
    "Vertical editorial photograph of a historic rustic stone flour mill nestled beside a sunlit golden spelt wheat field at golden hour, warm natural light, tactile film grain, warm flour-cream, toasted wheat gold, and deep espresso earth tones, artisanal heritage aesthetic.";
  aboutSectionImage.classList.add("about-image");

  const aboutSectionDetails = document.createElement("div");
  aboutSectionDetails.classList.add("about-section-details");

  const aboutIntroDetails = document.createElement("p");
  aboutIntroDetails.textContent =
    "At The Millstone, every loaf and every strand of pasta begins with whole, living grain. We partner directly with regenerative family farms across the Hudson Valley and Finger Lakes to source single-origin heritage varieties—ancient Emmer, golden Einkorn, Khorasan, and Red Fife—harvested at peak maturity.";
  const aboutProcessDetails = document.createElement("p");
  aboutProcessDetails.textContent =
    "Unlike industrial roller mills that strip away the nutrient-dense germ and bran, our French burr granite millstones turn slowly at cool temperatures. This preserves the volatile natural oils, sweet nutty aromatics, and wild enzymes that give freshly stone-milled flour its unmistakable warmth and character.";
  const aboutDoughDetails = document.createElement("p");
  aboutDoughDetails.textContent =
    "Our doughs are never rushed. Breads undergo a 48-hour cold fermentation with wild levain, while our pasta doughs rest wrapped in linen before being rolled by hand on seasoned maple boards—honoring a lineage of craft that values patience above all else.";

  aboutSectionDetails.append(
    aboutIntroDetails,
    aboutProcessDetails,
    aboutDoughDetails,
  );

  const aboutText = document.createElement("div");
  aboutText.classList.add("about-text");
  aboutText.append(aboutSectionHeader, aboutSectionDetails);

  aboutSection.append(aboutText, aboutSectionImage);

  return aboutSection;
};

/**
 * Creates the visual break section with craft image.
 * @returns {HTMLElement} The created visual break section element.
 */
const createVisualBreakSection = () => {
  const visualBreak = document.createElement("section");
  visualBreak.id = "visual-break";
  visualBreak.classList.add("visual-break");

  const visualBreakHeader = document.createElement("h3");
  visualBreakHeader.id = "visual-break-header";
  visualBreakHeader.textContent = "OUR CRAFT & KITCHEN";
  visualBreakHeader.classList.add("visual-break-header");

  const visualBreakImage = document.createElement("img");
  visualBreakImage.id = "visual-break-image";
  visualBreakImage.src = ourCraft;
  visualBreakImage.alt =
    "Wide panoramic editorial photograph of artisan hands gently shaping fresh golden pasta dough on a flour-dusted dark rustic wooden bench, warm natural morning window light, shallow depth of field, warm flour-cream and espresso tones, culinary craft aesthetic.";
  visualBreakImage.classList.add("visual-break-image");

  visualBreak.append(visualBreakHeader, visualBreakImage);

  return visualBreak;
};

export { createAboutPage };

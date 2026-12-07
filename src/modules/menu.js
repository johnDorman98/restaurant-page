import pastaDish1 from "../assets/images/pasta_dish_1.png";
import pastaDish2 from "../assets/images/pasta_dish_2.png";
import featuredPastaDish from "../assets/images/featured_pasta_dish.png";

/**
 * Creates the menu page with categorized menu items displayed in a responsive grid.
 * The page includes a banner image, category headers, and menu item cards.
 */
const createMenuPage = () => {
  // #content is the mount point in index.html where each page module renders its sections
  const contentContainer = document.querySelector("#content");
  contentContainer.replaceChildren();

  // Page banner — hero visual that introduces the menu page
  const menuBanner = document.createElement("div");
  menuBanner.classList.add("menu-banner");

  const pastaItems = [
    {
      img: {
        src: featuredPastaDish,
        alt: "Hand-rolled tagliatelle with roasted squash cubes, sage leaves, pine nuts, and parmesan shavings in a rustic ceramic bowl",
      },
      name: "Heirloom Squash Tagliatelle",
      details:
        "Stone-milled tagliatelle tossed with roasted heirloom squash, crisp sage, toasted pine nuts, and aged parmesan.",
    },
    {
      img: {
        src: pastaDish1,
        alt: "Wide pappardelle pasta with slow-braised wild boar ragu, cherry tomatoes, fresh herbs, and parmesan in a rustic bowl",
      },
      name: "Wild Boar Pappardelle",
      details:
        "Wide hand-rolled pappardelle with a slow-braised wild boar ragu, finished with cherry tomatoes and parmesan.",
    },
    {
      img: {
        src: pastaDish2,
        alt: "Pasta with roasted cherry tomatoes, creamy burrata, fresh basil leaves, and a drizzle of olive oil in a rustic bowl",
      },
      name: "Summer Cavatelli & Stracciatella",
      details:
        "Hand-rolled cavatelli with roasted cherry tomatoes, creamy stracciatella, fresh basil, and extra-virgin olive oil.",
    },
  ];

  const categories = [{ name: "PASTA", items: pastaItems }];

  const menuContainer = document.createElement("div");
  menuContainer.classList.add("menu-container");

  const menuHeader = document.createElement("h2");
  menuHeader.textContent = "OUR MENU";
  menuHeader.classList.add("menu-header");

  menuContainer.append(menuHeader);

  // Render each category as its own header + grid, so new categories can be added to the data without touching this loop
  categories.forEach((category) => {
    const categoryContainer = document.createElement("div");
    categoryContainer.classList.add("category-container");

    const categoryHeader = document.createElement("h3");
    categoryHeader.textContent = category.name;
    categoryHeader.classList.add("category-header");

    const categoryGrid = document.createElement("div");
    categoryGrid.classList.add("category-grid");

    const categoryItems = category.items.map((item) =>
      createMenuItemCard(item),
    );
    categoryGrid.append(...categoryItems);
    categoryContainer.append(categoryHeader, categoryGrid);
    menuContainer.append(categoryContainer);
  });
  // Add banner and container to the page in a single append so the menu renders as one complete DOM operation
  contentContainer.append(menuBanner, menuContainer);
};

/**
 * Creates a single menu item card with an image and a text container.
 * @param {Object} item - The menu item data: { img: { src, alt }, name, details }.
 * @returns {HTMLElement} The created menu item card element.
 */
const createMenuItemCard = (item) => {
  const itemCard = document.createElement("div");
  itemCard.classList.add("item-card");

  // Image sits above text so each card has a consistent visual hierarchy
  const itemImage = document.createElement("img");
  itemImage.src = item.img.src;
  itemImage.alt = item.img.alt;
  itemImage.classList.add("item-image");

  // Name and details are grouped so they flex together as a single text block
  const itemText = document.createElement("div");
  itemText.classList.add("item-text");

  const itemName = document.createElement("h4");
  itemName.textContent = item.name;

  const itemDetails = document.createElement("p");
  itemDetails.textContent = item.details;

  itemText.append(itemName, itemDetails);

  // Image and text are appended together so the card renders as one unit
  itemCard.append(itemImage, itemText);

  return itemCard;
};

export { createMenuPage };

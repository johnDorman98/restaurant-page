// Menu planning
// Define createMenuPage
const createMenuPage = () => {
  // Select and clear div#content of its children elements
  const contentContainer = document.querySelector("#content");
  contentContainer.replaceChildren();

  const pastaItems = [
    {
      img: {
        src: "",
        alt: "Item 1 image",
      },
      name: "Item 1",
      details: "Item details to be added",
    },
    {
      img: {
        src: "",
        alt: "Item 2 image",
      },
      name: "Item 2",
      details: "Item details to be added",
    },
    {
      img: {
        src: "",
        alt: "Item 3 image",
      },
      name: "Item 3",
      details: "Item details to be added",
    },
  ];

  const categories = [{ name: "pasta", items: pastaItems }];

  const menuBanner = document.createElement("img");
  menuBanner.src = "";
  menuBanner.alt = "Menu banner image";

  const menuHeader = document.createElement("h2");
  menuHeader.textContent = "OUR MENU";

  contentContainer.append(menuBanner, menuHeader);

  categories.forEach((category) => {
    const categoryContainer = document.createElement("div");

    const categoryHeader = document.createElement("h3");
    categoryHeader.textContent = category.name;

    const categoryItems = category.items.map((item) => createMenuItemCard(item));
    categoryContainer.append(categoryHeader, ...categoryItems);
    contentContainer.append(categoryContainer);
  });
};

const createMenuItemCard = (item) => {
  const itemCard = document.createElement("div");

  const itemImage = document.createElement("img");
  itemImage.src = item.img.src;
  itemImage.alt = item.img.alt;

  const itemName = document.createElement("h4");
  itemName.textContent = item.name;

  const itemDetails = document.createElement("p");
  itemDetails.textContent = item.details;

  itemCard.append(itemImage, itemName, itemDetails);

  return itemCard;
};

export { createMenuPage };

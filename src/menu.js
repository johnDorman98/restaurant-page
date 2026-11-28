// Menu planning
// Define createMenuPage
  // Select and clear div#content of its children elements
  // Define array to hold item objects for a specific category
    // An item object consists of {img: {src, alt}, name, details}
    // Add at least three placeholder images for a category array such as pastaItems = [{...},...]
  // Define category object for specific category {name: "name", items: itemsArray} (itemsArray could be pastaItems for a pasta category.)

  // Create menu banner image with placeholder src and alt for now

  // Create h2 header element with textContent of "OUR MENU" or something
  
  // Create a category section 
  // Add category header h3 based on the category object.name
  // Use helper function such as createMenuItemCard on each of the category object.items
    // Map can be used here to convert each of the object.items into a DOM element using the createMenuItemCard
    // The helper function will be responsible for creating the card for the item extracting the item values from each item passed through the map
  // Using a spread operator or unpacking with a loop or something, the category object.items can be appended to the category section

  // Append each of the sections and elements to the div#content
    

// Define createMenuItemCard(item)
  // Create card element
  // Create image element based on the item.img.src and item.img.alt
  // Create h4 using item.name
  // Create p using item.details

  // Append elements to the card element
  // Return the card element
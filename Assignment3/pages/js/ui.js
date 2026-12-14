/*
  ui.js - small helper functions used by several pages

  These are plain functions (no classes). Pages that need them load this
  file before their own script.

    pantryNode()            creates an element with a class and text
    pantryFavorites()       reads the saved recipe ids from localStorage
    pantrySaveFavorites()   writes the saved recipe ids to localStorage
    pantryRecipeCard()      builds one recipe card
    pantryEmpty()           builds the "nothing found" message

  Text is always added with textContent, never innerHTML, so nothing
  typed by a visitor can be run as HTML.
*/

// Create an element, optionally with a class name and some text.
function pantryNode(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

// Get the array of saved recipe ids. localStorage only stores strings,
// so the array was saved as JSON text and has to be parsed back.
function pantryFavorites() {
  try {
    return JSON.parse(localStorage.getItem("pantrypal-favorites") || "[]");
  } catch (error) {
    return [];
  }
}

// Save the array of recipe ids as JSON text.
function pantrySaveFavorites(ids) {
  try {
    localStorage.setItem("pantrypal-favorites", JSON.stringify(ids));
  } catch (error) {
    // Storage may be blocked. The buttons still work until the page reloads.
  }
}

// Build one recipe card from a recipe object.
// root is the path back to the top folder, favorites is the array of saved ids.
function pantryRecipeCard(recipe, root, favorites) {
  const isSaved = favorites.includes(recipe.id);
  const detailsUrl = root + "pages/html/recipe.html?id=" + recipe.id;

  const card = pantryNode("article", "card recipe-card");
  card.dataset.id = recipe.id;

  // Image (a link to the recipe). It uses data-src so it is lazy loaded.
  const imageWrap = pantryNode("div", "recipe-image");
  const imageLink = pantryNode("a");
  imageLink.href = detailsUrl;
  imageLink.setAttribute("aria-label", "Read recipe: " + recipe.name);

  const image = pantryNode("img", "lazy-image");
  image.dataset.src = root + "assets/images/" + recipe.image;
  image.alt = recipe.alt;
  image.width = 452;
  image.height = 330;

  imageLink.appendChild(image);
  imageWrap.appendChild(imageLink);

  // Text part of the card
  const content = pantryNode("div", "recipe-content");

  const title = pantryNode("h3");
  const titleLink = pantryNode("a", "", recipe.name);
  titleLink.href = detailsUrl;
  title.appendChild(titleLink);

  const meta = pantryNode("div", "recipe-meta");
  meta.appendChild(pantryNode("span", "", recipe.minutes + " min"));
  meta.appendChild(
    pantryNode("span", "", recipe.difficulty + " · serves " + recipe.servings),
  );

  // Buttons at the bottom: "View recipe" and the heart.
  // The heart has data-id so one listener on the parent grid can tell
  // which recipe was clicked (event delegation).
  const actions = pantryNode("div", "recipe-actions");
  const viewLink = pantryNode("a", "btn btn-small", "View recipe");
  viewLink.href = detailsUrl;

  const heart = pantryNode("button", "favorite-btn", isSaved ? "♥" : "♡");
  heart.type = "button";
  heart.dataset.id = recipe.id;
  heart.setAttribute("aria-label", "Save " + recipe.name);
  heart.setAttribute("aria-pressed", String(isSaved));
  if (isSaved) heart.classList.add("is-saved");

  actions.appendChild(viewLink);
  actions.appendChild(heart);

  content.appendChild(pantryNode("span", "pill", recipe.tag));
  content.appendChild(title);
  content.appendChild(pantryNode("p", "recipe-desc", recipe.description));
  content.appendChild(meta);
  content.appendChild(actions);

  card.appendChild(imageWrap);
  card.appendChild(content);
  return card;
}

// Show a message inside parent when there is nothing to display.
function pantryEmpty(parent, heading, detail) {
  const box = pantryNode("div", "empty-state");
  box.appendChild(pantryNode("h3", "", heading));
  box.appendChild(pantryNode("p", "muted", detail));
  parent.appendChild(box);
}

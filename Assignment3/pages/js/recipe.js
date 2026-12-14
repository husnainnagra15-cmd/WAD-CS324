/*
  recipe.js - the single recipe page

  One HTML file shows every recipe. The address ends with ?id=egg-fried-rice
  (for example), we find that recipe in the RECIPES array with find(),
  and build the page from its data.
*/
document.addEventListener("DOMContentLoaded", function () {
  const mount = document.querySelector("#recipe-detail");

  // "?id=tomato-pasta" -> "tomato-pasta"
  const id = window.location.search.replace("?id=", "").split("&")[0];

  const recipe = RECIPES.find(function (item) {
    return item.id === id;
  });

  // Unknown or missing id
  if (!recipe) {
    pantryEmpty(
      mount,
      "Recipe not found",
      "Go back to the recipe list and pick one from there.",
    );
    return;
  }

  // Use the recipe name in the tab title and the breadcrumb
  document.title = recipe.name + " | PantryPal";
  document.querySelector("#crumb-title").textContent = recipe.name;

  /* ---------- Top part: photo, title, facts and buttons ---------- */

  const top = pantryNode("article", "recipe-top");

  const cover = pantryNode("div", "recipe-cover");
  const image = pantryNode("img", "lazy-image");
  image.dataset.src = "../../assets/images/" + recipe.image;
  image.alt = recipe.alt;
  image.width = 452;
  image.height = 678;
  cover.appendChild(image);

  const intro = pantryNode("div");
  intro.appendChild(pantryNode("h1", "", recipe.name));
  intro.appendChild(pantryNode("p", "lead", recipe.description));

  const facts = pantryNode("div", "recipe-facts");
  facts.appendChild(pantryNode("span", "pill", recipe.minutes + " minutes"));
  facts.appendChild(pantryNode("span", "pill", recipe.difficulty));
  facts.appendChild(pantryNode("span", "pill", "Serves " + recipe.servings));
  intro.appendChild(facts);

  // Save button and a link back to the list
  const buttons = pantryNode("div", "action-row");
  const saveButton = pantryNode("button", "btn");
  saveButton.type = "button";
  saveButton.id = "save-recipe";

  const backLink = pantryNode("a", "btn btn-soft", "Back to recipes");
  backLink.href = "recipes.html";

  buttons.appendChild(saveButton);
  buttons.appendChild(backLink);
  intro.appendChild(buttons);

  top.appendChild(cover);
  top.appendChild(intro);
  mount.appendChild(top);

  // Set the text of the save button from the saved list
  function updateSaveButton() {
    if (pantryFavorites().includes(id)) {
      saveButton.textContent = "Saved to shortlist";
    } else {
      saveButton.textContent = "Save recipe";
    }
  }
  updateSaveButton();

  /* ---------- Bottom part: ingredients and steps ---------- */

  const body = pantryNode("div", "recipe-body");

  // Ingredients with a checkbox each
  const ingredientsPanel = pantryNode("section", "panel");
  ingredientsPanel.appendChild(pantryNode("h2", "", "Ingredients"));
  ingredientsPanel.appendChild(
    pantryNode("p", "muted", "Tick the ones you already have."),
  );

  const list = pantryNode("ul", "recipe-checklist");
  recipe.ingredients.forEach(function (text) {
    const item = pantryNode("li");
    const label = pantryNode("label");
    const checkbox = pantryNode("input");
    checkbox.type = "checkbox";
    label.appendChild(checkbox);
    label.appendChild(pantryNode("span", "", text));
    item.appendChild(label);
    list.appendChild(item);
  });
  ingredientsPanel.appendChild(list);

  const progress = pantryNode(
    "p",
    "ingredient-progress",
    "0 of " + recipe.ingredients.length + " ingredients ticked",
  );
  ingredientsPanel.appendChild(progress);

  // Numbered steps
  const stepsPanel = pantryNode("section", "panel");
  stepsPanel.appendChild(pantryNode("h2", "", "Method"));
  const steps = pantryNode("ol", "recipe-steps");
  recipe.steps.forEach(function (step) {
    steps.appendChild(pantryNode("li", "", step));
  });
  stepsPanel.appendChild(steps);

  body.appendChild(ingredientsPanel);
  body.appendChild(stepsPanel);
  mount.appendChild(body);

  /* ---------- Events ---------- */

  // A change on any checkbox updates the counter (one listener on the list)
  list.addEventListener("change", function () {
    const ticked = list.querySelectorAll("input:checked").length;
    progress.textContent =
      ticked + " of " + recipe.ingredients.length + " ingredients ticked";
  });

  // Save or unsave the recipe
  saveButton.addEventListener("click", function () {
    const saved = pantryFavorites();
    let updated;
    if (saved.includes(id)) {
      updated = saved.filter(function (value) {
        return value !== id;
      });
    } else {
      updated = saved.concat(id);
    }
    pantrySaveFavorites(updated);
    updateSaveButton();
  });

  window.loadPantryImages(); // the image was added after load, so check it
});

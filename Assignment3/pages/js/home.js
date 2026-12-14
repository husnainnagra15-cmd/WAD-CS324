/*
  home.js - the home page

  Shows the quick recipes (20 minutes or less) as cards. The heart button
  on each card is handled with event delegation: one listener on the grid
  instead of one per button.
*/
document.addEventListener("DOMContentLoaded", function () {
  const grid = document.getElementById("featured-grid");
  const favorites = pantryFavorites();

  // filter() keeps the quick recipes, slice() takes the first three
  const quickRecipes = RECIPES.filter(function (recipe) {
    return recipe.minutes <= 20;
  }).slice(0, 3);

  quickRecipes.forEach(function (recipe) {
    grid.appendChild(pantryRecipeCard(recipe, "./", favorites));
  });

  // Event delegation: e.target is the exact element that was clicked.
  grid.addEventListener("click", function (e) {
    const button = e.target;

    // Ignore clicks that are not on a heart button
    if (button.tagName !== "BUTTON" || !button.dataset.id) return;

    // find() gets the recipe object that belongs to this button
    const recipe = RECIPES.find(function (item) {
      return item.id === button.dataset.id;
    });
    if (!recipe) return;

    // Add the id if it is not saved yet, otherwise remove it
    const saved = pantryFavorites();
    let updated;
    if (saved.includes(recipe.id)) {
      updated = saved.filter(function (id) {
        return id !== recipe.id;
      });
    } else {
      updated = saved.concat(recipe.id);
    }
    pantrySaveFavorites(updated);

    // Update the heart to match
    const isSaved = updated.includes(recipe.id);
    button.classList.toggle("is-saved", isSaved);
    button.textContent = isSaved ? "♥" : "♡";
    button.setAttribute("aria-pressed", String(isSaved));
  });

  // The cards were added after the page loaded, so check their images now
  window.loadPantryImages();
});

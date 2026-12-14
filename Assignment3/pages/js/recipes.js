/*
  recipes.js - the recipes page

  Features on this page (Part 2 of the assignment):
    - filter()   search box, meal category and time limit
    - sort()     four sort options with a comparator function
    - delegation one click listener on the grid for every heart button,
                 with find() to get the clicked recipe
    - reduce()   live summary of the saved recipes
*/
document.addEventListener("DOMContentLoaded", function () {
  const grid = document.querySelector("#recipe-grid");
  const search = document.querySelector("#search");
  const categoryControls = document.querySelector("#category-controls");
  const timeFilter = document.querySelector("#time-filter");
  const sortSelect = document.querySelector("#sort-by");

  // The current state of the page
  let category = "all";
  let favorites = pantryFavorites();

  /* ---------- Starting values from the address bar ---------- */

  // Reads one value from the address, for example from
  // recipes.html?category=lunch it returns "lunch" for the key "category".
  function readQuery(key) {
    const pairs = window.location.search.slice(1).split("&");
    const match = pairs.find(function (pair) {
      return pair.split("=")[0] === key;
    });
    if (!match) return "";
    return decodeURIComponent((match.split("=")[1] || "").replace(/\+/g, " "));
  }

  search.value = readQuery("q");

  const startCategory = readQuery("category");
  if (["breakfast", "lunch", "dinner", "dessert"].includes(startCategory)) {
    category = startCategory;
  }

  const startTime = readQuery("time");
  if (["10", "15", "20", "40"].includes(startTime)) {
    timeFilter.value = startTime;
  }

  /* ---------- Saved recipes summary (reduce) ---------- */

  function drawSummary() {
    // Turn the saved ids into recipe objects. find() returns undefined
    // for an id that no longer exists, so those are filtered out.
    const saved = favorites
      .map(function (id) {
        return RECIPES.find(function (recipe) {
          return recipe.id === id;
        });
      })
      .filter(function (recipe) {
        return recipe !== undefined;
      });

    // reduce() adds up the minutes of all saved recipes
    const totalMinutes = saved.reduce(function (total, recipe) {
      return total + recipe.minutes;
    }, 0);

    document.querySelector("#saved-count").textContent = String(saved.length);
    document.querySelector("#saved-minutes").textContent = String(totalMinutes);

    if (saved.length > 0) {
      document.querySelector("#saved-average").textContent = String(
        Math.round(totalMinutes / saved.length),
      );
      document.querySelector("#saved-names").textContent = saved
        .map(function (recipe) {
          return recipe.name;
        })
        .join(", ");
    } else {
      document.querySelector("#saved-average").textContent = "0";
      document.querySelector("#saved-names").textContent =
        "Nothing saved yet. Press the heart on a recipe card.";
    }
  }

  /* ---------- Filter and sort ---------- */

  // Compare two recipe names for sorting. It returns a negative number if
  // a comes first, a positive number if b comes first, and 0 if equal.
  function compareNames(a, b) {
    const first = a.name.toLowerCase();
    const second = b.name.toLowerCase();
    if (first < second) return -1;
    if (first > second) return 1;
    return 0;
  }

  // Works out which recipes to show and draws them
  function render() {
    const keyword = search.value.trim().toLowerCase();
    const maxMinutes = timeFilter.value;

    // 1. filter(): keep a recipe only if it passes all three checks
    let visible = RECIPES.filter(function (recipe) {
      // Words that the search box is allowed to match
      const searchable = [recipe.name, recipe.category, recipe.description]
        .concat(recipe.core)
        .join(" ")
        .toLowerCase();

      const matchesCategory =
        category === "all" || recipe.category === category;
      const matchesTime =
        maxMinutes === "all" || recipe.minutes <= Number(maxMinutes);
      const matchesSearch = searchable.includes(keyword);

      return matchesCategory && matchesTime && matchesSearch;
    });

    // 2. sort(): the comparator depends on the selected option.
    // If two recipes tie on time, they are ordered by name.
    visible.sort(function (a, b) {
      const choice = sortSelect.value;
      if (choice === "name-desc") return compareNames(b, a);
      if (choice === "time-asc")
        return a.minutes - b.minutes || compareNames(a, b);
      if (choice === "time-desc")
        return b.minutes - a.minutes || compareNames(a, b);
      return compareNames(a, b); // "name-asc"
    });

    // 3. Draw the cards
    grid.textContent = "";
    visible.forEach(function (recipe) {
      grid.appendChild(pantryRecipeCard(recipe, "../../", favorites));
    });

    // Fallback message when nothing matches
    if (visible.length === 0) {
      pantryEmpty(
        grid,
        "No recipes found",
        "Try a different ingredient, meal or cooking time.",
      );
    }

    document.querySelector("#result-count").textContent =
      visible.length + " of " + RECIPES.length + " recipes shown";

    // Mark the selected category button as active
    categoryControls
      .querySelectorAll("button[data-category]")
      .forEach(function (button) {
        const isSelected = button.dataset.category === category;
        button.classList.toggle("active", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
      });

    drawSummary();
    window.loadPantryImages(); // new cards, so check their images
  }

  /* ---------- Events ---------- */

  search.addEventListener("input", render);
  timeFilter.addEventListener("change", render);
  sortSelect.addEventListener("change", render);

  // One listener on the group of category buttons (event delegation)
  categoryControls.addEventListener("click", function (e) {
    const button = e.target;
    if (button.tagName !== "BUTTON" || !button.dataset.category) return;
    category = button.dataset.category;
    render();
  });

  document
    .querySelector("#clear-filters")
    .addEventListener("click", function () {
      search.value = "";
      category = "all";
      timeFilter.value = "all";
      sortSelect.value = "name-asc";
      render();
    });

  // Event delegation for the hearts. The listener is on the grid, and
  // dataset.id tells us which recipe's button was clicked.
  grid.addEventListener("click", function (e) {
    const button = e.target;
    if (button.tagName !== "BUTTON" || !button.dataset.id) return;

    // find() gets the clicked recipe's object from the array
    const clicked = RECIPES.find(function (recipe) {
      return recipe.id === button.dataset.id;
    });
    if (!clicked) return;

    // Remove the recipe if it is saved, otherwise add it
    if (favorites.includes(clicked.id)) {
      favorites = favorites.filter(function (id) {
        return id !== clicked.id;
      });
    } else {
      favorites = favorites.concat(clicked.id);
    }
    pantrySaveFavorites(favorites);
    render();
  });

  render();
});

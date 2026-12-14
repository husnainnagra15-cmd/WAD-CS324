/*
  026_Muhammad_Anas_bonus.js - weekly meal planner (Bonus 3)

  The visitor picks a day and a recipe. The plan is an array of objects like
  { day: "Monday", recipeId: "tomato-pasta" }. It is saved in localStorage so
  it is still there after a reload. reduce() adds up the minutes and servings
  of the planned recipes.
*/
document.addEventListener("DOMContentLoaded", function () {
  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const list = document.querySelector("#weekly-plan");
  const recipeSelect = document.querySelector("#plan-recipe");
  const daySelect = document.querySelector("#plan-day");
  const notice = document.querySelector("#plan-status");

  // Fill the recipe dropdown from the RECIPES array
  RECIPES.forEach(function (recipe) {
    const option = document.createElement("option");
    option.value = recipe.id;
    option.textContent = recipe.name + " (" + recipe.minutes + " min)";
    recipeSelect.appendChild(option);
  });

  // Small helper: find a recipe object by its id
  function getRecipe(id) {
    return RECIPES.find(function (recipe) {
      return recipe.id === id;
    });
  }

  /* ---------- Loading and saving ---------- */

  let plan = [];

  // Load the saved plan. If the saved text is damaged, JSON.parse or
  // filter throws an error, and we fall back to an empty plan.
  try {
    const saved = JSON.parse(
      localStorage.getItem("pantrypal-week-plan") || "[]",
    );
    plan = saved.filter(function (entry) {
      return (
        days.includes(entry.day) && getRecipe(entry.recipeId) !== undefined
      );
    });
  } catch (error) {
    plan = [];
  }

  function persist() {
    try {
      localStorage.setItem("pantrypal-week-plan", JSON.stringify(plan));
    } catch (error) {
      notice.textContent = "The plan works, but this browser will not save it.";
    }
  }

  /* ---------- Drawing the page ---------- */

  function render() {
    list.textContent = "";

    // One card for each day of the week
    days.forEach(function (dayName) {
      const entry = plan.find(function (item) {
        return item.day === dayName;
      });
      const recipe = entry ? getRecipe(entry.recipeId) : null;

      const card = document.createElement("div");
      card.className = "card day-card";

      const text = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = dayName;
      const details = document.createElement("p");
      details.className = "muted";
      if (recipe) {
        details.textContent =
          recipe.name +
          ", " +
          recipe.minutes +
          " min, serves " +
          recipe.servings;
      } else {
        details.textContent = "Nothing planned yet";
      }
      text.appendChild(title);
      text.appendChild(details);
      card.appendChild(text);

      // Only days with a recipe get the View and Remove buttons
      if (recipe) {
        const actions = document.createElement("div");
        actions.className = "action-row";

        const viewLink = document.createElement("a");
        viewLink.href = "../pages/html/recipe.html?id=" + recipe.id;
        viewLink.className = "btn btn-small btn-soft";
        viewLink.textContent = "View";

        // data-remove-day lets one listener on the list know which day to clear
        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "btn btn-small";
        removeButton.textContent = "Remove";
        removeButton.dataset.removeDay = dayName;

        actions.appendChild(viewLink);
        actions.appendChild(removeButton);
        card.appendChild(actions);
      }

      list.appendChild(card);
    });

    // Turn the plan entries into recipe objects
    const plannedRecipes = plan.map(function (entry) {
      return getRecipe(entry.recipeId);
    });

    // reduce() adds up the cooking minutes and the servings
    const totalMinutes = plannedRecipes.reduce(function (sum, recipe) {
      return sum + recipe.minutes;
    }, 0);
    const totalServings = plannedRecipes.reduce(function (sum, recipe) {
      return sum + recipe.servings;
    }, 0);

    document.querySelector("#planned-days").textContent = String(plan.length);
    document.querySelector("#planned-minutes").textContent =
      String(totalMinutes);
    document.querySelector("#planned-servings").textContent =
      String(totalServings);
  }

  /* ---------- Events ---------- */

  // Add (or replace) the recipe for the chosen day
  document.querySelector("#add-plan").addEventListener("click", function () {
    const recipe = getRecipe(recipeSelect.value);
    if (!recipe) return;

    const existing = plan.find(function (item) {
      return item.day === daySelect.value;
    });
    if (existing) {
      existing.recipeId = recipe.id; // the day already had a recipe
    } else {
      plan.push({ day: daySelect.value, recipeId: recipe.id });
    }

    notice.textContent = recipe.name + " added for " + daySelect.value + ".";
    persist();
    render();
  });

  // Event delegation: one listener on the list for every Remove button
  list.addEventListener("click", function (e) {
    const button = e.target;
    if (button.tagName !== "BUTTON" || !button.dataset.removeDay) return;

    plan = plan.filter(function (item) {
      return item.day !== button.dataset.removeDay;
    });
    notice.textContent = button.dataset.removeDay + " cleared.";
    persist();
    render();
  });

  document.querySelector("#clear-plan").addEventListener("click", function () {
    plan = [];
    notice.textContent = "The week is cleared.";
    persist();
    render();
  });

  render();
});

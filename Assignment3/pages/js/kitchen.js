/*
  kitchen.js - Pantry Match

  The visitor builds a list of ingredients. Each recipe is scored by how
  many of its core ingredients are in that list. This is plain filtering and
  sorting of the RECIPES array, not a real AI service.
*/
document.addEventListener("DOMContentLoaded", function () {
  // The ingredients the visitor has chosen so far
  const picked = [];

  const selectedBox = document.querySelector("#selected-ingredients");
  const resultBox = document.querySelector("#match-results");
  const input = document.querySelector("#ingredient-input");
  const errorText = document.querySelector("#ingredient-error");
  const maxTime = document.querySelector("#kitchen-time");

  /* ---------- Chosen ingredients ---------- */

  // Redraw the list of chosen ingredients, each with a remove button
  function showPicked() {
    selectedBox.textContent = "";

    picked.forEach(function (name) {
      const chip = pantryNode("span", "selected-chip");
      chip.appendChild(pantryNode("span", "", name));

      const removeButton = pantryNode("button", "", "×");
      removeButton.type = "button";
      removeButton.dataset.removeIngredient = name;
      removeButton.setAttribute("aria-label", "Remove " + name);

      chip.appendChild(removeButton);
      selectedBox.appendChild(chip);
    });

    if (picked.length === 0) {
      selectedBox.appendChild(
        pantryNode("span", "muted", "Nothing chosen yet."),
      );
    }
  }

  // Check a typed or clicked ingredient and add it to the list
  function addIngredient(value) {
    const ingredient = value.trim().toLowerCase();

    // Regular expression: starts with a letter, then letters, spaces or
    // hyphens, 31 characters at most.
    if (!/^[a-z][a-z -]{0,30}$/i.test(ingredient)) {
      errorText.textContent = "Please type an ingredient using letters only.";
      return;
    }
    if (picked.includes(ingredient)) {
      errorText.textContent = "That ingredient is already in your list.";
      return;
    }

    picked.push(ingredient);
    errorText.textContent = "";
    input.value = "";
    showPicked();
    showMatches();
  }

  /* ---------- Matching ---------- */

  function showMatches() {
    resultBox.textContent = "";
    const limit = maxTime.value;

    // 1. map(): turn each recipe into a small result object with its score
    const scored = RECIPES.map(function (recipe) {
      const available = recipe.core.filter(function (ingredient) {
        return picked.includes(ingredient);
      });
      return {
        recipe: recipe,
        available: available,
        percentage: Math.round((available.length / recipe.core.length) * 100),
      };
    });

    // 2. filter(): keep recipes that share an ingredient and fit the time
    const matches = scored.filter(function (item) {
      const fitsTime = limit === "all" || item.recipe.minutes <= Number(limit);
      return item.available.length > 0 && fitsTime;
    });

    // 3. sort(): best match first, and the quicker recipe first on a tie
    matches.sort(function (a, b) {
      return b.percentage - a.percentage || a.recipe.minutes - b.recipe.minutes;
    });

    // The three summary boxes
    document.querySelector("#match-total").textContent = String(matches.length);

    if (matches.length > 0) {
      // reduce() finds the smallest cooking time among the matches
      const fastest = matches.reduce(function (min, item) {
        return Math.min(min, item.recipe.minutes);
      }, Infinity);
      document.querySelector("#match-best").textContent =
        matches[0].percentage + "%";
      document.querySelector("#match-fastest").textContent = fastest + " min";
      document.querySelector("#match-count").textContent =
        matches.length + " recipes found, best match first.";
    } else {
      document.querySelector("#match-best").textContent = "0%";
      document.querySelector("#match-fastest").textContent = "-";
      document.querySelector("#match-count").textContent =
        "Add ingredients to see recipes.";
    }

    // Draw one card per match
    matches.forEach(function (item) {
      const card = pantryNode("article", "card match-result");

      const thumb = pantryNode("div", "match-thumb");
      const img = pantryNode("img", "lazy-image");
      img.dataset.src = "../../assets/images/" + item.recipe.image;
      img.alt = item.recipe.alt;
      img.width = 452;
      img.height = 330;
      thumb.appendChild(img);

      const text = pantryNode("div");
      text.appendChild(pantryNode("span", "pill", item.percentage + "% match"));
      text.appendChild(pantryNode("h3", "", item.recipe.name));
      text.appendChild(
        pantryNode(
          "p",
          "muted",
          item.recipe.minutes + " min. " + item.recipe.description,
        ),
      );
      text.appendChild(
        pantryNode(
          "p",
          "matched-items",
          "You have: " + item.available.join(", "),
        ),
      );

      const link = pantryNode("a", "btn btn-small", "View recipe");
      link.href = "recipe.html?id=" + item.recipe.id;
      text.appendChild(link);

      card.appendChild(thumb);
      card.appendChild(text);
      resultBox.appendChild(card);
    });

    // Fallback message when nothing matches
    if (matches.length === 0) {
      pantryEmpty(
        resultBox,
        "No matches yet",
        "Try adding egg, rice, onion or tomato, or allow more cooking time.",
      );
    }

    window.loadPantryImages(); // new images were added, so check them
  }

  /* ---------- Events ---------- */

  // Typing an ingredient and pressing Add (or Enter)
  document
    .querySelector("#ingredient-form")
    .addEventListener("submit", function (e) {
      e.preventDefault(); // stay on the page
      addIngredient(input.value);
    });

  // Quick-add buttons: one listener on the parent, dataset tells which one
  document.querySelector("#quick-add").addEventListener("click", function (e) {
    const button = e.target;
    if (button.tagName === "BUTTON" && button.dataset.ingredient) {
      addIngredient(button.dataset.ingredient);
    }
  });

  // Remove buttons inside the chosen list (also delegated)
  selectedBox.addEventListener("click", function (e) {
    const button = e.target;
    if (button.tagName !== "BUTTON" || !button.dataset.removeIngredient) return;

    const position = picked.indexOf(button.dataset.removeIngredient);
    if (position >= 0) picked.splice(position, 1);
    showPicked();
    showMatches();
  });

  document
    .querySelector("#clear-ingredients")
    .addEventListener("click", function () {
      picked.splice(0, picked.length); // empties the array
      errorText.textContent = "";
      showPicked();
      showMatches();
    });

  document
    .querySelector("#match-button")
    .addEventListener("click", showMatches);
  maxTime.addEventListener("change", showMatches);

  // First draw
  showPicked();
  showMatches();
});

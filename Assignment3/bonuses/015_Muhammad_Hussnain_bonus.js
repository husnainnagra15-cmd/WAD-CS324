/*
  015_Muhammad_Hussnain_bonus.js - grocery budget calculator (Bonus 3)

  The visitor adds items with a quantity and a unit price. The list is an
  array of objects like { id: 1, name: "Tomatoes", quantity: 2, price: 120 }.
  reduce() adds up the total, and the list and the budget are saved in
  localStorage.
*/
document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("#grocery-form");
  const list = document.querySelector("#grocery-items");
  const budget = document.querySelector("#budget");
  const status = document.querySelector("#budget-status");

  let groceries = [];
  let nextId = 1; // every item gets its own id so it can be removed later

  /* ---------- Loading and saving ---------- */

  // Load the saved list and budget. If the saved text is damaged, we start
  // with an empty list.
  try {
    const saved = JSON.parse(
      localStorage.getItem("pantrypal-groceries") || "[]",
    );
    groceries = saved.filter(function (item) {
      return (
        item &&
        typeof item.name === "string" &&
        !isNaN(item.quantity) &&
        !isNaN(item.price)
      );
    });

    // Next id = highest id in the list + 1
    nextId =
      groceries.reduce(function (max, item) {
        return Math.max(max, item.id);
      }, 0) + 1;

    const storedBudget = localStorage.getItem("pantrypal-budget");
    if (storedBudget !== null) budget.value = storedBudget;
  } catch (error) {
    groceries = [];
  }

  function save() {
    try {
      localStorage.setItem("pantrypal-groceries", JSON.stringify(groceries));
      localStorage.setItem("pantrypal-budget", budget.value);
    } catch (error) {
      status.textContent =
        "Browser storage is not available. The list still works on this page.";
    }
  }

  // Show a number with two decimals, for example 120 becomes "120.00"
  function money(amount) {
    return amount.toFixed(2);
  }

  /* ---------- Drawing the page ---------- */

  function render() {
    list.textContent = "";

    // One row for each item
    groceries.forEach(function (item) {
      const row = document.createElement("div");
      row.className = "basket-row";

      // Name and "2 x PKR 120.00"
      const title = document.createElement("div");
      const name = document.createElement("strong");
      name.textContent = item.name;
      const detail = document.createElement("small");
      detail.className = "muted";
      detail.textContent = item.quantity + " x PKR " + money(item.price);
      title.appendChild(name);
      title.appendChild(detail);

      // Subtotal for this item
      const subtotal = document.createElement("strong");
      subtotal.textContent = money(item.quantity * item.price);

      // data-remove-id lets one listener on the list know which item to remove
      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "btn btn-small btn-soft";
      removeButton.textContent = "Remove";
      removeButton.dataset.removeId = String(item.id);

      row.appendChild(title);
      row.appendChild(subtotal);
      row.appendChild(removeButton);
      list.appendChild(row);
    });

    // Message for an empty list
    if (groceries.length === 0) {
      const empty = document.createElement("p");
      empty.className = "muted empty-basket";
      empty.textContent = "Your list is empty. Add the first item.";
      list.appendChild(empty);
    }

    // reduce() adds up quantity x price for every item
    const total = groceries.reduce(function (sum, item) {
      return sum + item.quantity * item.price;
    }, 0);
    const limit = Number(budget.value) || 0;
    const difference = limit - total;

    document.querySelector("#item-count").textContent = String(
      groceries.length,
    );
    document.querySelector("#list-total").textContent = money(total);
    document.querySelector("#remaining").textContent = money(difference);

    if (difference >= 0) {
      status.textContent = "Within budget. PKR " + money(difference) + " left.";
    } else {
      status.textContent = "Over budget by PKR " + money(-difference) + ".";
    }
  }

  /* ---------- Events ---------- */

  // Add an item
  form.addEventListener("submit", function (e) {
    e.preventDefault(); // stay on the page

    const name = document.querySelector("#item-name").value.trim();
    const quantityText = document.querySelector("#item-quantity").value;
    const priceText = document.querySelector("#item-price").value;
    const quantity = Number(quantityText);
    const price = Number(priceText);

    // Check the values before adding anything
    const quantityOk =
      quantityText !== "" &&
      Math.floor(quantity) === quantity &&
      quantity >= 1 &&
      quantity <= 100;
    const priceOk = priceText !== "" && !isNaN(price) && price >= 0;

    if (name === "" || !quantityOk || !priceOk) {
      status.textContent =
        "Enter an item name, a whole quantity from 1 to 100 and a price.";
      return;
    }

    groceries.push({
      id: nextId,
      name: name,
      quantity: quantity,
      price: price,
    });
    nextId = nextId + 1;

    form.reset();
    document.querySelector("#item-quantity").value = "1";
    save();
    render();
  });

  // Event delegation: one listener on the list for every Remove button
  list.addEventListener("click", function (e) {
    const button = e.target;
    if (button.tagName !== "BUTTON" || !button.dataset.removeId) return;

    const id = Number(button.dataset.removeId);
    groceries = groceries.filter(function (item) {
      return item.id !== id;
    });
    save();
    render();
  });

  // Changing the budget updates the numbers straight away
  budget.addEventListener("input", function () {
    save();
    render();
  });

  document.querySelector("#clear-items").addEventListener("click", function () {
    groceries = [];
    save();
    render();
  });

  render();
});

/*
  026_Muhammad_Anas.js - validation for the meal request form
  (Part 3, Chapter 9.5 and 9.6)

  What it checks:
    - full name       at least 3 characters
    - email           regular expression 1
    - mobile number   regular expression 2 (03 and then 9 digits)
    - servings        a whole number from 1 to 12
    - meal            a choice must be selected
    - radio buttons   one cooking time must be chosen
    - checkbox        must be ticked

  Events used: submit (with preventDefault), focus, blur, change, input, reset.
  Errors are shown with the is-invalid class, a message under the field,
  and an alert() when the form is submitted with mistakes.
*/
document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("#anas-form");
  const summary = document.querySelector("#form-summary");
  const success = document.querySelector("#success");

  // Regular expression 1: something@something.something, no spaces.
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  // Regular expression 2: "03" followed by exactly nine digits.
  const phonePattern = /^03\d{9}$/;

  // One rule per text field. "check" returns true when the value is valid.
  const rules = [
    {
      id: "full-name",
      error: "name-error",
      check: function (value) {
        return value.length >= 3;
      },
      message: "Enter your full name (at least 3 characters).",
    },
    {
      id: "email",
      error: "email-error",
      check: function (value) {
        return emailPattern.test(value);
      },
      message: "Enter a valid email, for example name@example.com.",
    },
    {
      id: "phone",
      error: "phone-error",
      check: function (value) {
        return phonePattern.test(value);
      },
      message: "Use an 11-digit mobile number that starts with 03.",
    },
    {
      id: "servings",
      error: "servings-error",
      check: function (value) {
        const number = Number(value);
        // Math.floor(number) === number means there is no decimal part
        return (
          value !== "" &&
          Math.floor(number) === number &&
          number >= 1 &&
          number <= 12
        );
      },
      message: "Servings must be a whole number from 1 to 12.",
    },
    {
      id: "meal-type",
      error: "meal-error",
      check: function (value) {
        return value !== "";
      },
      message: "Choose a meal.",
    },
  ];

  /* ---------- Showing and clearing errors ---------- */

  // Put a message under a field and mark the field red.
  // An empty message clears the error.
  function showFieldError(element, errorId, message) {
    document.getElementById(errorId).textContent = message;
    element.classList.toggle("is-invalid", message !== "");
    element.setAttribute("aria-invalid", String(message !== ""));
  }

  // Check one rule and show the result. Returns the message, or "" if valid.
  function validateOne(rule) {
    const element = document.getElementById(rule.id);
    const value = element.value.trim();
    const error = rule.check(value) ? "" : rule.message;
    showFieldError(element, rule.error, error);
    return error;
  }

  /* ---------- Focus, blur, input and change on the text fields ---------- */

  rules.forEach(function (rule) {
    const element = document.getElementById(rule.id);

    // focus: highlight the field
    element.addEventListener("focus", function () {
      element.classList.add("focused");
    });

    // blur: the visitor left the field, so check it
    element.addEventListener("blur", function () {
      element.classList.remove("focused");
      validateOne(rule);
    });

    // input: if the field is already red, re-check while typing
    element.addEventListener("input", function () {
      if (element.classList.contains("is-invalid")) validateOne(rule);
    });

    // change: needed for the dropdown
    element.addEventListener("change", function () {
      validateOne(rule);
    });
  });

  /* ---------- Radio buttons and checkbox ---------- */

  // Returns a list of problems (empty list if everything is fine)
  function validateChoices() {
    const choice = form.querySelector('input[name="cookTime"]:checked');
    const terms = document.getElementById("terms");
    const problems = [];

    // Radio buttons: nothing selected is an error
    if (choice) {
      document.getElementById("time-error").textContent = "";
    } else {
      document.getElementById("time-error").textContent =
        "Choose when you want to cook.";
      problems.push("Choose when to cook.");
    }
    document
      .getElementById("time-group")
      .classList.toggle("is-invalid", !choice);

    // Checkbox: it has to be ticked
    if (terms.checked) {
      document.getElementById("terms-error").textContent = "";
    } else {
      document.getElementById("terms-error").textContent =
        "Please confirm your details.";
      problems.push("Confirm your details.");
    }

    return problems;
  }

  // Re-check the radios and the checkbox whenever one of them changes
  form
    .querySelectorAll('input[name="cookTime"], #terms')
    .forEach(function (input) {
      input.addEventListener("change", validateChoices);
    });

  /* ---------- Submit ---------- */

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop the page from reloading

    // Check every text field, then add the radio and checkbox problems.
    // filter(Boolean) removes the empty strings (the valid fields).
    const errors = rules
      .map(validateOne)
      .filter(Boolean)
      .concat(validateChoices());

    success.textContent = "";

    if (errors.length > 0) {
      summary.textContent =
        "Please fix " + errors.length + " item(s) marked below.";
      alert("Please check your form: " + errors[0]);
      return;
    }

    // Everything is valid
    summary.textContent = "";
    const message = document.createElement("p");
    message.className = "success-message";
    message.textContent =
      "Your " +
      document.getElementById("meal-type").value.toLowerCase() +
      " request for " +
      document.getElementById("servings").value +
      " serving(s) looks good. Nothing has been sent.";
    success.appendChild(message);
  });

  /* ---------- Reset ---------- */

  // The reset event fires before the browser empties the fields,
  // so here we only remove the error messages and red borders.
  form.addEventListener("reset", function () {
    rules.forEach(function (rule) {
      showFieldError(document.getElementById(rule.id), rule.error, "");
    });
    document.getElementById("time-error").textContent = "";
    document.getElementById("terms-error").textContent = "";
    document.getElementById("time-group").classList.remove("is-invalid");
    summary.textContent = "";
    success.textContent = "";
  });
});

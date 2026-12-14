/*
  015_Muhammad_Hussnain.js - validation for the recipe club form
  (Part 3, Chapter 9.5 and 9.6)

  What it checks:
    - full name         at least 3 characters
    - email             regular expression 1
    - recipe reference  regular expression 2 (PP- and four digits)
    - years cooking     a whole number from 0 to 50
    - favourite meal    a choice must be selected
    - radio buttons     a cooking level must be chosen
    - checkbox          must be ticked

  Events used: submit (with preventDefault), focus, blur, change, input, reset.
  Errors are shown with the is-invalid class, a message under the field,
  and an alert() when the form is submitted with mistakes.
*/
document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("#hussnain-form");
  const summary = document.querySelector("#form-summary");
  const success = document.querySelector("#success");

  // Regular expression 1: something@something.something, no spaces.
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  // Regular expression 2: the letters PP, a hyphen and exactly four digits.
  const referenceRegex = /^PP-\d{4}$/;

  // One rule per text field. "valid" returns true when the value is fine.
  const checks = [
    {
      id: "member-name",
      error: "name-error",
      valid: function (x) {
        return x.length >= 3;
      },
      message: "Enter at least three characters for your name.",
    },
    {
      id: "member-email",
      error: "email-error",
      valid: function (x) {
        return emailRegex.test(x);
      },
      message: "Enter an email such as name@example.com.",
    },
    {
      id: "reference",
      error: "ref-error",
      valid: function (x) {
        return referenceRegex.test(x);
      },
      message: "The reference must look like PP-1234.",
    },
    {
      id: "years",
      error: "years-error",
      valid: function (x) {
        const number = Number(x);
        // Math.floor(number) === number means there is no decimal part
        return (
          x !== "" &&
          Math.floor(number) === number &&
          number >= 0 &&
          number <= 50
        );
      },
      message: "Years must be a whole number from 0 to 50.",
    },
    {
      id: "favorite-meal",
      error: "meal-error",
      valid: function (x) {
        return x !== "";
      },
      message: "Choose a favourite meal.",
    },
  ];

  /* ---------- Showing and clearing errors ---------- */

  // Put a message under a field and mark the field red.
  // An empty message clears the error.
  function clearOrShow(field, errorId, message) {
    const hasError = message !== "";
    field.classList.toggle("is-invalid", hasError);
    field.setAttribute("aria-invalid", String(hasError));
    document.getElementById(errorId).textContent = message;
  }

  // Check one rule and show the result. Returns the message, or "" if valid.
  function verifyField(rule) {
    const field = document.getElementById(rule.id);
    const value = field.value.trim();
    const error = rule.valid(value) ? "" : rule.message;
    clearOrShow(field, rule.error, error);
    return error;
  }

  /* ---------- Focus, blur, input and change on the text fields ---------- */

  checks.forEach(function (rule) {
    const field = document.getElementById(rule.id);

    // focus: highlight the field
    field.addEventListener("focus", function () {
      field.classList.add("focused");
    });

    // blur: the visitor left the field, so check it
    field.addEventListener("blur", function () {
      field.classList.remove("focused");
      verifyField(rule);
    });

    // input: if the field is already red, re-check while typing
    field.addEventListener("input", function () {
      if (field.classList.contains("is-invalid")) verifyField(rule);
    });

    // change: needed for the dropdown
    field.addEventListener("change", function () {
      verifyField(rule);
    });
  });

  /* ---------- Radio buttons and checkbox ---------- */

  // Returns a list of problems (empty list if everything is fine)
  function checkSelections() {
    const level = form.querySelector('input[name="level"]:checked');
    const agreement = document.getElementById("club-agreement").checked;
    const problems = [];

    // Radio buttons: nothing selected is an error
    if (level) {
      document.getElementById("level-error").textContent = "";
    } else {
      document.getElementById("level-error").textContent =
        "Choose your cooking level.";
      problems.push("Select a cooking level.");
    }
    document
      .getElementById("level-group")
      .classList.toggle("is-invalid", !level);

    // Checkbox: it has to be ticked
    if (agreement) {
      document.getElementById("agree-error").textContent = "";
    } else {
      document.getElementById("agree-error").textContent =
        "Please confirm your details.";
      problems.push("Confirm your details.");
    }

    return problems;
  }

  // Re-check the radios and the checkbox whenever one of them changes
  form
    .querySelectorAll('input[name="level"], #club-agreement')
    .forEach(function (input) {
      input.addEventListener("change", checkSelections);
    });

  /* ---------- Submit ---------- */

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop the page from reloading

    // Check every text field, then add the radio and checkbox problems.
    // filter(Boolean) removes the empty strings (the valid fields).
    const problems = checks
      .map(verifyField)
      .filter(Boolean)
      .concat(checkSelections());

    success.textContent = "";

    if (problems.length > 0) {
      summary.textContent =
        "The form has " +
        problems.length +
        " error(s). Please check the marked fields.";
      alert("Please review: " + problems[0]);
      return;
    }

    // Everything is valid
    summary.textContent = "";
    const notice = document.createElement("p");
    notice.className = "success-message";
    notice.textContent =
      "Your club details look good. Reference: " +
      document.getElementById("reference").value +
      ". Nothing has been sent.";
    success.appendChild(notice);
  });

  /* ---------- Reset ---------- */

  // The reset event fires before the browser empties the fields,
  // so here we only remove the error messages and red borders.
  form.addEventListener("reset", function () {
    checks.forEach(function (rule) {
      clearOrShow(document.getElementById(rule.id), rule.error, "");
    });
    document.getElementById("level-error").textContent = "";
    document.getElementById("agree-error").textContent = "";
    document.getElementById("level-group").classList.remove("is-invalid");
    summary.textContent = "";
    success.textContent = "";
  });
});

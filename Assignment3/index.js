/*
  index.js - code shared by every page of PantryPal

  What this file does:
    1. buildHeader()   builds the navigation bar and the hamburger menu
    2. buildFooter()   builds the footer
    3. setupTheme()    saves the light/dark choice in localStorage (Bonus 2)
    4. lazy loading    loads images only when they come into view (Part 1.3)

  Every HTML page has an empty <header id="site-header"> and an empty
  <footer id="site-footer">. This script fills them, so the navigation
  and footer are written only once, here.
*/

// The pages shown in the navigation bar and in the footer.
// "page" matches the data-page attribute on each page's <body>,
// which is how we know which link to highlight.
const NAV_LINKS = [
  { page: "home", label: "Home", href: "index.html" },
  { page: "recipes", label: "Recipes", href: "pages/html/recipes.html" },
  {
    page: "kitchen",
    label: "Pantry Match",
    href: "pages/html/ai-kitchen.html",
  },
  {
    page: "plan",
    label: "Meal planner",
    href: "bonuses/026_Muhammad_Anas_bonus.html",
  },
  { page: "about", label: "About", href: "pages/html/about.html" },
];

/* ---------- Small helper ---------- */

// Creates an element, gives it a class name and some text.
function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

/* ---------- 1. Header and hamburger menu ---------- */

// root is the path back to the top folder ("./" on the home page,
// "../../" on pages inside pages/html/). It keeps every link working
// no matter how deep the current page is.
function buildHeader(mount, root, activePage) {
  const wrapper = makeElement("div", "site-header-inner container");

  // Logo
  const brand = makeElement("a", "brand", "pantry");
  brand.href = root + "index.html";
  brand.setAttribute("aria-label", "PantryPal home");
  brand.appendChild(makeElement("span", "", "pal."));

  // Navigation links, created from the NAV_LINKS array
  const menu = makeElement("nav", "main-nav");
  menu.id = "primary-navigation";
  menu.setAttribute("aria-label", "Main navigation");
  const list = document.createElement("ul");

  NAV_LINKS.forEach(function (link) {
    const item = document.createElement("li");
    const anchor = makeElement("a", "", link.label);
    anchor.href = root + link.href;

    // Highlight the link of the page we are on
    if (link.page === activePage) {
      anchor.classList.add("active");
      anchor.setAttribute("aria-current", "page");
    }

    item.appendChild(anchor);
    list.appendChild(item);
  });
  menu.appendChild(list);

  // Buttons on the right: theme toggle and hamburger
  const actions = makeElement("div", "nav-actions");

  const themeButton = makeElement(
    "button",
    "icon-button theme-button",
    "Theme",
  );
  themeButton.type = "button";
  themeButton.title = "Change theme";
  themeButton.setAttribute("aria-label", "Switch between light and dark theme");

  const hamburger = makeElement("button", "icon-button hamburger", "☰");
  hamburger.type = "button";
  hamburger.setAttribute("aria-label", "Open navigation menu");
  hamburger.setAttribute("aria-expanded", "false");
  hamburger.setAttribute("aria-controls", "primary-navigation");

  actions.appendChild(themeButton);
  actions.appendChild(hamburger);

  wrapper.appendChild(brand);
  wrapper.appendChild(menu);
  wrapper.appendChild(actions);
  mount.appendChild(wrapper);

  // --- Hamburger behaviour ---
  // On small screens CSS hides .main-nav. Adding the class "nav-open"
  // makes it visible, removing the class hides it again.
  function closeMenu() {
    menu.classList.remove("nav-open");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Open navigation menu");
    hamburger.textContent = "☰";
  }

  hamburger.addEventListener("click", function () {
    menu.classList.toggle("nav-open");
    const isOpen = menu.classList.contains("nav-open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
    hamburger.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );
    hamburger.textContent = isOpen ? "×" : "☰";
  });

  // Close the menu after choosing a link
  menu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") closeMenu();
  });

  // Close with the Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  // Close when clicking anywhere outside the header
  document.addEventListener("click", function (e) {
    if (!mount.contains(e.target)) closeMenu();
  });

  // If the window grows back to desktop size, reset the menu
  window.addEventListener("resize", function () {
    if (window.innerWidth > 780) closeMenu();
  });

  // The theme button needs to be returned so setupTheme() can use it
  return themeButton;
}

/* ---------- 2. Footer ---------- */

function buildFooter(mount, root) {
  const layout = makeElement("div", "container footer-layout");

  // Column 1: name and a short sentence
  const about = document.createElement("div");
  about.appendChild(makeElement("h2", "footer-brand", "pantrypal."));
  about.appendChild(
    makeElement(
      "p",
      "",
      "A simple recipe helper for people who cook with what is already at home.",
    ),
  );

  // Column 2: the same links as the navigation bar
  const links = document.createElement("nav");
  links.setAttribute("aria-label", "Footer navigation");
  links.appendChild(makeElement("h3", "", "Pages"));
  NAV_LINKS.forEach(function (link) {
    const anchor = makeElement("a", "", link.label);
    anchor.href = root + link.href;
    links.appendChild(anchor);
  });

  // Column 3: links to the two forms
  const forms = document.createElement("div");
  forms.appendChild(makeElement("h3", "", "Forms"));
  const mealForm = makeElement("a", "", "Meal request form");
  mealForm.href = root + "formValidation/026_Muhammad_Anas.html";
  const clubForm = makeElement("a", "", "Recipe club form");
  clubForm.href = root + "formValidation/015_Muhammad_Hussnain.html";
  forms.appendChild(mealForm);
  forms.appendChild(clubForm);

  layout.appendChild(about);
  layout.appendChild(links);
  layout.appendChild(forms);

  const bottom = makeElement(
    "div",
    "container footer-bottom",
    "© 2026 PantryPal. Made for the WAD course, Assignment 3.",
  );

  mount.appendChild(layout);
  mount.appendChild(bottom);
}

/* ---------- 3. Theme (Bonus 2: localStorage) ---------- */

function setupTheme(button) {
  // Read the saved theme. localStorage can throw an error in some
  // private browsing modes, so the call is wrapped in try/catch.
  let theme = "light";
  try {
    theme = localStorage.getItem("pantrypal-theme") || "light";
  } catch (error) {
    // Storage is not available, so we keep the light theme.
  }
  document.documentElement.dataset.theme = theme === "dark" ? "dark" : "light";

  // Flip the theme on click and remember the new choice
  button.addEventListener("click", function () {
    const current = document.documentElement.dataset.theme;
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("pantrypal-theme", next);
    } catch (error) {
      // Not saved, but the theme still changes on this page.
    }
  });
}

/* ---------- 4. Lazy loading (Part 1.3, Chapter 9.4.5) ---------- */

// Images start with data-src instead of src, so the browser does not
// download them. This function moves data-src into src for every image
// that is close to the visible part of the page.
function loadVisibleImages() {
  const pending = document.querySelectorAll("img.lazy-image[data-src]");

  pending.forEach(function (img) {
    const box = img.getBoundingClientRect();
    // Start loading 200px before the image scrolls into view
    const isNearScreen =
      box.top < window.innerHeight + 200 && box.bottom > -200;

    if (isNearScreen) {
      img.src = img.dataset.src;
      img.removeAttribute("data-src");
      img.classList.remove("lazy-image");
    }
  });
}

// Cards created later by other scripts call this function themselves
// after they add their images to the page.
window.loadPantryImages = loadVisibleImages;

/* ---------- Start everything once the page is ready ---------- */

document.addEventListener("DOMContentLoaded", function () {
  // data-root and data-page are set on <body> in every HTML file
  const root = document.body.dataset.root || "./";
  const activePage = document.body.dataset.page || "home";

  const headerMount = document.querySelector("#site-header");
  const footerMount = document.querySelector("#site-footer");

  if (headerMount) {
    const themeButton = buildHeader(headerMount, root, activePage);
    setupTheme(themeButton);
  }
  if (footerMount) {
    buildFooter(footerMount, root);
  }

  // Check for images on load, while scrolling and when resizing
  window.addEventListener("scroll", loadVisibleImages);
  window.addEventListener("resize", loadVisibleImages);
  loadVisibleImages();
});

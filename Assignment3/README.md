# Assignment 3

**Project:** PantryPal — Cook More, Waste Less  
**Course:** Web Application Development (WAD)  
**Original project:** PantryPal (Assignment 2)  
**Group leader:** Muhammad Anas — 04072413026  
**Group member:** Muhammad Hussnain — 04072413015

PantryPal is a client-side recipe-discovery website. Assignment 2 contained five static HTML pages and one shared stylesheet. Assignment 3 keeps the same recipe idea and imagery, with a calmer, simpler look that works on phones and desktops, and adds functional JavaScript: reusable shared navigation/footer, recipe cards rendered from an array of objects, search, category/time filtering, alphabetical/time sorting, favorites, a summary using `reduce`, an interactive ingredient matcher, and frame-event image lazy loading. Recipe details are generated using an `id` query string rather than duplicated HTML.

**Technology and scope:** HTML5, CSS3, core JavaScript through Chapter 10 Section 10.1, browser DOM/events, `localStorage` for the optional bonus. The site deliberately uses **no JavaScript classes, OOP prototypes, Promises, async/await, fetch API, inline JS, or `document.write()`**. Pantry Match is a **rule-based local ingredient matcher**, not a connected AI model. The forms demonstrate local validation and do not transmit or store personal information on a server.

# Folder Structure

```text
Assignment3/
├── assets/
│   └── images/
│       ├── hero.jpg
│       ├── egg-fried-rice.jpg
│       ├── tomato-pasta.jpg
│       ├── masala-omelette.jpg
│       ├── banana-pancakes.jpg
│       ├── chana-chaat.jpg
│       ├── rice-kheer.jpg
│       ├── anas.jpg
│       └── hussnain.jpg
├── bonuses/
│   ├── bonus.css
│   ├── 026_Muhammad_Anas_bonus.html
│   ├── 026_Muhammad_Anas_bonus.js
│   ├── 015_Muhammad_Hussnain_bonus.html
│   └── 015_Muhammad_Hussnain_bonus.js
├── formValidation/
│   ├── 026_Muhammad_Anas.html
│   ├── 026_Muhammad_Anas.css
│   ├── 026_Muhammad_Anas.js
│   ├── 015_Muhammad_Hussnain.html
│   ├── 015_Muhammad_Hussnain.css
│   └── 015_Muhammad_Hussnain.js
├── pages/
│   ├── html/
│   │   ├── about.html
│   │   ├── ai-kitchen.html
│   │   ├── recipe.html
│   │   └── recipes.html
│   ├── css/
│   │   ├── about.css
│   │   ├── kitchen.css
│   │   ├── recipe.css
│   │   └── recipes.css
│   └── js/
│       ├── data.js
│       ├── ui.js
│       ├── home.js
│       ├── recipes.js
│       ├── recipe.js
│       └── kitchen.js
├── index.html
├── index.css
├── index.js
└── README.md
```

# Demo URLs

| Roll No. | Name | Role | Vercel URL | GitHub URL |
| --- | --- | --- | --- | --- |
| 04072413026 | Muhammad Anas | Leader | [Live Website](https://wad-cs324-851.vercel.app/) | [GitHub](https://github.com/Anas0851/wad-cs324-851) |
| 04072413015 | Muhammad Hussnain | Member | [Live Website](https://pantrypal-hussnain.vercel.app/) | [GitHub](https://github.com/husnainnagra15-cmd/WAD-CS324) |

**Deployment status:** Both members have uploaded Assignment3 to their respective GitHub repositories and deployed PantryPal on Vercel.



# Contributions

The following are the **proposed module ownership and individual viva responsibilities** for the two-person group; actual Git contributions should truthfully reflect the work each person performs and commits.

| Area | Module owner / review responsibility | Files to understand |
| --- | --- | --- |
| Group leadership and shared layout | Muhammad Anas (026) | `index.html`, `index.css`, `index.js` |
| Recipe data, rendering, searching, sorting, shortlisting | Muhammad Anas (026), jointly reviewed by Hussnain | `pages/js/data.js`, `ui.js`, `home.js`, `recipes.js`, `recipe.js` |
| Pantry Match and About page | Muhammad Hussnain (015), jointly reviewed by Anas | `pages/js/kitchen.js`, `pages/html/ai-kitchen.html`, `pages/html/about.html` |
| Part 3 individual meal request form | Muhammad Anas (026) | `formValidation/026_Muhammad_Anas.*` |
| Part 3 individual recipe club form | Muhammad Hussnain (015) | `formValidation/015_Muhammad_Hussnain.*` |
| Optional individual meal planner | Muhammad Anas (026) | `bonuses/026_Muhammad_Anas_bonus.*` |
| Optional individual budget calculator | Muhammad Hussnain (015) | `bonuses/015_Muhammad_Hussnain_bonus.*` |

All members must understand the entire codebase for the mandatory viva. The table is an ownership plan, not evidence of completed GitHub contributions.

## How to run

1. Keep the entire `Assignment3` folder intact; do not move images or pages individually.
2. Open `index.html` in a modern browser. For reliable same-origin `localStorage` behavior, prefer a local static server: from inside the `Assignment3` folder run `python -m http.server 8000` and open `http://localhost:8000/`.
3. Browse all pages via the shared navbar/footer. Enter search terms, try sort and filters, save recipes, and experiment with Pantry Match.
4. Open the individual form pages and test invalid/valid data. Their forms never send personal data to a server.
5. Open both bonus pages; try saving a weekly meal plan and changing a shopping budget. The saved state uses browser `localStorage`.

## Core feature map (rubric)

| Part | Requirement | Implementation |
| --- | --- | --- |
| 1 | Dynamic cards using objects and DOM methods with `forEach` | `pages/js/data.js`, `pages/js/ui.js`, `pages/js/home.js`, `pages/js/recipes.js` |
| 1 | Shared dynamically inserted header/footer and hamburger menu | `index.js` functions `buildHeader()` and `buildFooter()`, with empty header/footer elements in every HTML page |
| 1 | Lazy loading from `data-src` on scroll and resize | `index.js` function `loadVisibleImages()` |
| 2 | Real-time `.filter()` with empty-state fallback | `pages/js/recipes.js` |
| 2 | Custom comparator `.sort()` (four sort choices) | `pages/js/recipes.js` |
| 2 | Parent event listener + `dataset` + `.find()` | `pages/js/recipes.js`, `pages/js/home.js` |
| 2 | Live `.reduce()` metric | `pages/js/recipes.js` selected count/total time/average time |
| 3 | Individually named forms with two regex validations each | `formValidation/026_Muhammad_Anas.*`, `015_Muhammad_Hussnain.*` |
| 4 | Exact directory hierarchy and documentation | `Assignment3/` and this README |

# Bonus Tasks

## Bonus 1: GitHub Open-Source Collaboration

**Status:** Completed

- **Group Leader:** Muhammad Anas (04072413026)
- **Contributor:** Muhammad Hussnain (04072413015)
- **Upstream Repository:** https://github.com/Anas0851/wad-cs324-851
- **Fork:** https://github.com/husnainnagra15-cmd/wad-cs324-851
- **Feature Branch:** feature/hussnain-pantry-validation
- **Pull Request:** https://github.com/Anas0851/wad-cs324-851/pull/1
- **Contribution Commit:** https://github.com/Anas0851/wad-cs324-851/commit/769f947
- **Merged Commit:** https://github.com/Anas0851/wad-cs324-851/commit/bec1b4e

### Contribution Summary

Muhammad Hussnain fixed the stale validation message in Pantry Match by updating kitchen.js. The Clear button now removes the previous ingredient validation error along with the selected ingredients.

The contribution was submitted through a feature branch and Pull Request #1, which was successfully merged by the group leader into the main branch.


## Bonus 2: Persistent Navbar

* `index.js` stores the selected light/dark theme using `localStorage.setItem('pantrypal-theme', ...)`, restores it with `getItem()` on every page, and applies it to `document.documentElement.dataset.theme`.
* The active navigation page is marked using `aria-current="page"`. Mobile menu state uses `classList.toggle` and closes on Escape, outside click, navigation, or resize. Unlike the theme, the open drawer intentionally does not persist.

## Bonus 3: Individual Bonus Implementations

* **Muhammad Anas (026):** `bonuses/026_Muhammad_Anas_bonus.html` and `.js` — seven-day meal planner with a live `.reduce()` total of cooking time and servings, delegated remove buttons, and persistent browser storage.
* **Muhammad Hussnain (015):** `bonuses/015_Muhammad_Hussnain_bonus.html` and `.js` — grocery shopping calculator with custom items and user-entered PKR prices, delegated removal, budget comparison with `.reduce()`, and persistent storage. Values are estimates, not live prices.

## Final checks before course submission

- Verify all GitHub and Vercel URL cells above are replaced with real working URLs.
- Perform actual fork → feature branch → pull request → merge for Bonus 1 and link evidence; do not invent contribution history.
- Each student independently pushes the final `Assignment3` directory into their existing course WAD repo and checks the deployed version.
- Zip the entire folder with the required member-specific name: `026_Muhammad_Anas-015_Muhammad_Hussnain.zip`.
- Respect the repository freeze rule: no new commits after MS Teams submission until grading finishes.

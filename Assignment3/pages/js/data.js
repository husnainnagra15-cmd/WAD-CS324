/*
  data.js - the recipe data for the whole site

  RECIPES is an array of objects. Every card, detail page, search result
  and planner entry is created from this one array, so a recipe only has to
  be written here once.

  Fields of each recipe object:
    id           short unique name, used in the URL (recipe.html?id=...)
    name         title shown on the card
    category     breakfast, lunch, dinner or dessert (used by the filter)
    minutes      cooking time (used by the time filter, sort and totals)
    difficulty   text shown on the card
    servings     number of people it feeds
    tag          small label on the card
    image        file name inside assets/images/
    alt          description of the image for screen readers
    description  one-sentence summary
    core         main ingredients, used by Pantry Match
    ingredients  full ingredient list for the detail page
    steps        cooking instructions for the detail page
*/
const RECIPES = [
  {
    id: "egg-fried-rice",
    name: "Egg fried rice",
    category: "lunch",
    minutes: 20,
    difficulty: "Easy",
    servings: 2,
    tag: "One-pan favourite",
    image: "egg-fried-rice.jpg",
    alt: "Egg fried rice with carrot and peas in a bowl",
    description:
      "Turn leftover rice and a few vegetables into a comforting, quick meal.",
    core: ["egg", "rice", "onion"],
    ingredients: [
      "2 cups cooked, cold rice",
      "3 eggs",
      "1 small onion, chopped",
      "1 carrot, finely diced",
      "A handful of peas",
      "2 tablespoons cooking oil",
      "1 tablespoon soy sauce",
      "Black pepper and spring onion to taste",
    ],
    steps: [
      "Beat the eggs. Heat half the oil in a large pan and scramble the eggs until just set.",
      "Move the eggs to a plate. Add the remaining oil, onion, carrot and peas; stir-fry until tender.",
      "Add the cold rice, breaking up clumps with a spoon. Stir-fry until heated through.",
      "Return the eggs and mix in the soy sauce. Cook for another minute.",
      "Finish with black pepper and spring onion. Serve hot.",
    ],
  },
  {
    id: "tomato-pasta",
    name: "Tomato garlic pasta",
    category: "dinner",
    minutes: 15,
    difficulty: "Easy",
    servings: 2,
    tag: "Weeknight staple",
    image: "tomato-pasta.jpg",
    alt: "Pasta coated in a bright tomato sauce",
    description: "A bright, garlicky sauce with simple cupboard ingredients.",
    core: ["pasta", "tomato", "garlic"],
    ingredients: [
      "200 g pasta",
      "2 tomatoes, chopped",
      "3 garlic cloves, chopped",
      "2 tablespoons olive or cooking oil",
      "Salt and pepper",
      "A pinch of chilli flakes (optional)",
    ],
    steps: [
      "Cook pasta in salted water until tender. Save half a cup of pasta water before draining.",
      "Heat oil in a pan and gently cook garlic for 30 seconds.",
      "Add tomatoes and cook until softened into a sauce.",
      "Add the pasta, a splash of reserved water and seasoning. Toss until coated.",
      "Serve immediately with optional chilli flakes.",
    ],
  },
  {
    id: "masala-omelette",
    name: "Masala omelette",
    category: "breakfast",
    minutes: 10,
    difficulty: "Beginner",
    servings: 1,
    tag: "Protein boost",
    image: "masala-omelette.jpg",
    alt: "Golden omelette sprinkled with fresh herbs",
    description:
      "A fluffy, spiced omelette that's ready before your tea gets cold.",
    core: ["egg", "onion", "tomato"],
    ingredients: [
      "2 eggs",
      "Half a small onion, finely chopped",
      "Half a tomato, finely chopped",
      "1 green chilli (optional)",
      "A pinch of salt and black pepper",
      "1 teaspoon cooking oil",
    ],
    steps: [
      "Beat the eggs with onion, tomato and seasoning.",
      "Heat oil in a non-stick pan over medium heat.",
      "Pour in the mixture and cook until the underside sets.",
      "Carefully flip or fold and finish cooking until the egg is set.",
      "Serve with toast or roti.",
    ],
  },
  {
    id: "banana-pancakes",
    name: "Banana pancakes",
    category: "breakfast",
    minutes: 15,
    difficulty: "Beginner",
    servings: 2,
    tag: "Sweet & simple",
    image: "banana-pancakes.jpg",
    alt: "Banana pancakes topped with banana slices",
    description: "Soft pancakes made with a ripe banana and everyday staples.",
    core: ["banana", "egg", "flour", "milk"],
    ingredients: [
      "1 ripe banana",
      "1 egg",
      "Half a cup of flour",
      "Quarter cup of milk",
      "Half teaspoon baking powder",
      "1 teaspoon oil for the pan",
    ],
    steps: [
      "Mash the banana in a bowl and mix in the egg.",
      "Stir in flour, baking powder and milk to make a thick batter.",
      "Heat a lightly oiled pan over medium-low heat.",
      "Pour in small circles of batter and cook until bubbles appear, then flip.",
      "Serve warm with sliced banana.",
    ],
  },
  {
    id: "chana-chaat",
    name: "Chana chaat",
    category: "lunch",
    minutes: 10,
    difficulty: "Beginner",
    servings: 2,
    tag: "No-fuss snack",
    image: "chana-chaat.jpg",
    alt: "Chickpea chaat with onion, tomato, and fresh herbs",
    description:
      "A tangy chickpea bowl with fresh vegetables and a squeeze of lemon.",
    core: ["chickpeas", "onion", "tomato"],
    ingredients: [
      "1 cup boiled chickpeas",
      "1 small onion, diced",
      "1 tomato, diced",
      "1 tablespoon lemon juice",
      "Chaat masala and salt to taste",
      "Fresh coriander (optional)",
    ],
    steps: [
      "Rinse and drain the cooked chickpeas.",
      "Combine the chickpeas, onion and tomato in a bowl.",
      "Mix in lemon juice, chaat masala and salt.",
      "Top with coriander if available and serve immediately.",
    ],
  },
  {
    id: "rice-kheer",
    name: "Rice kheer",
    category: "dessert",
    minutes: 40,
    difficulty: "Medium",
    servings: 4,
    tag: "Classic dessert",
    image: "rice-kheer.jpg",
    alt: "Creamy rice kheer in a bowl with chopped nuts",
    description: "Slow-cooked milk and rice, lightly sweet and comforting.",
    core: ["rice", "milk", "sugar"],
    ingredients: [
      "Quarter cup uncooked rice, washed",
      "3 cups milk",
      "3 tablespoons sugar, or to taste",
      "A pinch of cardamom",
      "Chopped pistachios or almonds (optional)",
    ],
    steps: [
      "Rinse rice and soak in water for 10 minutes, then drain.",
      "Bring milk to a gentle simmer in a heavy pan.",
      "Add rice and cook on low heat, stirring often so it does not stick.",
      "When the rice is soft and the mixture is creamy, add sugar and cardamom.",
      "Serve warm or chilled; garnish with nuts if desired.",
    ],
  },
];

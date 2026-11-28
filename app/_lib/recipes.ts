export const categories = ["Breakfast", "Lunch", "Dinner", "Snack"] as const;

export const tags = ["Vegetarian", "Vegan", "High Protein", "Quick"] as const;

export type Recipe = {
  slug: string;
  title: string;
  author: string;
  category: (typeof categories)[number];
  tags: (typeof tags)[number][];
  description: string;
  time: string;
  ingredients: string[];
  steps: string[];
};

// placeholder samples until the real cookbook data is added
export const recipes: Recipe[] = [
  {
    slug: "masala-oats",
    title: "Masala Oats",
    author: "SAWS",
    category: "Breakfast",
    tags: ["Vegetarian", "Vegan", "Quick"],
    description: "Savory oats with vegetables and warm spices.",
    time: "15 min",
    ingredients: ["1 cup rolled oats", "½ cup mixed vegetables", "½ tsp turmeric", "½ tsp cumin seeds", "1 tsp oil", "Salt"],
    steps: ["Toast the cumin seeds in oil.", "Add the vegetables and turmeric and cook for 3 min.", "Add the oats, 2 cups water and salt; simmer until thick."],
  },
  {
    slug: "moong-dal-chilla",
    title: "Moong Dal Chilla",
    author: "SAWS",
    category: "Breakfast",
    tags: ["Vegetarian", "Vegan", "High Protein"],
    description: "Savory lentil pancakes with ginger and cilantro.",
    time: "25 min + soaking",
    ingredients: ["1 cup yellow moong dal, soaked", "1-inch piece ginger", "1 green chili", "2 tbsp chopped cilantro", "Salt", "Oil for cooking"],
    steps: ["Blend the dal, ginger and chili with a little water into a batter.", "Stir in the cilantro and salt.", "Cook thin pancakes on an oiled pan until golden on both sides."],
  },
  {
    slug: "chickpea-salad",
    title: "Chickpea Salad",
    author: "SAWS",
    category: "Lunch",
    tags: ["Vegetarian", "Vegan", "Quick"],
    description: "A tangy chickpea salad with cucumber, onion and chaat masala.",
    time: "10 min",
    ingredients: ["1 can chickpeas, rinsed", "1 cucumber, diced", "½ red onion, diced", "1 tsp chaat masala", "Juice of 1 lemon"],
    steps: ["Combine everything in a bowl.", "Toss and serve."],
  },
  {
    slug: "paneer-wrap",
    title: "Paneer Wrap",
    author: "SAWS",
    category: "Lunch",
    tags: ["Vegetarian", "High Protein"],
    description: "Spiced paneer and peppers rolled in a warm roti.",
    time: "20 min",
    ingredients: ["200 g paneer, cubed", "1 bell pepper, sliced", "1 tsp garam masala", "2 tbsp yogurt", "2 rotis"],
    steps: ["Coat the paneer in yogurt and garam masala.", "Cook the paneer and peppers until browned.", "Fill the rotis and roll up."],
  },
  {
    slug: "chana-masala",
    title: "Chana Masala",
    author: "SAWS",
    category: "Dinner",
    tags: ["Vegetarian", "Vegan"],
    description: "Chickpeas simmered in a tomato and onion masala.",
    time: "30 min",
    ingredients: ["2 cans chickpeas, rinsed", "1 onion, chopped", "2 tomatoes, chopped", "1 tbsp ginger-garlic paste", "2 tsp chana masala", "1 tbsp oil"],
    steps: ["Cook the onion in oil until golden.", "Add the ginger-garlic paste, tomatoes and spices; cook until soft.", "Add the chickpeas and a splash of water and simmer for 10 min."],
  },
  {
    slug: "tandoori-chicken-bowl",
    title: "Tandoori Chicken Bowl",
    author: "SAWS",
    category: "Dinner",
    tags: ["High Protein"],
    description: "Yogurt-marinated chicken over rice with a cucumber salad.",
    time: "40 min",
    ingredients: ["300 g chicken breast", "½ cup yogurt", "1 tbsp tandoori masala", "1 cup cooked rice", "1 cucumber, diced"],
    steps: ["Marinate the chicken in yogurt and tandoori masala for 20 min.", "Bake at 425°F for 18–20 min.", "Serve over rice with the cucumber."],
  },
  {
    slug: "roasted-chana",
    title: "Roasted Chana",
    author: "SAWS",
    category: "Snack",
    tags: ["Vegetarian", "Vegan", "High Protein"],
    description: "Crunchy oven-roasted chickpeas with chili and salt.",
    time: "30 min",
    ingredients: ["1 can chickpeas, rinsed and dried", "1 tbsp oil", "½ tsp chili powder", "Salt"],
    steps: ["Toss the chickpeas with oil and spices.", "Roast at 400°F for 25 min, shaking halfway."],
  },
];

export const getRecipe = (slug: string) => recipes.find((r) => r.slug === slug);

export const categories = ["Breakfast", "Lunch", "Dinner", "Snack", "Dessert", "Drink"] as const;

export const tags = [
  "Vegetarian",
  "Vegan",
  "Dairy-Free",
  "Gluten-Free",
  "High Protein",
  "Under $10",
  "Quick",
  "Dorm Friendly",
] as const;

type Section = { heading?: string; items: string[] };

export type Recipe = {
  slug: string;
  title: string;
  author: string;
  submitted?: string;
  category: (typeof categories)[number];
  tags: (typeof tags)[number][];
  description: string;
  time: string;
  prepTime?: string;
  cookTime?: string;
  servings?: string;
  difficulty: string;
  cost?: string;
  ingredients: Section[];
  steps: string[];
  notes?: string[];
  nutrition?: { label: string; value: string }[];
  nutritionNote?: string;
  storage?: string;
  benefits?: string[];
  source?: string;
  image?: string;
};

// placeholder samples in the real data's shape until the cookbook data is added
export const recipes: Recipe[] = [
  {
    slug: "lentil-dosa",
    title: "Lentil Dosa",
    author: "Sample Contributor",
    submitted: "2025-03-05",
    category: "Breakfast",
    tags: ["Vegetarian", "Vegan", "Dairy-Free", "High Protein"],
    description: "Crisp, savory crepes from a no-ferment rice and lentil batter.",
    time: "40 min + 2 hr soaking",
    prepTime: "15 min + 2 hr soaking",
    cookTime: "25 min",
    servings: "12 dosas",
    difficulty: "Medium",
    cost: "About $8",
    ingredients: [
      {
        items: ["⅓ cup rice", "⅓ cup toor dal", "⅓ cup urad dal", "1-inch piece ginger", "1 tsp cumin seeds", "Salt", "Oil, for the pan"],
      },
    ],
    steps: [
      "Rinse the rice and dals and soak in hot water for 2 hours.",
      "Blend with the ginger, cumin and salt into a smooth batter.",
      "Spread a ladleful thinly on a hot oiled pan and cook until crisp. Fold and serve.",
    ],
    notes: ["The batter should pour like heavy cream; add water a spoonful at a time if it is too thick.", "Serve with sambar or coconut chutney."],
    nutrition: [
      { label: "Calories", value: "90 kcal" },
      { label: "Protein", value: "16 g" },
      { label: "Fiber", value: "2 g" },
    ],
    nutritionNote: "Per dosa.",
    storage: "The batter keeps in the fridge for up to 5 days.",
    benefits: ["Plant protein from three kinds of lentils", "No fermentation needed"],
    source: "https://example.com/lentil-dosa",
    image: "/landing/dosa.jpg",
  },
  {
    slug: "masala-oats",
    title: "Masala Oats",
    author: "Sample Contributor",
    category: "Breakfast",
    tags: ["Vegetarian", "Vegan", "Dairy-Free", "Under $10", "Quick", "Dorm Friendly"],
    description: "Savory oats with vegetables and warm spices, ready in one pot.",
    time: "15 min",
    servings: "2",
    difficulty: "Easy",
    cost: "About $3",
    ingredients: [
      { items: ["1 cup rolled oats", "½ cup mixed vegetables", "½ tsp turmeric", "½ tsp cumin seeds", "1 tsp oil", "Salt"] },
    ],
    steps: [
      "Toast the cumin seeds in the oil.",
      "Add the vegetables and turmeric and cook for 3 min.",
      "Add the oats, 2 cups water and salt, and simmer until thick.",
    ],
    storage: "Best eaten fresh.",
    source: "Family recipe",
  },
  {
    slug: "paneer-kathi-roll",
    title: "Paneer Kathi Roll",
    author: "Sample Contributor",
    submitted: "2025-11-12",
    category: "Lunch",
    tags: ["Vegetarian", "High Protein"],
    description: "Spiced paneer, peppers and onions rolled in a warm paratha with mint chutney.",
    time: "30 min",
    prepTime: "15 min",
    cookTime: "15 min",
    servings: "4 rolls",
    difficulty: "Easy",
    cost: "About $15",
    ingredients: [
      { items: ["250 g paneer, cubed", "1 bell pepper, sliced", "1 red onion, sliced", "1 tbsp oil", "4 parathas"] },
      { heading: "Marinade", items: ["¼ cup yogurt", "1 tsp garam masala", "1 tsp Kashmiri chili powder", "½ tsp salt"] },
      { heading: "Mint chutney", items: ["½ cup mint", "½ cup cilantro", "1 green chili", "1 tbsp lemon juice"] },
    ],
    steps: [
      "Mix the marinade, add the paneer and coat well.",
      "Cook the onion and pepper in the oil for 3 min, add the paneer and cook 3–4 min more.",
      "Blend the chutney ingredients with a splash of water.",
      "Warm the parathas, spread with chutney, fill and roll up.",
    ],
    nutrition: [
      { label: "Calories", value: "380 kcal" },
      { label: "Protein", value: "18 g" },
      { label: "Carbs", value: "30 g" },
      { label: "Fat", value: "21 g" },
    ],
    nutritionNote: "Per roll.",
    storage: "Refrigerate the filling and chutney separately for up to 3 days.",
    benefits: ["Protein and calcium from paneer and yogurt"],
    source: "https://example.com/paneer-kathi-roll",
    image: "/landing/stir-fry.jpg",
  },
  {
    slug: "chickpea-salad",
    title: "Chickpea Chaat Salad",
    author: "Sample Contributor",
    category: "Lunch",
    tags: ["Vegetarian", "Vegan", "Dairy-Free", "Gluten-Free", "Under $10", "Quick", "Dorm Friendly"],
    description: "A tangy, no-cook chickpea salad with cucumber, onion and chaat masala.",
    time: "10 min",
    servings: "2",
    difficulty: "Easy",
    cost: "About $5",
    ingredients: [
      { items: ["1 (15 oz) can chickpeas, rinsed", "1 cucumber, diced", "½ red onion, diced", "1 tsp chaat masala", "Juice of 1 lemon", "Cilantro, to garnish"] },
    ],
    steps: ["Combine everything in a bowl.", "Toss, taste for salt and serve."],
    nutrition: [
      { label: "Calories", value: "220 kcal" },
      { label: "Protein", value: "10 g" },
      { label: "Fiber", value: "9 g" },
    ],
    storage: "Refrigerate for up to 2 days.",
    image: "/landing/vegetables.jpg",
  },
  {
    slug: "chana-masala",
    title: "Chana Masala",
    author: "Sample Contributor",
    submitted: "2025-07-03",
    category: "Dinner",
    tags: ["Vegetarian", "Vegan", "Dairy-Free"],
    description: "Chickpeas simmered in a tomato and onion masala. Serve over rice or with roti.",
    time: "30 min",
    prepTime: "10 min",
    cookTime: "20 min",
    servings: "4",
    difficulty: "Medium",
    cost: "About $12",
    ingredients: [
      { items: ["2 (15 oz) cans chickpeas, rinsed", "1 onion, chopped", "2 tomatoes, chopped", "1 tbsp ginger-garlic paste", "2 tsp chana masala", "2 tbsp oil"] },
    ],
    steps: [
      "Cook the onion in the oil until golden.",
      "Add the ginger-garlic paste, tomatoes and spices and cook until soft.",
      "Add the chickpeas and a splash of water and simmer for 10 min.",
    ],
    notes: ["Mash a few chickpeas against the side of the pan for a thicker gravy."],
    nutrition: [
      { label: "Calories", value: "280 kcal" },
      { label: "Protein", value: "11 g" },
      { label: "Fiber", value: "9 g" },
      { label: "Sodium", value: "350 mg" },
    ],
    storage: "Refrigerate for up to 3 days or freeze for 2 months.",
    benefits: ["Plant-based protein and fiber from chickpeas", "Anti-inflammatory ginger and garlic"],
    source: "Family recipe",
    image: "/landing/thali.jpg",
  },
  {
    slug: "tandoori-chicken-bowl",
    title: "Tandoori Chicken Bowl",
    author: "Sample Contributor",
    category: "Dinner",
    tags: ["Gluten-Free", "High Protein"],
    description: "Yogurt-marinated chicken over rice with a cucumber salad.",
    time: "40 min",
    prepTime: "20 min",
    cookTime: "20 min",
    servings: "2",
    difficulty: "Easy",
    ingredients: [
      { heading: "Chicken", items: ["300 g chicken breast", "½ cup yogurt", "1 tbsp tandoori masala"] },
      { heading: "To serve", items: ["1 cup cooked rice", "1 cucumber, diced", "Lemon wedges"] },
    ],
    steps: [
      "Marinate the chicken in the yogurt and tandoori masala for 20 min.",
      "Bake at 425°F for 18–20 min, until cooked through.",
      "Serve over rice with the cucumber and lemon.",
    ],
    nutrition: [
      { label: "Calories", value: "450 kcal" },
      { label: "Protein", value: "42 g" },
      { label: "Carbs", value: "40 g" },
      { label: "Fat", value: "9 g" },
    ],
    nutritionNote: "Per bowl.",
    storage: "Refrigerate for 3–4 days.",
  },
  {
    slug: "roasted-chana",
    title: "Roasted Chana",
    author: "Sample Contributor",
    category: "Snack",
    tags: ["Vegetarian", "Vegan", "Dairy-Free", "Gluten-Free", "Under $10"],
    description: "Crunchy oven-roasted chickpeas with chili and salt.",
    time: "30 min",
    difficulty: "Easy",
    cost: "About $2",
    ingredients: [{ items: ["1 (15 oz) can chickpeas, rinsed and dried", "1 tbsp oil", "½ tsp chili powder", "Salt"] }],
    steps: ["Toss the chickpeas with the oil and spices.", "Roast at 400°F for 25 min, shaking halfway."],
    storage: "Keep in an airtight jar for up to a week.",
  },
  {
    slug: "gajar-ka-halwa",
    title: "Gajar ka Halwa",
    author: "Sample Contributor",
    category: "Dessert",
    tags: ["Vegetarian"],
    description: "Grated carrots slowly cooked in milk with cardamom and nuts.",
    time: "45 min",
    prepTime: "10 min",
    cookTime: "35 min",
    servings: "4",
    difficulty: "Medium",
    ingredients: [{ items: ["500 g carrots, grated", "2 cups milk", "¼ cup sugar", "1 tbsp ghee", "¼ tsp cardamom", "2 tbsp chopped nuts"] }],
    steps: [
      "Simmer the carrots in the milk, stirring, until the milk is absorbed.",
      "Stir in the sugar and ghee and cook until thick.",
      "Add the cardamom and top with the nuts.",
    ],
    notes: ["Stir often near the end so the milk solids don't catch on the pan."],
    storage: "Refrigerate for up to 4 days.",
  },
  {
    slug: "masala-chai",
    title: "Masala Chai",
    author: "Sample Contributor",
    category: "Drink",
    tags: ["Vegetarian", "Gluten-Free", "Under $10", "Quick", "Dorm Friendly"],
    description: "Black tea simmered with milk, ginger and warm spices.",
    time: "10 min",
    servings: "2",
    difficulty: "Easy",
    cost: "About $1",
    ingredients: [{ items: ["1 cup water", "1 cup milk", "2 tsp black tea", "1-inch piece ginger, crushed", "2 cardamom pods", "Sugar, to taste"] }],
    steps: ["Boil the water with the ginger and cardamom.", "Add the tea and milk and simmer for 3 min.", "Sweeten, strain and serve."],
    source: "Family recipe",
    image: "/landing/chai.jpg",
  },
];

export const getRecipe = (slug: string) => recipes.find((r) => r.slug === slug);

import data from "@/content/recipes/recipes.json";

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

export const recipes = data as Recipe[];

export const getRecipe = (slug: string) => recipes.find((r) => r.slug === slug);

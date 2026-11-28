import Link from "next/link";
import { ClockIcon } from "@heroicons/react/20/solid";
import { recipes } from "@/app/_lib/recipes";
import RecipeFilter from "./RecipeFilter";

export default function RecipeIndex() {
  const items = recipes.map((recipe) => ({
    category: recipe.category,
    tags: recipe.tags,
    text: [recipe.title, ...recipe.tags, ...recipe.ingredients].join(" ").toLowerCase(),
    card: (
      <li key={recipe.slug}>
        <Link
          href={`/cookbook/${recipe.slug}`}
          className="group flex flex-col h-full gap-2 p-5 rounded-md bg-white/60 ring-1 ring-ccgarlic-dark hover:ring-ccspice focus-visible:ring-2 focus-visible:ring-ccspice outline-none transition-shadow"
        >
          <h4 className="font-display text-lg font-bold group-hover:text-ccspice group-focus-visible:text-ccspice transition-colors">
            {recipe.title}
          </h4>
          <p className="text-ccgarlic-light">{recipe.description}</p>
          <p className="flex items-center gap-1 text-sm text-ccgarlic-light">
            <ClockIcon className="size-4" aria-hidden="true" />
            {recipe.time}
          </p>
          <ul className="mt-auto pt-2 flex flex-wrap gap-1.5" aria-label="Tags">
            {recipe.tags.map((tag) => (
              <li key={tag} className="rounded-full px-2 py-0.5 text-xs bg-ccivory ring-1 ring-ccgarlic-dark">
                {tag}
              </li>
            ))}
          </ul>
        </Link>
      </li>
    ),
  }));

  return (
    <section id="recipes" aria-labelledby="recipes-title" className="w-full max-w-6xl mx-auto px-5 py-16 scroll-mt-28">
      <h2 id="recipes-title" className="text-4xl md:text-5xl font-bold">
        Recipes
      </h2>
      <RecipeFilter items={items} />
    </section>
  );
}

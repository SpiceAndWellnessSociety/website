import Image from "next/image";
import Link from "next/link";
import { ClockIcon } from "@heroicons/react/20/solid";
import { recipes } from "@/app/_lib/recipes";
import RecipeFilter from "./RecipeFilter";

export default function RecipeIndex() {
  const items = recipes.map((recipe) => ({
    category: recipe.category,
    tags: recipe.tags,
    text: [
      recipe.title,
      recipe.category,
      ...recipe.tags,
      ...recipe.ingredients.flatMap((s) => s.items),
    ]
      .join(" ")
      .toLowerCase(),
    card: (
      <li key={recipe.slug}>
        <Link
          href={`/cookbook/${recipe.slug}`}
          className="group flex flex-col h-full rounded-md overflow-hidden bg-white/60 ring-1 ring-ccgarlic-dark hover:ring-ccspice focus-visible:ring-2 focus-visible:ring-ccspice outline-none transition-shadow"
        >
          <div className="relative aspect-[4/3] bg-ccdark-tone">
            {recipe.image ? (
              <Image
                src={recipe.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 20rem, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              // photo-less recipes get the lattice so the grid stays even
              <div className="absolute inset-0 bg-ogee opacity-40" />
            )}
          </div>
          <div className="flex flex-col flex-1 gap-2 p-4">
            <h4 className="font-display text-lg font-bold leading-snug group-hover:text-ccspice group-focus-visible:text-ccspice transition-colors">
              {recipe.title}
            </h4>
            <p className="flex flex-wrap items-center gap-x-2 text-sm text-ccgarlic-light">
              <span>{recipe.author}</span>
              <span aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1">
                <ClockIcon className="size-4" aria-hidden="true" />
                {recipe.time}
              </span>
            </p>
            {recipe.tags.length > 0 && (
              <ul className="mt-auto pt-2 flex flex-wrap gap-1.5" aria-label="Tags">
                {recipe.tags.map((tag) => (
                  <li key={tag} className="rounded-full px-2 py-0.5 text-xs bg-ccivory ring-1 ring-ccgarlic-dark">
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Link>
      </li>
    ),
  }));

  return (
    <section
      id="recipes"
      aria-labelledby="recipes-title"
      className="w-full max-w-6xl mx-auto px-5 pt-16 pb-16 scroll-mt-28"
    >
      <h2 id="recipes-title" className="text-4xl md:text-5xl font-bold">
        Recipes
      </h2>
      <p className="mt-3 text-lg text-ccgarlic-light">
        Every recipe from the 2025 cookbook, submitted by SAWS members.
      </p>
      <RecipeFilter items={items} />
    </section>
  );
}

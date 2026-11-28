import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeftIcon } from "@heroicons/react/20/solid";
import { getRecipe, recipes } from "@/app/_lib/recipes";

export const ensureStatic = "navigation";

export function generateStaticParams() {
  return recipes.map(({ slug }) => ({ recipe: slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/cookbook/[recipe]">): Promise<Metadata> {
  const recipe = getRecipe((await params).recipe);
  if (!recipe) notFound();
  return {
    title: `${recipe.title} | SAWS Cookbook`,
    description: recipe.description,
  };
}

// params is read inside Suspense so the shared App Shell stays URL-independent
export default function Page({ params }: PageProps<"/cookbook/[recipe]">) {
  return (
    <main id="main" className="flex-1 w-full max-w-4xl mx-auto px-5 pt-32 pb-16">
      <Suspense>
        <Recipe params={params} />
      </Suspense>
    </main>
  );
}

async function Recipe({ params }: Pick<PageProps<"/cookbook/[recipe]">, "params">) {
  const recipe = getRecipe((await params).recipe);
  if (!recipe) notFound();

  return (
    <article>
      <Link
        href="/cookbook#recipes"
        className="inline-flex items-center gap-1 text-sm font-bold text-ccspice hover:underline underline-offset-2"
      >
        <ArrowLeftIcon className="size-4" aria-hidden="true" />
        All recipes
      </Link>
      <header className="mt-6 pb-8 border-b border-ccgarlic-dark">
        <p className="text-sm font-bold uppercase tracking-wide text-ccspice">{recipe.category}</p>
        <h1 className="mt-1 text-4xl md:text-5xl font-bold">{recipe.title}</h1>
        <p className="mt-2 text-ccgarlic-light">
          By {recipe.author} • {recipe.time}
        </p>
        <p className="mt-4 text-lg">{recipe.description}</p>
        <ul aria-label="Tags" className="mt-5 flex flex-wrap gap-2">
          {recipe.tags.map((tag) => (
            <li key={tag} className="rounded-full px-3 py-1 text-sm bg-white/60 ring-1 ring-ccgarlic-dark">
              {tag}
            </li>
          ))}
        </ul>
      </header>
      <div className="mt-10 grid gap-12 md:grid-cols-[2fr_3fr]">
        <section aria-labelledby="ingredients">
          <h2 id="ingredients" className="mb-4 text-2xl font-bold">
            Ingredients
          </h2>
          <ul className="list-disc pl-5 flex flex-col gap-2 marker:text-ccspice">
            {recipe.ingredients.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="steps">
          <h2 id="steps" className="mb-4 text-2xl font-bold">
            Steps
          </h2>
          <ol className="list-decimal pl-5 flex flex-col gap-4 marker:font-bold marker:text-ccspice">
            {recipe.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}

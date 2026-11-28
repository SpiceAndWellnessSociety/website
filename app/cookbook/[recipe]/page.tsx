import type { Metadata } from "next";
import Image from "next/image";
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
    authors: [{ name: recipe.author }],
    openGraph: {
      type: "article",
      title: recipe.title,
      description: recipe.description,
      url: `/cookbook/${recipe.slug}`,
      siteName: "Spice and Wellness Society",
      images: recipe.image,
    },
  };
}

// params is read inside Suspense so the shared App Shell stays URL-independent
export default function Page({ params }: PageProps<"/cookbook/[recipe]">) {
  return (
    <main id="main" className="flex-1 w-full max-w-5xl mx-auto px-5 pt-32 pb-16">
      <Suspense>
        <Recipe params={params} />
      </Suspense>
    </main>
  );
}

const heading = "mb-4 text-2xl font-bold";

async function Recipe({ params }: Pick<PageProps<"/cookbook/[recipe]">, "params">) {
  const recipe = getRecipe((await params).recipe);
  if (!recipe) notFound();

  const facts = [
    ["Serves", recipe.servings],
    ["Difficulty", recipe.difficulty],
    ["Cost", recipe.cost],
  ].filter(([, value]) => value);

  return (
    <article>
      <Link
        href="/cookbook#recipes"
        className="inline-flex items-center gap-1 text-sm font-bold text-ccspice hover:underline underline-offset-2"
      >
        <ArrowLeftIcon className="size-4" aria-hidden="true" />
        All recipes
      </Link>
      <header className="mt-6 pb-8 border-b border-ccgarlic-dark grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-ccspice">{recipe.category}</p>
          <h1 className="mt-1 text-4xl md:text-5xl font-bold">{recipe.title}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-2 text-sm">
            <span>{recipe.author}</span>
            <span aria-hidden="true">•</span>
            <span>{recipe.time}</span>
          </p>
          <p className="mt-4 text-lg">{recipe.description}</p>
          {recipe.tags.length > 0 && (
            <ul aria-label="Tags" className="mt-5 flex flex-wrap gap-2">
              {recipe.tags.map((tag) => (
                <li key={tag} className="rounded-full px-3 py-1 text-sm bg-white/60 ring-1 ring-ccgarlic-dark">
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>
        {recipe.image && (
          <div className="relative aspect-[4/3] rounded-md overflow-hidden bg-ccdark-tone">
            <Image
              src={recipe.image}
              alt={recipe.title}
              fill
              priority
              sizes="(min-width: 768px) 30rem, 100vw"
              className="object-cover"
            />
          </div>
        )}
        <dl className="md:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-4">
          {facts.map(([label, value]) => (
            <div key={label} className="rounded-md bg-white/60 ring-1 ring-ccgarlic-dark px-4 py-3">
              <dt className="text-xs uppercase tracking-wide text-ccgarlic-light">{label}</dt>
              <dd className="mt-0.5 font-bold">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="mt-10 grid gap-12 md:grid-cols-[2fr_3fr]">
        <section aria-labelledby="ingredients">
          <h2 id="ingredients" className={heading}>
            Ingredients
          </h2>
          {recipe.ingredients.map((section, i) => (
            <div key={i} className="mb-6">
              {section.heading && <h3 className="mb-2 text-lg font-bold">{section.heading}</h3>}
              <ul className="flex flex-col gap-2">
                {section.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ccspice" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
        <section aria-labelledby="steps">
          <h2 id="steps" className={heading}>
            Steps
          </h2>
          <ol className="flex flex-col gap-5">
            {recipe.steps.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="size-8 shrink-0 flex items-center justify-center rounded-full bg-ccspice text-ccivory text-sm font-bold"
                >
                  {i + 1}
                </span>
                <p className="pt-1">{step}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <div className="mt-12 pt-10 border-t border-ccgarlic-dark grid gap-10 md:grid-cols-2">
        {recipe.nutrition && (
          <section aria-labelledby="nutrition">
            <h2 id="nutrition" className={heading}>
              Nutrition
            </h2>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5">
              {recipe.nutrition.map(({ label, value }) => (
                <div key={label} className="contents">
                  <dt className="text-ccgarlic-light">{label}</dt>
                  <dd className="font-bold">{value}</dd>
                </div>
              ))}
            </dl>
            {recipe.nutritionNote && (
              <p className="mt-3 text-sm text-ccgarlic-light">{recipe.nutritionNote}</p>
            )}
          </section>
        )}
        <div className="flex flex-col gap-10">
          {recipe.benefits && (
            <section aria-labelledby="benefits">
              <h2 id="benefits" className={heading}>
                Health benefits
              </h2>
              <ul className="list-disc pl-5 flex flex-col gap-1.5 marker:text-ccleaf">
                {recipe.benefits.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </section>
          )}
          {recipe.storage && (
            <section aria-labelledby="storage">
              <h2 id="storage" className={heading}>
                Storage
              </h2>
              <p>{recipe.storage}</p>
            </section>
          )}
        </div>
      </div>

      {recipe.source && (
        <p className="mt-12 text-sm text-ccgarlic-light">
          Source:{" "}
          {recipe.source.startsWith("http") ? (
            <a
              href={recipe.source}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-ccspice break-all"
            >
              {new URL(recipe.source).hostname.replace(/^www\./, "")}
            </a>
          ) : (
            recipe.source
          )}
        </p>
      )}
    </article>
  );
}

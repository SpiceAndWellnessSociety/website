import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeftIcon } from "@heroicons/react/20/solid";
import { getRecipe, recipes } from "@/app/_lib/recipes";
import PrintButton from "@/app/_components/PrintButton";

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
    <main id="main" className="flex-1 w-full max-w-6xl mx-auto px-5 pt-32 pb-16 print:p-0">
      <Suspense>
        <Recipe params={params} />
      </Suspense>
    </main>
  );
}

// ruled, small-caps section heads, like a printed recipe card
const heading =
  "mb-5 print:mb-3 pt-3 break-after-avoid border-t-4 border-ccdark-tone font-sans text-sm font-bold uppercase tracking-widest";
const columns = "grid gap-x-12 gap-y-8 md:grid-cols-[2fr_3fr] print:block";

async function Recipe({ params }: Pick<PageProps<"/cookbook/[recipe]">, "params">) {
  const recipe = getRecipe((await params).recipe);
  if (!recipe) notFound();

  const facts = [
    ["Total time", recipe.time],
    ["Prep", recipe.prepTime],
    ["Cook", recipe.cookTime],
    ["Difficulty", recipe.difficulty],
    ["Cost", recipe.cost],
    ["Diet", recipe.tags.join(", ")],
  ].filter(([, value]) => value);

  return (
    <article className="print:text-black print:text-sm">
      <Link
        href="/cookbook#recipes"
        className="inline-flex items-center gap-1 text-sm font-bold text-ccspice hover:underline underline-offset-2 print:hidden"
      >
        <ArrowLeftIcon className="size-4" aria-hidden="true" />
        All recipes
      </Link>

      <header className={`mt-6 ${columns}`}>
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-ccspice print:text-black">
            {recipe.category}
          </p>
          <h1 className="mt-1 text-4xl md:text-5xl print:text-3xl font-bold">{recipe.title}</h1>
          <p className="mt-3 text-sm">By {recipe.author}</p>
          {recipe.submitted && (
            <p className="mt-1 text-xs text-ccgarlic-light">
              Submitted{" "}
              {new Date(recipe.submitted).toLocaleDateString("en-US", {
                dateStyle: "long",
                timeZone: "UTC",
              })}
            </p>
          )}
          <p className="mt-4 text-lg leading-relaxed print:text-base">{recipe.description}</p>
          <dl className="mt-6 text-sm divide-y divide-ccgarlic-dark border-y border-ccgarlic-dark print:mt-3 print:flex print:flex-wrap print:gap-x-6 print:gap-y-1 print:divide-y-0 print:border-0">
            {facts.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[7rem_1fr] gap-3 py-2 print:flex print:gap-1.5 print:py-0">
                <dt className="text-ccgarlic-light">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4">
            <PrintButton />
          </div>
        </div>
        {recipe.image && (
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-80 rounded-sm overflow-hidden bg-ccdark-tone print:hidden">
            <Image
              src={recipe.image}
              alt={recipe.title}
              fill
              priority
              sizes="(min-width: 1152px) 40rem, (min-width: 768px) 60vw, 100vw"
              className="object-cover"
            />
          </div>
        )}
      </header>

      <div className={`mt-12 print:mt-4 ${columns}`}>
        <section
          aria-labelledby="ingredients"
          className="md:sticky md:top-28 md:self-start md:max-h-[calc(100vh-8rem)] md:overflow-y-auto print:static print:max-h-none"
        >
          <h2 id="ingredients" className={heading}>
            Ingredients
          </h2>
          {recipe.servings && <p className="mb-4 text-sm font-bold">Yield: {recipe.servings}</p>}
          {recipe.ingredients.map((group, i) => (
            <div key={i} className="mb-6 print:mb-3">
              {group.heading && <h3 className="mb-2 font-sans text-base font-bold tracking-normal">{group.heading}</h3>}
              <ul className="flex flex-col gap-2.5 print:block print:columns-2">
                {group.items.map((item) => (
                  <li key={item} className="print:mb-1">
                    {/* native checkbox, so ticking off ingredients needs no client JS */}
                    <label className="flex gap-3 cursor-pointer has-checked:text-ccgarlic-light has-checked:line-through">
                      <input
                        type="checkbox"
                        className="mt-1 size-4 shrink-0 accent-ccspice print:hidden"
                      />
                      {item}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <div className="flex flex-col gap-12 print:gap-4 print:mt-4">
          <section aria-labelledby="preparation">
            <h2 id="preparation" className={heading}>
              Preparation
            </h2>
            <ol className="flex flex-col gap-6 print:gap-2">
              {recipe.steps.map((step, i) => (
                <li key={i} className="break-inside-avoid">
                  <h3 className="mb-1 font-sans text-base font-bold tracking-normal">Step {i + 1}</h3>
                  <p className="leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </section>

          {recipe.notes && (
            <section aria-labelledby="notes" className="break-inside-avoid">
              <h2 id="notes" className={heading}>
                Tips
              </h2>
              <ul className="list-disc pl-5 flex flex-col gap-2 marker:text-ccspice">
                {recipe.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </section>
          )}

          {recipe.storage && (
            <section aria-labelledby="storage" className="break-inside-avoid">
              <h2 id="storage" className={heading}>
                Storage
              </h2>
              <p>{recipe.storage}</p>
            </section>
          )}

          {(recipe.nutrition || recipe.benefits) && (
            <section aria-labelledby="nutrition" className="print:hidden">
              <h2 id="nutrition" className={heading}>
                Nutrition
              </h2>
              {recipe.nutrition && (
                <dl className="flex flex-wrap gap-x-8 gap-y-3">
                  {recipe.nutrition.map(({ label, value }) => (
                    <div key={label}>
                      <dt className="text-xs text-ccgarlic-light">{label}</dt>
                      <dd className="font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {recipe.nutritionNote && (
                <p className="mt-2 text-sm text-ccgarlic-light">{recipe.nutritionNote}</p>
              )}
              {recipe.benefits && (
                <ul className="mt-5 list-disc pl-5 flex flex-col gap-1.5 marker:text-ccleaf">
                  {recipe.benefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {recipe.source && (
            <p className="text-sm text-ccgarlic-light print:hidden">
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
        </div>
      </div>
    </article>
  );
}

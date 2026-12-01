import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getRecipe, recipes } from "@/app/_lib/recipes";
import RecipeActions from "@/app/_components/RecipeActions";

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
  "mb-5 print:mb-3 pt-3 break-after-avoid border-t border-ccdark-tone font-sans text-sm font-bold uppercase tracking-widest";
const columns = "grid gap-x-12 gap-y-8 md:grid-cols-[2fr_3fr] print:block";

async function Recipe({ params }: Pick<PageProps<"/cookbook/[recipe]">, "params">) {
  const recipe = getRecipe((await params).recipe);
  if (!recipe) notFound();

  const split = [recipe.prepTime && `${recipe.prepTime} prep`, recipe.cookTime && `${recipe.cookTime} cook`]
    .filter(Boolean)
    .join(" + ");
  const facts: [string, React.ReactNode][] = [
    [
      "Total time",
      <>
        {recipe.time}
        {split && <span className="block font-normal text-ccgarlic-light print:inline print:ml-1">({split})</span>}
      </>,
    ],
    ["Difficulty", recipe.difficulty],
    ...(recipe.cost ? [["Cost", recipe.cost] as [string, string]] : []),
    ...(recipe.tags.length ? [["Diet", recipe.tags.join(", ")] as [string, string]] : []),
  ];

  const intro = (
    <div>
      <h1 className="text-4xl md:text-5xl print:text-3xl font-bold">{recipe.title}</h1>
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
    </div>
  );

  const summary = (
    <div>
      <dl className="text-sm divide-y divide-ccgarlic-dark border-y border-ccgarlic-dark print:flex print:flex-wrap print:gap-x-6 print:gap-y-1 print:divide-y-0 print:border-0">
        {facts.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[7rem_1fr] gap-3 py-2 print:flex print:gap-1.5 print:py-0">
            <dt className="text-ccgarlic-light">{label}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4">
        <RecipeActions title={recipe.title} />
      </div>
    </div>
  );

  return (
    <article className="print:text-black print:text-sm">
      <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-sm print:hidden">
        <Link href="/cookbook#recipes" className="underline underline-offset-2 opacity-70 hover:opacity-100 transition-opacity">
          Cookbook
        </Link>
        <span aria-hidden="true" className="opacity-50">/</span>
        <Link
          href={`/cookbook#recipes-${recipe.category}`}
          className="underline underline-offset-2 opacity-70 hover:opacity-100 transition-opacity"
        >
          {recipe.category}
        </Link>
        <span aria-hidden="true" className="opacity-50">/</span>
        <Link
          href={`/cookbook/${recipe.slug}`}
          aria-current="page"
          className="truncate underline underline-offset-2 hover:text-ccspice transition-colors"
        >
          {recipe.title}
        </Link>
      </nav>

      {recipe.image ? (
        <header className={columns}>
          <div className="flex flex-col gap-6 print:gap-3">
            {intro}
            {summary}
          </div>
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
        </header>
      ) : (
        // without a photo the header is text-led: a wider intro over a full-width strip of facts
        <header>
          <div className="max-w-3xl">{intro}</div>
          <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-8 py-5 border-y border-ccgarlic-dark print:mt-3 print:py-0 print:border-0">
            <dl className="flex-1 flex flex-wrap gap-x-10 gap-y-4 text-sm print:gap-x-6 print:gap-y-1">
              {facts.map(([label, value]) => (
                <div key={label} className="print:flex print:gap-1.5">
                  <dt className="text-xs uppercase tracking-wider text-ccgarlic-light print:text-sm print:normal-case print:tracking-normal">
                    {label}
                  </dt>
                  <dd className="mt-1 font-semibold print:mt-0">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="shrink-0">
              <RecipeActions title={recipe.title} />
            </div>
          </div>
        </header>
      )}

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
                <li key={i} className="flex gap-4 break-inside-avoid">
                  <span
                    aria-hidden="true"
                    className="size-8 shrink-0 flex items-center justify-center rounded-full bg-ccspice text-ccivory text-sm font-bold print:size-6 print:bg-transparent print:text-black print:border print:border-black"
                  >
                    {i + 1}
                  </span>
                  <p className="pt-1 leading-relaxed print:pt-0">{step}</p>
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

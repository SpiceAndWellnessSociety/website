"use client";

import { useState } from "react";
import { categories, tags } from "@/app/_lib/recipes";
import { cn } from "@/app/_lib/util";
import SearchBar from "./SearchBar";

const headings = {
  Breakfast: "Breakfast",
  Lunch: "Lunch",
  Dinner: "Dinner",
  Snack: "Snacks",
  Dessert: "Desserts",
  Drink: "Drinks",
};

export default function RecipeFilter({
  items,
}: {
  items: { category: string; tags: string[]; text: string; card: React.ReactNode }[];
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string[]>([]);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = items.filter(
    (item) =>
      words.every((w) => item.text.includes(w)) && active.every((t) => item.tags.includes(t)),
  );

  const toggle = (tag: string) =>
    setActive((a) => (a.includes(tag) ? a.filter((t) => t !== tag) : [...a, tag]));

  return (
    <>
      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="md:w-80 md:order-last shrink-0">
          <SearchBar
            placeholder="Search recipes or ingredients..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <ul aria-label="Filter by tag" className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag}>
              <button
                type="button"
                aria-pressed={active.includes(tag)}
                onClick={() => toggle(tag)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm ring-1 outline-none focus-visible:ring-2 focus-visible:ring-ccspice transition-colors",
                  active.includes(tag)
                    ? "bg-ccspice text-ccivory ring-ccspice"
                    : "bg-white/60 ring-ccgarlic-dark hover:ring-ccspice",
                )}
              >
                {tag}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <p aria-live="polite" className="mt-6 text-sm text-ccgarlic-light">
        {shown.length === items.length
          ? `${items.length} recipes`
          : `${shown.length} of ${items.length} recipes`}
        {shown.length < items.length && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActive([]);
            }}
            className="ml-3 font-bold text-ccspice underline underline-offset-2"
          >
            Clear filters
          </button>
        )}
      </p>
      {categories.map((category) => {
        const group = shown.filter((item) => item.category === category);
        if (!group.length) return null;
        return (
          <section key={category} aria-labelledby={`recipes-${category}`} className="mt-10">
            <h3
              id={`recipes-${category}`}
              className="scroll-mt-36 mb-4 pb-2 flex items-baseline gap-3 border-b border-ccgarlic-dark text-2xl font-bold"
            >
              {headings[category]}
              <span className="font-sans text-sm font-normal tracking-normal text-ccgarlic-light">
                {group.length}
              </span>
            </h3>
            <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {group.map((item) => item.card)}
            </ul>
          </section>
        );
      })}
    </>
  );
}

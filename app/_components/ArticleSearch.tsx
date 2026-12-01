"use client";

import { useSearchParams } from "next/navigation";
import Pagination from "@/app/_components/Pagination";
import { SnippetContext } from "@/app/_components/Snippet";

// fields in rank order: title, then blurb/author/headings, then body
export type SearchEntry = { slug: string; fields: [string, string, string] };

export default function ArticleSearch({
  entries,
  children,
  perPage,
  className,
}: {
  entries: SearchEntry[];
  children: React.ReactNode[];
  perPage: number;
  className?: string;
}) {
  const query = useSearchParams().get("q")?.trim() ?? "";
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const snippets: Record<string, React.ReactNode> = {};

  const results = !words.length
    ? children
    : entries
        .map(({ slug, fields }, i) => {
          const lower = fields.map((f) => f.toLowerCase());
          const tiers = words.map((w) => lower.findIndex((f) => f.includes(w)));
          if (tiers.includes(-1)) return null;
          if (tiers.every((t) => t === 2)) snippets[slug] = snippet(fields[2], words);
          return { card: children[i], rank: tiers.reduce((a, b) => a + b) };
        })
        .filter((r) => r !== null)
        // stable sort keeps newest first within a rank
        .sort((a, b) => a.rank - b.rank)
        .map((r) => r.card);

  return results.length ? (
    <SnippetContext value={snippets}>
      <Pagination perPage={perPage} className={className}>
        {results}
      </Pagination>
    </SnippetContext>
  ) : (
    <p className="py-16 text-center text-ccgarlic-light">
      No articles match &ldquo;{query}&rdquo;.
    </p>
  );
}

function snippet(body: string, words: string[]) {
  const lower = body.toLowerCase();
  const phrase = words.join(" ");
  // center on and highlight the whole phrase when it appears, otherwise each word
  const terms = lower.includes(phrase) ? [phrase] : [...words].sort((a, b) => b.length - a.length);
  const at = lower.indexOf(terms[0] === phrase ? phrase : words[0]);
  const start = lower.lastIndexOf(" ", at - 60) + 1;
  const end = lower.indexOf(" ", at + 100);
  const text = `${start ? "…" : ""}${body.slice(start, end < 0 ? undefined : end)}${end < 0 ? "" : "…"}`;
  const pattern = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return text.split(pattern).map((part, i) =>
    i % 2 ? (
      <mark key={i} className="rounded-sm bg-ccspice/20 text-ccdark-tone">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

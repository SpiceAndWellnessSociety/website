"use client";

import { createContext, use } from "react";

export const SnippetContext = createContext<Record<string, React.ReactNode>>({});

export default function Snippet({ slug }: { slug: string }) {
  const snippet = use(SnippetContext)[slug];
  return snippet && <p className="mt-2 text-sm text-ccgarlic-light">{snippet}</p>;
}

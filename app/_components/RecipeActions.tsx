"use client";

import { useState } from "react";
import { PaperAirplaneIcon, PrinterIcon } from "@heroicons/react/20/solid";

const btn =
  "inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-semibold ring-1 ring-ccgarlic-dark hover:bg-ccdark-tone hover:text-ccivory hover:ring-ccdark-tone transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ccspice";

export default function RecipeActions({ title }: { title: string }) {
  const [label, setLabel] = useState("Share");

  const share = async () => {
    const url = location.href;
    // phones get the native share sheet; desktops without one get the link copied
    if (navigator.share) return navigator.share({ title, url }).catch(() => {});
    const copied = await navigator.clipboard.writeText(url).then(
      () => true,
      () => false,
    );
    setLabel(copied ? "Link copied" : "Couldn't copy link");
    setTimeout(() => setLabel("Share"), 2000);
  };

  return (
    <div className="flex flex-wrap gap-2 print:hidden">
      <button type="button" onClick={() => window.print()} className={btn}>
        <PrinterIcon className="size-4" aria-hidden="true" />
        Print
      </button>
      <button type="button" onClick={share} className={btn}>
        <PaperAirplaneIcon className="size-4" aria-hidden="true" />
        <span aria-live="polite">{label}</span>
      </button>
    </div>
  );
}

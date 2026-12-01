"use client";

import { PrinterIcon } from "@heroicons/react/20/solid";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-semibold ring-1 ring-ccgarlic-dark hover:bg-ccdark-tone hover:text-ccivory hover:ring-ccdark-tone transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ccspice print:hidden"
    >
      <PrinterIcon className="size-4" aria-hidden="true" />
      Print recipe
    </button>
  );
}

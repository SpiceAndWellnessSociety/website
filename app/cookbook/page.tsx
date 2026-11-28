import type { Metadata } from "next";
import { ArrowDownTrayIcon } from "@heroicons/react/20/solid";
import Flipbook from "../_components/Flipbook";

export const metadata: Metadata = {
  title: "Cookbook | SAWS",
};

export default function Cookbook() {
  return (
    <main id="main" tabIndex={-1} className="flex-1 w-full overflow-x-clip outline-none pt-26">
      {/* starts below the fixed nav, leaving room for the toran above it */}
      <section aria-labelledby="cookbook-title" className="relative bg-ccdark-tone text-ccivory py-5">
        <div aria-hidden="true" className="absolute inset-x-0 bottom-full h-[22px] bg-toran -scale-y-100" />
        <div aria-hidden="true" className="absolute inset-x-0 top-full h-[22px] bg-toran" />
        <div className="max-w-[1800px] mx-auto px-3 md:px-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <h1 id="cookbook-title" className="text-3xl md:text-4xl font-extrabold leading-tight">
              Cookbook{" "}
              <span className="font-sans text-base md:text-lg font-normal tracking-normal text-ccgarlic-dark">
                Edition I: Spring 2025
              </span>
            </h1>
            <a
              href="https://drive.google.com/file/d/1SM0jxP9--MzBNRgPkKdXUt7hucmeCyyK/view"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-semibold border border-ccivory/40 hover:bg-ccivory hover:text-ccdark-tone transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ccivory"
            >
              <ArrowDownTrayIcon className="size-4" aria-hidden="true" />
              Download PDF
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
          <Flipbook dir="/cookbook/2025" pages={28} />
        </div>
      </section>
    </main>
  );
}

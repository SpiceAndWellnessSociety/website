import type { Metadata } from "next";
import { ArrowDownTrayIcon } from "@heroicons/react/20/solid";
import Flipbook from "../_components/Flipbook";

export const metadata: Metadata = {
  title: "Cookbook | SAWS",
};

export default function Cookbook() {
  return (
    <main id="main" tabIndex={-1} className="flex-1 w-full overflow-x-clip outline-none">
      <section aria-labelledby="cookbook-title" className="relative bg-ccdark-tone text-ccivory pt-28 md:pt-32 pb-14 md:pb-20">
        <div aria-hidden="true" className="absolute inset-x-0 top-full h-[22px] bg-toran" />
        <div className="max-w-screen-xl mx-auto px-5 xl:px-10 flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h1 id="cookbook-title" className="text-4xl md:text-6xl font-extrabold leading-tight">
                Cookbook
              </h1>
              <p className="text-lg text-ccgarlic-dark">Edition I: Spring 2025</p>
            </div>
            <a
              href="https://drive.google.com/file/d/1SM0jxP9--MzBNRgPkKdXUt7hucmeCyyK/view"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md px-4 py-2.5 font-semibold border border-ccivory/40 hover:bg-ccivory hover:text-ccdark-tone transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ccivory"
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

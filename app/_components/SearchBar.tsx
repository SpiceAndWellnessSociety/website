import { Suspense } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/20/solid";
import SearchInput from "@/app/_components/SearchInput";

export default function SearchBar({ placeholder }: { placeholder: string }) {
  const input = {
    type: "search",
    name: "q",
    "aria-label": placeholder,
    placeholder,
    className: "w-full bg-transparent outline-none placeholder:text-ccgarlic-light",
  };
  return (
    <div
      role="search"
      className="flex items-center gap-2 px-4 h-11 rounded-xl bg-white/60 ring-1 ring-ccgarlic-dark focus-within:ring-2 focus-within:ring-ccspice transition-shadow"
    >
      <MagnifyingGlassIcon className="size-5 shrink-0 text-ccgarlic-light" aria-hidden="true" />
      {/* search params only exist in the browser, so the static HTML gets an empty input */}
      <Suspense fallback={<input {...input} />}>
        <SearchInput {...input} />
      </Suspense>
    </div>
  );
}

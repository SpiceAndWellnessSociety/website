"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import SearchBar from "@/app/_components/SearchBar";

export default function SearchInput({ placeholder }: { placeholder: string }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // don't pull the user back here if they navigate away mid-debounce
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <SearchBar
      placeholder={placeholder}
      defaultValue={searchParams.get("q") ?? ""}
      onChange={(e) => {
        const q = e.target.value.trim();
        clearTimeout(timer.current);
        timer.current = setTimeout(() => {
          const params = new URLSearchParams(searchParams);
          params.delete("p");
          if (q) params.set("q", q);
          else params.delete("q");
          router.replace(params.size ? `${pathname}?${params}` : pathname, { scroll: false });
        }, 300);
      }}
    />
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

const wideQuery = "(min-width: 768px)";
const easing = "cubic-bezier(.645,.045,.355,1)";

const pageUrl = (dir: string, n: number) => `${dir}/${String(n).padStart(2, "0")}.webp`;

type Turn = { to: number; from: number; end: number };

function useWide() {
  return useSyncExternalStore(
    (onChange) => {
      const media = matchMedia(wideQuery);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => matchMedia(wideQuery).matches,
    () => true,
  );
}

function Page({ url, n, side, className = "", children }: {
  url: string;
  n: number;
  side?: "left" | "right";
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`absolute inset-y-0 overflow-hidden ${className}`}>
      <Image src={url} alt={`Page ${n}`} fill unoptimized className="object-cover" />
      {/* shadow along the spine */}
      {side && (
        <div
          className={`absolute inset-0 from-black/25 to-transparent to-12% ${side === "left" ? "bg-linear-to-l" : "bg-linear-to-r"}`}
        />
      )}
      {children}
    </div>
  );
}

export default function Flipbook({ dir, pages }: { dir: string; pages: number }) {
  const src = (n: number) => pageUrl(dir, n);
  const wide = useWide();
  const [page, setPage] = useState(1);
  const [turn, setTurn] = useState<Turn | null>(null);
  const leaf = useRef<HTMLDivElement>(null);
  const touchX = useRef(0);

  const left = page - (page % 2);
  const canPrev = wide ? left > 0 : page > 1;
  const canNext = wide ? left + 2 <= pages : page < pages;

  function flip(dir: 1 | -1) {
    if (turn || !(dir > 0 ? canNext : canPrev)) return;
    const to = wide ? Math.max(1, left + 2 * dir) : page + dir;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setPage(to);
    setTurn({ to, from: !wide && dir < 0 ? -180 : 0, end: wide && dir < 0 ? 180 : dir > 0 ? -180 : 0 });
  }

  useEffect(() => {
    if (!turn || !leaf.current) return;
    const opts = { duration: 800, easing, fill: "forwards" as const };
    const anim = leaf.current.animate(
      [{ transform: `rotateY(${turn.from}deg)` }, { transform: `rotateY(${turn.end}deg)` }],
      opts,
    );
    leaf.current.querySelectorAll("[data-shade]").forEach((el) =>
      el.animate([{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }], opts),
    );
    anim.onfinish = () => {
      setPage(turn.to);
      setTurn(null);
    };
    return () => anim.cancel();
  }, [turn]);

  useEffect(() => {
    for (let n = page - 3; n <= page + 4; n++) if (n >= 1 && n <= pages) new window.Image().src = pageUrl(dir, n);
  }, [page, pages, dir]);

  // What sits under the turning leaf, and what the leaf shows front and back
  let under = wide ? [left, left + 1] : [page];
  let faces: number[] = [];
  if (turn) {
    const toLeft = turn.to - (turn.to % 2);
    if (!wide) [under, faces] = [[Math.max(page, turn.to)], [Math.min(page, turn.to)]];
    else if (turn.to > page) [under, faces] = [[left, toLeft + 1], [left + 1, toLeft]];
    else [under, faces] = [[toLeft, left + 1], [left, toLeft + 1]];
  }
  const back = wide && turn && turn.to < page;
  const valid = (n: number) => n >= 1 && n <= pages;
  // The counter and centering follow the page being turned to, not the one being left
  const dest = turn ? turn.to : page;
  const target = dest - (dest % 2);
  const shown = (wide ? [target, target + 1] : [dest]).filter(valid);
  // Center the book when only the cover or back page shows
  const shift = !wide ? "" : target < 1 ? "-translate-x-1/4" : target + 1 > pages ? "translate-x-1/4" : "";

  const arrow =
    "absolute top-1/2 z-10 -translate-y-1/2 grid place-items-center w-8 h-16 rounded-full text-ccivory bg-ccdark-tone/70 hover:bg-ccdark-tone shadow-md disabled:opacity-0 transition cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ccivory";

  return (
    <div
      role="region"
      aria-roledescription="flipbook"
      aria-label="Cookbook pages"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") flip(1);
        if (e.key === "ArrowLeft") flip(-1);
      }}
      className="flex flex-col items-center gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ccivory/50"
    >
      <div
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) flip(dx < 0 ? 1 : -1);
        }}
        className={`relative w-full perspective-[2500px] transition-transform duration-700 ${shift} ${
          wide
            ? "aspect-[1224/792] max-w-[calc((100svh_-_13rem)*1.545)]"
            : "aspect-[612/792] max-w-[calc((100svh_-_15rem)*0.773)]"
        }`}
      >
        {wide ? (
          <>
            {valid(under[0]) && <Page url={src(under[0])} n={under[0]} side="left" className="left-0 w-1/2 shadow-2xl" />}
            {valid(under[1]) && <Page url={src(under[1])} n={under[1]} side="right" className="left-1/2 w-1/2 shadow-2xl" />}
          </>
        ) : (
          <Page url={src(under[0])} n={under[0]} className="inset-x-0 shadow-2xl" />
        )}
        {turn && (
          <div
            ref={leaf}
            style={{ transform: `rotateY(${turn.from}deg)` }}
            className={`absolute inset-y-0 transform-3d ${
              !wide ? "inset-x-0 origin-left" : back ? "left-0 w-1/2 origin-right" : "left-1/2 w-1/2 origin-left"
            }`}
          >
            <Page url={src(faces[0])} n={faces[0]} side={wide ? (back ? "left" : "right") : undefined} className="inset-x-0 backface-hidden">
              <div data-shade className={`absolute inset-0 opacity-0 from-black/40 to-transparent ${back ? "bg-linear-to-r" : "bg-linear-to-l"}`} />
            </Page>
            {wide && (
              <Page url={src(faces[1])} n={faces[1]} side={back ? "right" : "left"} className="inset-x-0 backface-hidden rotate-y-180">
                <div data-shade className={`absolute inset-0 opacity-0 from-black/40 to-transparent ${back ? "bg-linear-to-l" : "bg-linear-to-r"}`} />
              </Page>
            )}
          </div>
        )}
        <button
          type="button"
          onClick={() => flip(-1)}
          disabled={!canPrev}
          aria-label="Previous page"
          className={`${arrow} left-1 md:left-0 md:-translate-x-1/2`}
        >
          <ChevronLeftIcon className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => flip(1)}
          disabled={!canNext}
          aria-label="Next page"
          className={`${arrow} right-1 md:right-0 md:translate-x-1/2`}
        >
          <ChevronRightIcon className="size-5" aria-hidden="true" />
        </button>
      </div>
      <p aria-live="polite" className="text-sm text-ccgarlic-dark tabular-nums">
        Page {shown.join("–")} of {pages}
      </p>
    </div>
  );
}

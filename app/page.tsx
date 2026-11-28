import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/20/solid";
import Partnerships from "./_components/Partnerships";
import Team from "./_components/Team";
import { Socials } from "./_components/Navbar";
import { Mandala } from "./_components/Ornaments";
// Photos from Unsplash (free under the Unsplash License), resized and recompressed:
// banana-leaf-meal: unsplash.com/photos/yCIcDyKm440, Saktheeswaran Govindarajan
// spice-market: unsplash.com/photos/2TBqJwt6wDY, Jack Sparrow
// vegetables: unsplash.com/photos/i8WCZpehUIs, Urja Bhatt
// stir-fry: unsplash.com/photos/APDMfLHZiRA, Kevin McCutcheon
// dosa: unsplash.com/photos/5oF7d_hPJG4, Paul
// chai: unsplash.com/photos/gXYwwTQ_tZw, Ajoy Das
// thali: unsplash.com/photos/4pT9e68P_mU, Zoshua Colah
import bananaLeafMeal from "@/public/landing/banana-leaf-meal.jpg";
import spiceMarket from "@/public/landing/spice-market.jpg";
import vegetables from "@/public/landing/vegetables.jpg";
import stirFry from "@/public/landing/stir-fry.jpg";
import dosa from "@/public/landing/dosa.jpg";
import chai from "@/public/landing/chai.jpg";
import thali from "@/public/landing/thali.jpg";

const instagram = Socials[0];

const focus =
  "outline-none focus-visible:ring-2 focus-visible:ring-cccarrot focus-visible:ring-offset-4 focus-visible:ring-offset-ccivory";
const button = `inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 font-semibold transition-colors ${focus}`;
const onDark =
  "underline underline-offset-2 text-ccivory hover:no-underline rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ccivory";
const h2 = "text-4xl md:text-5xl font-bold leading-tight text-balance";

// Spans lay the tiles out as a mosaic on wider screens: 4+2, 2+4, 3+3
const work = [
  {
    title: "Education & awareness",
    body: "Campaigns on why heart disease hits South Asian families harder, and what helps.",
    src: spiceMarket,
    alt: "Bowls of ground spices heaped high at a market stall",
    span: "md:col-span-4",
  },
  {
    title: "Free heart screenings",
    body: "So students and neighbors can know their numbers early.",
    src: vegetables,
    alt: "Fresh green chilies, ginger, and peppers in bowls at a market",
    span: "md:col-span-2",
  },
  {
    title: "Cooking demos",
    body: "Everyday spices and staples, turned into heart-healthy meals.",
    src: stirFry,
    alt: "Hands stirring vegetables in a skillet with a wooden spatula",
    span: "md:col-span-2",
  },
  {
    title: "Recipe creation",
    body: "Lighter takes on the dishes we grew up with, written up for our cookbook.",
    src: dosa,
    alt: "A crisp dosa served with sambar and bowls of chutney",
    span: "md:col-span-4",
  },
  {
    title: "Wellness",
    body: "Care for the mind as well as the heart, drawing on yoga and meditation.",
    src: chai,
    alt: "Chai being poured into small clay cups",
    span: "md:col-span-3",
  },
  {
    title: "Myths & traditions",
    body: "Clearing up food myths while keeping the traditions behind them.",
    src: thali,
    alt: "A vegetarian Tamil thali with rice and small bowls of curries",
    span: "md:col-span-3",
  },
];

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="flex-1 w-full overflow-x-clip outline-none">
      <section
        aria-labelledby="hero-title"
        className="max-w-screen-xl mx-auto px-5 xl:px-10 pt-32 md:pt-40 pb-20 md:pb-28 grid lg:grid-cols-[1.1fr_1fr] items-center gap-10 lg:gap-16"
      >
        <div className="flex flex-col items-start gap-6">
          <h1 id="hero-title" className="text-5xl md:text-7xl font-extrabold leading-[1.05] text-balance">
            <span className="block">Heart health,</span> rooted in tradition.
          </h1>
          <p className="max-w-xl text-lg md:text-xl leading-relaxed text-ccgarlic-light">
            We&apos;re UNC Chapel Hill students fighting heart disease in the
            South Asian community with free screenings, cooking demos, and the
            recipes we grew up with.
          </p>
          <div className="grid w-full md:flex md:w-auto gap-3">
            <Link href="/cookbook" className={`${button} bg-cccarrot text-ccivory hover:bg-ccdark-tone`}>
              Explore recipes
              <ArrowRightIcon className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/articles"
              className={`${button} border border-ccdark-tone/40 hover:border-ccdark-tone hover:bg-ccdark-tone hover:text-ccivory`}
            >
              Read articles
            </Link>
          </div>
        </div>
        <Image
          src={bananaLeafMeal}
          alt="A South Indian meal served on a banana leaf: rice, papad, sambar, and vegetable sides"
          loading="eager"
          fetchPriority="high"
          placeholder="blur"
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="-order-1 lg:order-none w-full aspect-[4/3] md:aspect-[16/9] lg:aspect-square rounded-md object-cover"
        />
      </section>

      <section
        id="about"
        aria-labelledby="about-title"
        className="relative scroll-mt-16 bg-ccdark-tone text-ccivory py-20 md:py-28"
      >
        <div aria-hidden="true" className="absolute inset-x-0 bottom-full h-[22px] bg-toran -scale-y-100" />
        <div aria-hidden="true" className="absolute inset-x-0 top-full h-[22px] bg-toran" />
        <div className="reveal max-w-screen-lg mx-auto px-5 flex flex-col md:flex-row items-center gap-10 md:gap-14">
          <div className="relative shrink-0 size-48 md:size-60 grid place-items-center">
            <Mandala className="absolute inset-0 size-full text-ccginger" />
            <p className="relative grid place-items-center size-24 rounded-full bg-ccdark-tone font-display text-5xl font-bold tabular-nums [text-box:trim-both_cap_alphabetic]">
              4&times;
            </p>
          </div>
          <div className="flex flex-col items-start gap-5">
            <h2 id="about-title" className={h2}>
              South Asians face four times the risk of heart disease.
            </h2>
            <p className="text-lg leading-relaxed text-ccgarlic-dark">
              That&apos;s according to{" "}
              <a
                href="https://stanfordhealthcare.org/medical-clinics/stanford-south-asian-translational-heart-initiative/conditions.html"
                target="_blank"
                rel="noopener noreferrer"
                className={onDark}
              >
                Stanford Health Care
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              , and one in four heart attacks in our community comes before
              age 40 (
              <a
                href="https://www.southasianheartcenter.org/"
                target="_blank"
                rel="noopener noreferrer"
                className={onDark}
              >
                South Asian Heart Center
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              ).
            </p>
            <p className="text-lg leading-relaxed text-ccgarlic-dark">
              SAWS is a student-led club at UNC that meets that risk where it
              lives: in our kitchens, our families, and the traditions we share.
              We teach the science, run free screenings, and cook with the
              spices that have kept our families healthy for centuries.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
              <Link
                href="/articles/curry-carbs-and-cholesterol-rethinking-tradition-in-todays-society"
                className={`${button} bg-ccivory text-ccdark-tone hover:bg-ccgarlic-dark focus-visible:ring-ccivory focus-visible:ring-offset-ccdark-tone`}
              >
                Why is the risk higher?
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/articles/about-us" className={`${onDark} font-semibold`}>
                Read more about us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="work-title"
        className="max-w-screen-xl mx-auto px-5 xl:px-10 pt-28 md:pt-36 pb-20 md:pb-28 flex flex-col gap-10"
      >
        <h2 id="work-title" className={h2}>
          What we do
        </h2>
        {/* swipeable row on phones, mosaic from md up */}
        <div role="region" aria-labelledby="work-title" tabIndex={0} className={`-mx-5 md:mx-0 rounded-md ${focus}`}>
          <ul className="flex md:grid md:grid-cols-6 md:auto-rows-[20rem] gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-px-5 px-5 md:px-0 pb-2 md:pb-0">
            {work.map(({ title, body, src, alt, span }) => (
              <li
                key={title}
                className={`reveal relative shrink-0 w-[80%] aspect-[4/5] md:w-auto md:aspect-auto snap-start overflow-hidden rounded-md ${span}`}
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 768px) 60vw, 80vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-ccdark-tone via-ccdark-tone/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 flex flex-col gap-1 text-ccivory">
                  <h3 className="text-2xl md:text-3xl font-bold">{title}</h3>
                  <p className="max-w-sm leading-relaxed text-ccivory/90">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="join-title" className="relative isolate py-20 md:py-28 border-y border-ccgarlic-dark">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-henna opacity-25" />
        <div className="reveal max-w-2xl mx-auto px-5 flex flex-col items-center text-center gap-5">
          <h2 id="join-title" className={h2}>
            Come cook with us
          </h2>
          <p className="text-lg md:text-xl leading-relaxed text-ccgarlic-light">
            Screenings, cooking demos, and general meetings are announced on
            our Instagram first. Everyone is welcome, no experience needed.
          </p>
          <Link
            href={instagram.href}
            target={instagram.target}
            rel="noopener noreferrer"
            className={`${button} bg-cccarrot text-ccivory hover:bg-ccdark-tone`}
          >
            <instagram.Icon className="size-5" aria-hidden="true" />
            Check out our Instagram
            <span className="sr-only">(opens in a new tab)</span>
          </Link>
        </div>
      </section>

      <Team />
      <Partnerships />
    </main>
  );
}

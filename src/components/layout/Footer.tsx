
"use client";

import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";

const navigation = [
  { name: "The Collection", href: "/properties" },
  { name: "Our Philosophy", href: "/#about" },
  { name: "Destinations", href: "/#destinations" },
  { name: "Our Experts", href: "/#experts" },
  { name: "Private Consultation", href: "/#contact" },
];

const destinations = [
  "Palm Jumeirah",
  "Downtown Dubai",
  "Dubai Marina",
  "Emirates Hills",
];

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t
    border-white/10 bg-onyx px-6 pb-8 pt-20
    text-ivory md:px-12 lg:px-20">

      <div className="mx-auto max-w-[1500px]">

        <div className="grid gap-14 pb-20
        md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">

          <div>
            <p className="mb-6 text-[10px] uppercase
            tracking-[0.3em] text-champagne">
              AUREL · Dubai
            </p>

            <h2 className="text-5xl leading-none md:text-6xl">
              Beyond
              <br />
              <span className="italic">ordinary.</span>
            </h2>

            <p className="mt-6 max-w-xs text-sm
            leading-7 text-white/45">
              A considered approach to extraordinary living.
              Exceptional residences, thoughtfully curated.
            </p>

            <Link
              href="/#contact"
              className="mt-8 inline-flex items-center gap-4
              border-b border-champagne pb-3 text-[10px]
              uppercase tracking-widest"
            >
              Begin Your Journey
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div>
            <h3 className="mb-7 font-sans text-[10px]
            uppercase tracking-[0.25em] text-champagne">
              Explore AUREL
            </h3>

            <div className="flex flex-col gap-5">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group flex w-fit items-center
                  gap-2 text-sm text-white/60
                  transition-colors hover:text-ivory"
                >
                  {item.name}

                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-opacity
                    group-hover:opacity-100"
                  />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-7 font-sans text-[10px]
            uppercase tracking-[0.25em] text-champagne">
              Iconic Destinations
            </h3>

            <div className="flex flex-col gap-5">
              {destinations.map((destination) => (
                <Link
                  key={destination}
                  href={`/properties?location=${encodeURIComponent(
                    destination
                  )}`}
                  className="text-sm text-white/60
                  transition-colors hover:text-ivory"
                >
                  {destination}
                </Link>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                  ).matches
                    ? "instant"
                    : "smooth",
                })
              }
              className="mt-10 flex items-center gap-4
              text-[10px] uppercase tracking-widest"
            >
              <span className="flex h-10 w-10 items-center
              justify-center rounded-full border border-white/25
              transition-colors hover:bg-champagne hover:text-onyx">
                <ArrowUp size={18} />
              </span>

              Back to top
            </button>
          </div>
        </div>

        <div className="border-y border-white/15 py-8">
          <svg
            viewBox="0 0 1000 240"
            role="img"
            aria-label="AUREL"
            className="block w-full overflow-visible"
          >
            <text
              x="500"
              y="205"
              textAnchor="middle"
              textLength="970"
              lengthAdjust="spacingAndGlyphs"
              fontSize="260"
              fill="currentColor"
              className="font-display"
            >
              AUREL
            </text>
          </svg>

          <p className="mt-5 text-center text-[9px]
          uppercase tracking-[0.5em] text-champagne
          md:text-xs">
            Beyond Extraordinary
          </p>
        </div>

        <div className="flex flex-col justify-between
        gap-5 pt-8 text-[10px] tracking-wide
        text-white/40 md:flex-row">

          <p>
            © {new Date().getFullYear()} AUREL.
            A fictional real estate concept.
          </p>

          <p>
            Designed & Developed by{" "}
            <span className="text-ivory">
              BCON Technologies
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}

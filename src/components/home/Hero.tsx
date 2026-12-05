
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[100svh] items-center
    justify-center overflow-hidden bg-onyx text-white">

      {/* Cinematic background */}
      <div className="absolute inset-0 bg-[url('/images/hero.jpg')]
      bg-cover bg-center">
        {!reduceMotion && (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/images/hero.jpg"
            className="h-full w-full object-cover"
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
        )}
      </div>

      <div className="absolute inset-0 bg-black/35" />

      <div className="absolute inset-0 bg-gradient-to-b
      from-black/40 via-transparent to-black/60" />

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: reduceMotion ? 0 : 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0 : 1.4,
          delay: reduceMotion ? 0 : 2.2,
        }}
        className="relative z-10 mx-auto max-w-6xl px-6
        pb-24 pt-32 text-center"
      >
        <p className="mb-8 text-[10px] uppercase
        tracking-[0.35em] text-champagne md:text-xs">
          Dubai · United Arab Emirates
        </p>

        <h1 className="text-[clamp(3.5rem,8vw,8rem)]
        leading-[0.92] tracking-[-0.04em]">
          The Art of
          <br />
          <span className="italic">
            Extraordinary Living.
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-md text-sm
        leading-relaxed text-white/80 md:text-base">
          Exceptional properties. Uncompromising lifestyles.
          Discover a world beyond the ordinary.
        </p>

        <Link
          href="#properties"
          className="group mx-auto mt-10 inline-flex items-center
          gap-8 border border-white/60 px-7 py-4 text-[10px]
          uppercase tracking-[0.2em] transition-all duration-300
          hover:border-champagne hover:bg-champagne hover:text-onyx"
        >
          Explore Collection
          <ArrowUpRight
            size={17}
            className="transition-transform group-hover:-translate-y-1
            group-hover:translate-x-1"
          />
        </Link>
      </motion.div>

      {/* Bottom details */}
      <div className="absolute bottom-8 left-6 hidden
      text-[10px] uppercase tracking-[0.2em] text-white/70 md:block
      lg:left-20">
        Curated for the extraordinary
      </div>

      <Link
        href="#properties"
        aria-label="Scroll to properties"
        className="absolute bottom-7 left-1/2
        -translate-x-1/2 rounded-full border border-white/40 p-3"
      >
        <ArrowDown size={18} />
      </Link>

      <div className="absolute bottom-8 right-6 hidden
      text-[10px] tracking-[0.2em] text-white/70 md:block lg:right-20">
        01 — THE COLLECTION
      </div>
    </section>
  );
}

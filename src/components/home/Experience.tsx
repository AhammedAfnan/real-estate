
"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={ref}
      id="about"
      className="overflow-hidden bg-ivory px-6 py-24
      md:px-12 md:py-36 lg:px-20"
    >
      <div className="mx-auto grid max-w-[1500px]
      items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-28">

        <div className="relative aspect-[4/5] overflow-hidden">
          <motion.div
            style={{ y: reducedMotion ? 0 : y }}
            className="absolute -inset-y-[10%] inset-x-0"
          >
            <Image
              src="/images/experience.jpeg"
              alt="Refined architectural interiors"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />
          </motion.div>

          <div className="absolute bottom-0 left-0
          bg-ivory px-7 py-5">
            <p className="font-display text-3xl italic">
              Artfully curated.
            </p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: reducedMotion ? 0 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 1 }}
        >
          <p className="mb-8 text-[10px] uppercase
          tracking-[0.3em] text-[#806342]">
            02 / The AUREL Experience
          </p>

          <h2 className="text-[clamp(3.5rem,6vw,6.5rem)]
          leading-[0.95] tracking-tight">
            Beyond property.
            <br />
            <span className="italic">Beyond expectation.</span>
          </h2>

          <div className="my-9 h-px w-20 bg-champagne" />

          <p className="max-w-lg text-sm leading-[2] text-onyx/65">
            We believe a home is more than an address.
            It is an expression of who you are and the
            life you aspire to live.
          </p>

          <p className="mt-5 max-w-lg text-sm
          leading-[2] text-onyx/65">
            From architectural masterpieces to secluded
            waterfront residences, AUREL brings together
            exceptional spaces and extraordinary possibilities.
          </p>

          <Link
            href="#contact"
            className="group mt-10 inline-flex items-center
            gap-5 border-b border-onyx/40 pb-3 text-[10px]
            uppercase tracking-[0.2em]"
          >
            Experience AUREL
            <ArrowUpRight
              size={17}
              className="transition-transform
              group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

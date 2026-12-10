
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const destinations = [
  {
    name: "Palm Jumeirah",
    subtitle: "Waterfront living",
    image: "/images/palm-jumeirah.jpeg",
  },
  {
    name: "Downtown Dubai",
    subtitle: "Urban sophistication",
    image: "/images/downtown-dubai.jpeg",
  },
  {
    name: "Dubai Marina",
    subtitle: "Life by the water",
    image: "/images/dubai-marina.jpeg",
  },
  {
    name: "Emirates Hills",
    subtitle: "Private elegance",
    image: "/images/emirates-hills.jpeg",
  },
];

export default function Destinations() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="destinations"
      className="overflow-hidden bg-onyx px-6 py-24
      text-ivory md:px-12 md:py-32 lg:px-20"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-16 flex flex-col
        justify-between gap-8 lg:flex-row lg:items-end">

          <div>
            <p className="mb-6 text-[10px] uppercase
            tracking-[0.3em] text-champagne">
              03 / Iconic Destinations
            </p>

            <h2 className="text-5xl leading-none md:text-7xl">
              The world's most
              <br />
              <span className="italic">coveted addresses.</span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-white/50">
            Discover distinctive neighbourhoods,
            each offering its own interpretation
            of extraordinary living.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((destination, index) => (
            <motion.article
              key={destination.name}
              initial={{
                opacity: 0,
                y: reducedMotion ? 0 : 35,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reducedMotion ? 0 : 0.8,
                delay: reducedMotion ? 0 : index * 0.12,
              }}
            >
              <Link
                href={`/properties?location=${encodeURIComponent(
                  destination.name
                )}`}
                className="group relative block aspect-[3/5]
                overflow-hidden"
              >
                <Image
                  src={destination.image}
                  alt={destination.name}
                  fill
                  sizes="(max-width: 640px) 100vw,
                  (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform
                  duration-1000 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t
                from-black/85 via-black/10 to-black/5" />

                <span className="absolute left-6 top-6
                text-[10px] tracking-widest text-white/80">
                  0{index + 1}
                </span>

                <div className="absolute right-5 top-5
                flex h-11 w-11 items-center justify-center
                rounded-full border border-white/50
                transition-colors group-hover:border-champagne
                group-hover:bg-champagne group-hover:text-onyx">
                  <ArrowUpRight size={20} />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="mb-3 text-[9px] uppercase
                  tracking-[0.2em] text-white/70">
                    {destination.subtitle}
                  </p>

                  <h3 className="text-3xl xl:text-4xl">
                    {destination.name}
                  </h3>

                  <div className="mt-5 h-px w-8 bg-champagne
                  transition-all duration-500 group-hover:w-full" />
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

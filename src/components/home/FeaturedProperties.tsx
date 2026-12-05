
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, BedDouble, Bath, Maximize } from "lucide-react";

const properties = [
  {
    id: 1,
    name: "The Palm Residence",
    location: "Palm Jumeirah, Dubai",
    price: "AED 24,500,000",
    image: "/images/villa.jpg",
    beds: 6,
    baths: 7,
    area: "8,500",
    type: "Exclusive Villa",
  },
  {
    id: 2,
    name: "The Skyline Penthouse",
    location: "Downtown Dubai",
    price: "AED 18,900,000",
    image: "/images/penthouse.jpg",
    beds: 4,
    baths: 5,
    area: "5,200",
    type: "Luxury Penthouse",
  },
  {
    id: 3,
    name: "The Emerald Estate",
    location: "Emirates Hills, Dubai",
    price: "AED 32,000,000",
    image: "/images/residence.jpg",
    beds: 7,
    baths: 8,
    area: "12,000",
    type: "Private Estate",
  },
];

export default function FeaturedProperties() {
  return (
    <section
      id="properties"
      className="bg-ivory px-6 py-24 md:px-12 md:py-32 lg:px-20"
    >
      <div className="mx-auto max-w-[1500px]">

        <div className="mb-16 flex flex-col justify-between
        gap-8 md:flex-row md:items-end">

          <div>
            <p className="mb-6 text-[10px] uppercase
            tracking-[0.3em] text-[#806342]">
              01 / The Collection
            </p>

            <h2 className="text-5xl leading-none md:text-7xl">
              Exceptional Spaces.
              <br />
              <span className="italic">Extraordinary Lives.</span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-onyx/60">
            A carefully curated collection of exceptional
            residences in Dubai's most coveted destinations.
          </p>
        </div>

        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
          {properties.map((property, index) => (
            <motion.article
              key={property.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8 }}
              className={`group ${index === 1 ? "md:mt-24" : ""}`}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={property.image}
                  alt={property.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform
                  duration-1000 group-hover:scale-105"
                />

                <span className="absolute left-5 top-5 bg-ivory
                px-4 py-2 text-[9px] uppercase tracking-widest">
                  {property.type}
                </span>

                <Link
                  href="#contact"
                  aria-label={`Enquire about ${property.name}`}
                  className="absolute bottom-5 right-5
                  flex h-12 w-12 items-center justify-center
                  bg-ivory transition-colors hover:bg-champagne"
                >
                  <ArrowUpRight size={22} />
                </Link>
              </div>

              <div className="pt-6">
                <p className="text-[10px] uppercase
                tracking-[0.2em] text-onyx/50">
                  {property.location}
                </p>

                <h3 className="mt-2 text-4xl">
                  {property.name}
                </h3>

                <p className="mt-3 text-sm font-semibold">
                  {property.price}
                </p>

                <div className="mt-5 flex flex-wrap gap-5
                border-t border-onyx/10 pt-5 text-xs text-onyx/60">
                  <span className="flex items-center gap-2">
                    <BedDouble size={16} /> {property.beds} Beds
                  </span>

                  <span className="flex items-center gap-2">
                    <Bath size={16} /> {property.baths} Baths
                  </span>

                  <span className="flex items-center gap-2">
                    <Maximize size={16} /> {property.area} sqft
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-12 text-xs text-onyx/50">
          Concept collection. Properties and prices are illustrative.
        </p>
      </div>
    </section>
  );
}

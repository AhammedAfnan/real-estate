
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";

const locations = [
  "Palm Jumeirah",
  "Downtown Dubai",
  "Dubai Marina",
  "Emirates Hills",
];

const propertyTypes = [
  "Villa",
  "Penthouse",
  "Apartment",
  "Estate",
];

export default function PropertySearch() {
  const router = useRouter();

  const [purpose, setPurpose] = useState("buy");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [budget, setBudget] = useState("");

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const params = new URLSearchParams({ purpose });

    if (location) params.set("location", location);
    if (type) params.set("type", type);
    if (budget) params.set("budget", budget);

    router.push(`/properties?${params.toString()}`);
  };

  return (
    <section className="relative z-20 bg-ivory px-6 md:px-12 lg:px-20">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative mx-auto max-w-[1500px]
        border border-onyx/10 bg-ivory p-6
        md:-mt-12 md:p-10 lg:p-12"
      >
        <div className="mb-8 flex flex-wrap items-end
        justify-between gap-6">
          <div>
            <p className="mb-3 text-[10px] uppercase
            tracking-[0.3em] text-[#806342]">
              Discover your next address
            </p>

            <h2 className="text-4xl md:text-5xl">
              Find your <span className="italic">extraordinary.</span>
            </h2>
          </div>

          <div className="flex gap-8">
            {["buy", "rent"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setPurpose(item);
                  setBudget("");
                }}
                aria-pressed={purpose === item}
                className={`relative pb-3 text-xs uppercase
                tracking-[0.2em] transition-colors ${
                  purpose === item
                    ? "text-onyx"
                    : "text-onyx/40"
                }`}
              >
                {item}

                {purpose === item && (
                  <motion.span
                    layoutId="search-tab"
                    className="absolute inset-x-0 bottom-0
                    h-px bg-champagne"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSearch}
          className="grid gap-6 border-t border-onyx/10
          pt-8 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]"
        >
          <SearchField
            label="Location"
            value={location}
            onChange={setLocation}
            placeholder="All locations"
            options={locations.map((item) => ({
              label: item,
              value: item,
            }))}
          />

          <SearchField
            label="Property type"
            value={type}
            onChange={setType}
            placeholder="All properties"
            options={propertyTypes.map((item) => ({
              label: item,
              value: item,
            }))}
          />

          <SearchField
            label={purpose === "rent" ? "Annual budget" : "Budget"}
            value={budget}
            onChange={setBudget}
            placeholder="Any price"
            options={
              purpose === "buy"
                ? [
                    { label: "Under AED 5M", value: "0-5000000" },
                    { label: "AED 5M – 15M", value: "5000000-15000000" },
                    { label: "AED 15M+", value: "15000000-max" },
                  ]
                : [
                    { label: "Under AED 200K", value: "0-200000" },
                    { label: "AED 200K – 500K", value: "200000-500000" },
                    { label: "AED 500K+", value: "500000-max" },
                  ]
            }
          />

          <button
            type="submit"
            className="group flex min-h-16 items-center
            justify-center gap-6 bg-onyx px-7 text-[10px]
            uppercase tracking-[0.18em] text-ivory
            transition-colors duration-300
            hover:bg-champagne hover:text-onyx"
          >
            Discover Properties
            <ArrowUpRight
              size={18}
              className="transition-transform
              group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </button>
        </form>
      </motion.div>
    </section>
  );
}

type SearchFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  options: { label: string; value: string }[];
};

function SearchField({
  label,
  value,
  onChange,
  placeholder,
  options,
}: SearchFieldProps) {
  return (
    <label className="relative flex flex-col justify-center
    gap-2 border-b border-onyx/10 pb-3 lg:border-b-0
    lg:border-r lg:pr-6">
      <span className="text-[9px] uppercase
      tracking-[0.25em] text-[#806342]">
        {label}
      </span>

      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none bg-transparent
          pr-7 text-sm text-onyx outline-none"
        >
          <option value="">{placeholder}</option>

          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          size={15}
          className="pointer-events-none absolute right-0
          top-1/2 -translate-y-1/2 text-onyx/50"
        />
      </div>
    </label>
  );
}

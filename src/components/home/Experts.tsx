
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const experts = [
  {
    id: 1,
    name: "Alexander Reed",
    role: "Managing Director",
    specialty: "Exclusive Estates & Investments",
    image: "/images/agent-01.jpeg",
  },
  {
    id: 2,
    name: "Sophia Laurent",
    role: "Private Client Advisor",
    specialty: "Waterfront Residences",
    image: "/images/agent-02.jpeg",
  },
  {
    id: 3,
    name: "Omar Khalid",
    role: "Luxury Property Specialist",
    specialty: "Penthouses & Signature Villas",
    image: "/images/agent-03.jpeg",
  },
];

export default function Experts() {
  const reducedMotion = useReducedMotion();

  const selectAdvisor = (name: string) => {
    window.dispatchEvent(
      new CustomEvent("aurel:select-advisor", {
        detail: name,
      })
    );

    document.getElementById("contact")?.scrollIntoView({
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  return (
    <section
      id="experts"
      className="bg-ivory px-6 py-24
      md:px-12 md:py-36 lg:px-20"
    >
      <div className="mx-auto max-w-[1500px]">

        <div className="mb-16 flex flex-col
        justify-between gap-8 lg:flex-row lg:items-end">

          <div>
            <p className="mb-6 text-[10px] uppercase
            tracking-[0.3em] text-[#806342]">
              05 / The People Behind AUREL
            </p>

            <h2 className="text-5xl leading-none md:text-7xl">
              Exceptional people.
              <br />
              <span className="italic">
                Exceptional service.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-onyx/60">
            Personal attention, considered advice and an
            uncompromising commitment to your aspirations.
          </p>
        </div>

        <div className="grid gap-12 sm:grid-cols-2
        lg:grid-cols-3 lg:gap-8">

          {experts.map((expert, index) => (
            <motion.article
              key={expert.id}
              initial={{
                opacity: 0,
                y: reducedMotion ? 0 : 40,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reducedMotion ? 0 : 0.8,
                delay: reducedMotion ? 0 : index * 0.15,
              }}
              className="group"
            >
              <div className="relative aspect-[3/4]
              overflow-hidden bg-[#ded8cc]">

                <Image
                  src={expert.image}
                  alt={expert.name + " — fictional advisor"}
                  fill
                  sizes="(max-width: 640px) 100vw,
                  (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-all
                  duration-1000 group-hover:scale-105"
                />

                <span className="absolute left-5 top-5
                bg-ivory px-3 py-2 text-[9px] tracking-widest">
                  0{index + 1}
                </span>
              </div>

              <div className="border-b border-onyx/15 py-7">
                <p className="text-[9px] uppercase
                tracking-[0.2em] text-[#806342]">
                  {expert.role}
                </p>

                <h3 className="mt-3 text-4xl">
                  {expert.name}
                </h3>

                <p className="mt-3 text-xs text-onyx/55">
                  {expert.specialty}
                </p>

                <button
                  type="button"
                  onClick={() => selectAdvisor(expert.name)}
                  className="mt-7 inline-flex items-center
                  gap-4 text-[10px] uppercase tracking-widest
                  transition-colors hover:text-[#806342]"
                >
                  Request Consultation
                  <ArrowUpRight size={17} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-8 text-xs text-onyx/50">
          Illustrative advisor profiles for the AUREL concept.
        </p>
      </div>
    </section>
  );
}


"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { properties } from "@/data/properties";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  property: "",
  advisor: "",
  date: "",
  message: "",
};

const fieldClass =
  "w-full border-b border-white/20 bg-transparent " +
  "px-0 py-4 text-sm text-ivory outline-none " +
  "transition-colors placeholder:text-white/30 " +
  "focus:border-champagne";

const labelClass =
  "text-[9px] uppercase tracking-[0.22em] text-champagne";

export default function Consultation() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const handleAdvisor = (event: Event) => {
      const name = (event as CustomEvent<string>).detail;

      setForm((previous) => ({
        ...previous,
        advisor: name,
      }));

      setSubmitted(false);
    };

    window.addEventListener(
      "aurel:select-advisor",
      handleAdvisor
    );

    return () =>
      window.removeEventListener(
        "aurel:select-advisor",
        handleAdvisor
      );
  }, []);

  const updateField = (
    field: keyof typeof initialForm,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
    setSubmitted(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (form.name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }

    const phoneDigits = form.phone.replace(/\D/g, "");

    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      setError("Please enter a valid phone number.");
      return;
    }

    if (form.date) {
      const selected = new Date(form.date + "T00:00:00");
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selected < today) {
        setError("Please select a future viewing date.");
        return;
      }
    }

    // Demo validation only.
    // Connect to the enquiry API during the backend phase.
    setSubmitted(true);
    setError("");
  };

  return (
    <section
      id="contact"
      className="grid scroll-mt-24 bg-onyx text-ivory
      lg:grid-cols-2"
    >
      <div className="relative min-h-[450px]
      overflow-hidden lg:min-h-full">

        <Image
          src="/images/consultation.jpeg"
          alt="An elegant luxury residence interior"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />

        <div className="absolute inset-0
        bg-gradient-to-t from-black/70 to-transparent" />

        <div className="absolute bottom-0 left-0 p-8 md:p-14">
          <p className="mb-4 text-[10px] uppercase
          tracking-[0.3em] text-champagne">
            AUREL Private Client Services
          </p>

          <p className="font-display text-4xl italic
          leading-tight md:text-6xl">
            A life beyond
            <br />
            the ordinary.
          </p>
        </div>
      </div>

      <motion.div
        initial={{
          opacity: 0,
          y: reducedMotion ? 0 : 25,
        }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reducedMotion ? 0 : 0.9 }}
        className="px-6 py-20 md:px-14 lg:px-16
        xl:px-24 xl:py-28"
      >
        <p className="mb-6 text-[10px] uppercase
        tracking-[0.3em] text-champagne">
          06 / Private Consultation
        </p>

        <h2 className="text-5xl leading-[0.95] md:text-7xl">
          Your extraordinary
          <br />
          <span className="italic">journey begins here.</span>
        </h2>

        <p className="mt-7 max-w-md text-sm
        leading-7 text-white/55">
          Tell us what you envision. Discover a more personal
          approach to exceptional real estate.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-12 space-y-7"
        >
          <div className="grid gap-7 sm:grid-cols-2">
            <label className="block">
              <span className={labelClass}>Full name *</span>

              <input
                type="text"
                required
                autoComplete="name"
                value={form.name}
                onChange={(e) =>
                  updateField("name", e.target.value)
                }
                placeholder="Your full name"
                className={fieldClass}
              />
            </label>

            <label className="block">
              <span className={labelClass}>Email address *</span>

              <input
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={(e) =>
                  updateField("email", e.target.value)
                }
                placeholder="Your email"
                className={fieldClass}
              />
            </label>
          </div>

          <label className="block">
            <span className={labelClass}>Phone number *</span>

            <input
              type="tel"
              required
              autoComplete="tel"
              value={form.phone}
              onChange={(e) =>
                updateField("phone", e.target.value)
              }
              placeholder="+971"
              className={fieldClass}
            />
          </label>

          <label className="block">
            <span className={labelClass}>
              Property of interest
            </span>

            <select
              value={form.property}
              onChange={(e) =>
                updateField("property", e.target.value)
              }
              className={`${fieldClass} [color-scheme:dark]`}
            >
              <option value="">General consultation</option>

              {properties.map((property) => (
                <option
                  key={property.id}
                  value={property.slug}
                >
                  {property.name}
                </option>
              ))}
            </select>
          </label>

          <div className="grid gap-7 sm:grid-cols-2">
            <label className="block">
              <span className={labelClass}>
                Preferred advisor
              </span>

              <select
                value={form.advisor}
                onChange={(e) =>
                  updateField("advisor", e.target.value)
                }
                className={`${fieldClass} [color-scheme:dark]`}
              >
                <option value="">Any advisor</option>
                <option value="Alexander Reed">
                  Alexander Reed
                </option>
                <option value="Sophia Laurent">
                  Sophia Laurent
                </option>
                <option value="Omar Khalid">
                  Omar Khalid
                </option>
              </select>
            </label>

            <label className="block">
              <span className={labelClass}>
                Preferred viewing date
              </span>

              <input
                type="date"
                value={form.date}
                onChange={(e) =>
                  updateField("date", e.target.value)
                }
                className={`${fieldClass} [color-scheme:dark]`}
              />
            </label>
          </div>

          <label className="block">
            <span className={labelClass}>Your message</span>

            <textarea
              rows={3}
              value={form.message}
              onChange={(e) =>
                updateField("message", e.target.value)
              }
              placeholder="Tell us about your ideal property..."
              className={`${fieldClass} resize-none`}
            />
          </label>

          {error && (
            <p role="alert" className="text-sm text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="group flex w-full items-center
            justify-between bg-champagne px-7 py-5
            text-[10px] font-semibold uppercase
            tracking-[0.2em] text-onyx
            transition-colors hover:bg-ivory"
          >
            Request Consultation

            <ArrowUpRight
              size={19}
              className="transition-transform
              group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </button>

          {submitted && (
            <div
              role="status"
              className="flex items-start gap-3
              border border-champagne/30 p-4"
            >
              <CheckCircle2
                size={20}
                className="shrink-0 text-champagne"
              />

              <p className="text-sm leading-6 text-ivory/80">
                Your details have passed validation.
                This is a concept demonstration; no enquiry
                has been sent or stored.
              </p>
            </div>
          )}

          <p className="text-[11px] leading-6 text-white/40">
            Concept demonstration. Please use sample
            information when exploring this form.
          </p>
        </form>
      </motion.div>
    </section>
  );
}

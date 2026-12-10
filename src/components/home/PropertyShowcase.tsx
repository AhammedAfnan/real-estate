
"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Play, X, ArrowUpRight } from "lucide-react";

const specifications = [
  { value: "06", label: "Bedrooms" },
  { value: "07", label: "Bathrooms" },
  { value: "8,500", label: "Square feet" },
  { value: "24.5M", label: "AED asking price" },
];

export default function PropertyShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [1.05, 1.2]
  );

  const openFilm = () => {
    dialogRef.current?.showModal();
    videoRef.current?.play().catch(() => {});
  };

  const closeFilm = () => {
    videoRef.current?.pause();
    dialogRef.current?.close();
  };

  useEffect(() => {
    const dialog = dialogRef.current;

    const handleClose = () => {
      videoRef.current?.pause();
    };

    dialog?.addEventListener("close", handleClose);

    return () =>
      dialog?.removeEventListener("close", handleClose);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-onyx text-ivory"
    >
      <div className="relative flex min-h-[85svh]
      items-center justify-center overflow-hidden">

        <motion.div
          style={{ scale: reducedMotion ? 1 : scale }}
          className="absolute inset-0"
        >
          <Image
            src="/images/showcase.jpeg"
            alt="The Palm Residence concept property"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>

        <div className="absolute inset-0 bg-black/45" />

        <div className="absolute inset-0 bg-gradient-to-t
        from-black/80 via-transparent to-black/20" />

        <motion.div
          initial={{
            opacity: 0,
            y: reducedMotion ? 0 : 35,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reducedMotion ? 0 : 1 }}
          className="relative z-10 max-w-5xl px-6 py-24 text-center"
        >
          <p className="mb-8 text-[10px] uppercase
          tracking-[0.35em] text-champagne">
            04 / The Signature Collection
          </p>

          <h2 className="text-[clamp(3.5rem,8vw,8rem)]
          leading-[0.9] tracking-tight">
            An address unlike
            <br />
            <span className="italic">any other.</span>
          </h2>

          <p className="mt-7 text-sm tracking-wide text-white/75">
            The Palm Residence · Palm Jumeirah
          </p>

          <button
            type="button"
            onClick={openFilm}
            className="group mx-auto mt-12 flex flex-col
            items-center gap-5"
          >
            <span className="flex h-20 w-20 items-center
            justify-center rounded-full border border-white/60
            transition-all duration-500 group-hover:scale-110
            group-hover:border-champagne
            group-hover:bg-champagne group-hover:text-onyx">
              <Play size={25} strokeWidth={1.2} />
            </span>

            <span className="text-[10px] uppercase tracking-[0.3em]">
              Watch the film
            </span>
          </button>
        </motion.div>
      </div>

      <div className="mx-auto grid max-w-[1500px]
      grid-cols-2 gap-y-10 px-6 py-12 md:grid-cols-4
      md:px-12 lg:px-20">

        {specifications.map((item) => (
          <div
            key={item.label}
            className="border-l border-white/15 px-5 text-center"
          >
            <p className="font-display text-5xl text-champagne
            md:text-6xl">
              {item.value}
            </p>

            <p className="mt-3 text-[9px] uppercase
            tracking-[0.2em] text-white/50">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      <div className="pb-12 text-center">
        <Link
          href="#contact"
          className="inline-flex items-center gap-4
          border-b border-champagne pb-3 text-[10px]
          uppercase tracking-[0.2em]"
        >
          Arrange a Private Viewing
          <ArrowUpRight size={17} />
        </Link>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Property film"
        className="fixed inset-0 m-auto w-[94%] max-w-6xl
        overflow-visible bg-black p-0 text-white
        backdrop:bg-black/90"
      >
        <button
          type="button"
          onClick={closeFilm}
          aria-label="Close film"
          className="absolute -top-12 right-0 flex
          items-center gap-3 text-xs uppercase tracking-widest"
        >
          Close <X size={24} />
        </button>

        <video
          ref={videoRef}
          controls
          playsInline
          preload="none"
          poster="/images/showcase.jpeg"
          className="aspect-video w-full"
        >
          <source
            src="/videos/property-film.mp4"
            type="video/mp4"
          />
        </video>
      </dialog>
    </section>
  );
}


import Navbar from "@/components/layout/Navbar";
import Preloader from "@/components/animations/Preloader";
import Hero from "@/components/home/Hero";
import FeaturedProperties from "@/components/home/FeaturedProperties";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />

      <main>
        <Hero />
        <FeaturedProperties />

        <section
          id="about"
          className="bg-onyx px-6 py-32 text-center text-ivory"
        >
          <p className="mb-6 text-xs uppercase tracking-[0.3em]
          text-champagne">
            02 / Our Philosophy
          </p>

          <h2 className="mx-auto max-w-4xl text-5xl md:text-7xl">
            Luxury is not simply a place.
            <br />
            <span className="italic">It is a way of living.</span>
          </h2>
        </section>

        <section
          id="contact"
          className="bg-ivory px-6 py-24 text-center"
        >
          <p className="mb-5 text-xs uppercase tracking-[0.3em]">
            03 / Private Consultation
          </p>

          <h2 className="text-5xl md:text-7xl">
            Your extraordinary
            <br />
            <span className="italic">journey begins here.</span>
          </h2>

          <p className="mt-6 text-sm text-onyx/60">
            Private viewing and consultation booking coming soon.
          </p>
        </section>
      </main>

      <footer className="bg-onyx px-6 py-12 text-center text-ivory">
        <h2 className="text-5xl tracking-[0.2em]">AUREL</h2>

        <p className="mt-4 text-[10px] tracking-[0.3em] text-champagne">
          BEYOND EXTRAORDINARY
        </p>

        <p className="mt-8 text-xs text-white/40">
          A concept experience by BCON Technologies.
        </p>
      </footer>
    </>
  );
}

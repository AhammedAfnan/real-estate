
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Preloader from "@/components/animations/Preloader";

import Hero from "@/components/home/Hero";
import PropertySearch from "@/components/home/PropertySearch";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import Experience from "@/components/home/Experience";
import Destinations from "@/components/home/Destinations";

import PropertyShowcase from "@/components/home/PropertyShowcase";
import Experts from "@/components/home/Experts";
import Consultation from "@/components/home/Consultation";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />

      <main>
        <Hero />
        <PropertySearch />
        <FeaturedProperties />
        <Experience />
        <Destinations />
        <PropertyShowcase />
        <Experts />
        <Consultation />
      </main>

      <Footer />
    </>
  );
}


import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { properties, formatPrice } from "@/data/properties";

type SearchParams = {
  purpose?: string;
  location?: string;
  type?: string;
  budget?: string;
};

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const filters = await searchParams;

  const results = properties.filter((property) => {
    if (filters.purpose && property.purpose !== filters.purpose)
      return false;

    if (filters.location && property.location !== filters.location)
      return false;

    if (filters.type && property.type !== filters.type)
      return false;

    if (filters.budget) {
      const [min, max] = filters.budget.split("-");
      const minimum = Number(min);
      const maximum = max === "max" ? Infinity : Number(max);

      if (property.price < minimum || property.price >= maximum)
        return false;
    }

    return true;
  });

  return (
    <main className="min-h-screen bg-ivory">
      <header className="flex items-center justify-between
      bg-onyx px-6 py-7 text-ivory md:px-20">
        <Link href="/" className="font-display text-4xl tracking-widest">
          AUREL
        </Link>

        <Link href="/" className="flex items-center gap-3 text-xs">
          <ArrowLeft size={15} />
          Back to Home
        </Link>
      </header>

      <section className="mx-auto max-w-[1600px]
      px-6 py-20 md:px-20 md:py-28">
        <p className="mb-5 text-[10px] uppercase
        tracking-[0.3em] text-[#806342]">
          The Collection
        </p>

        <h1 className="text-6xl md:text-8xl">
          Discover <span className="italic">Extraordinary.</span>
        </h1>

        <div className="my-10 flex items-center justify-between
        border-y border-onyx/10 py-5">
          <p className="text-sm text-onyx/60">
            {results.length} properties found
          </p>

          <Link
            href="/properties"
            className="text-xs uppercase tracking-widest underline"
          >
            Clear filters
          </Link>
        </div>

        {results.length === 0 ? (
          <div className="py-24 text-center">
            <h2 className="text-5xl">No properties found.</h2>

            <p className="mt-5 text-sm text-onyx/60">
              Try changing your search preferences.
            </p>

            <Link
              href="/properties"
              className="mt-8 inline-block bg-onyx px-8 py-4
              text-xs uppercase tracking-widest text-ivory"
            >
              View All Properties
            </Link>
          </div>
        ) : (
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {results.map((property) => (
              <article key={property.id} className="group">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={property.image}
                    alt={property.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform
                    duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="py-6">
                  <p className="text-[10px] uppercase
                  tracking-widest text-onyx/50">
                    {property.location}
                  </p>

                  <h2 className="mt-3 text-4xl">{property.name}</h2>

                  <p className="mt-3 text-sm">
                    {formatPrice(property.price)}
                  </p>

                  <p className="mt-4 text-xs text-onyx/60">
                    {property.beds} Beds · {property.baths} Baths
                    · {property.area} sqft
                  </p>

                  <Link
                    href="/#contact"
                    className="mt-6 flex items-center gap-3
                    text-xs uppercase tracking-widest"
                  >
                    Enquire Now <ArrowUpRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        <p className="mt-16 text-xs text-onyx/50">
          Concept collection. Properties and prices are illustrative.
        </p>
      </section>
    </main>
  );
}

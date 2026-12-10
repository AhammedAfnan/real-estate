
export type Property = {
  id: number;
  slug: string;
  name: string;
  location: string;
  price: number;
  image: string;
  beds: number;
  baths: number;
  area: string;
  type: string;
  purpose: "buy" | "rent";
  featured: boolean;
};

export const properties: Property[] = [
  {
    id: 1,
    slug: "the-palm-residence",
    name: "The Palm Residence",
    location: "Palm Jumeirah",
    price: 24500000,
    image: "/images/villa.jpg",
    beds: 6,
    baths: 7,
    area: "8,500",
    type: "Villa",
    purpose: "buy",
    featured: true,
  },
  {
    id: 2,
    slug: "the-skyline-penthouse",
    name: "The Skyline Penthouse",
    location: "Downtown Dubai",
    price: 18900000,
    image: "/images/penthouse.jpg",
    beds: 4,
    baths: 5,
    area: "5,200",
    type: "Penthouse",
    purpose: "buy",
    featured: true,
  },
  {
    id: 3,
    slug: "the-emerald-estate",
    name: "The Emerald Estate",
    location: "Emirates Hills",
    price: 32000000,
    image: "/images/residence.jpg",
    beds: 7,
    baths: 8,
    area: "12,000",
    type: "Estate",
    purpose: "buy",
    featured: true,
  },
];

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-AE", {
    style: "currency",
    currency: "AED",
    maximumFractionDigits: 0,
  }).format(price);

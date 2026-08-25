import Link from "next/link";
import { properties } from "@/data/properties";
import PropertyGrid from "@/components/property/PropertyGrid";

export default function FeaturedProperties() {
  const featured = properties.filter((property) => property.featured);

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            Featured properties
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            Homes worth discovering
          </h2>

          <p className="mt-3 max-w-xl text-gray-500">
            Explore some of our most exceptional properties currently
            available.
          </p>
        </div>

        <Link
          href="/properties"
          className="font-semibold text-emerald-600"
        >
          View all properties →
        </Link>
      </div>

      <PropertyGrid properties={featured} />
    </section>
  );
}
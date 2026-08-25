"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { properties } from "@/data/properties";
import PropertyGrid from "@/components/property/PropertyGrid";
import PropertyFilters from "@/components/filters/PropertyFilters";

export default function PropertiesPage() {
  const searchParams = useSearchParams();

  const search = searchParams.get("search") || "";

  const [filters, setFilters] = useState({
    type: "",
    minPrice: "",
    maxPrice: "",
    bedrooms: "",
  });

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesSearch =
        property.title.toLowerCase().includes(search.toLowerCase()) ||
        property.location.toLowerCase().includes(search.toLowerCase()) ||
        property.city.toLowerCase().includes(search.toLowerCase());

      const matchesType =
        !filters.type || property.type === filters.type;

      const matchesMinPrice =
        !filters.minPrice ||
        property.price >= Number(filters.minPrice);

      const matchesMaxPrice =
        !filters.maxPrice ||
        property.price <= Number(filters.maxPrice);

      const matchesBedrooms =
        !filters.bedrooms ||
        property.bedrooms >= Number(filters.bedrooms);

      return (
        matchesSearch &&
        matchesType &&
        matchesMinPrice &&
        matchesMaxPrice &&
        matchesBedrooms
      );
    });
  }, [filters, search]);

  return (
    <main className="min-h-screen bg-gray-50">
      <section className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            Property marketplace
          </p>

          <h1 className="mt-3 text-4xl font-bold md:text-5xl">
            Find your perfect property
          </h1>

          <p className="mt-4 max-w-2xl text-gray-500">
            Browse our collection of apartments, houses, villas and
            investment properties.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <PropertyFilters
            filters={filters}
            setFilters={setFilters}
          />

          <div>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Showing{" "}
                <span className="font-semibold text-gray-900">
                  {filteredProperties.length}
                </span>{" "}
                properties
              </p>

              <select className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm">
                <option>Newest</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>

            <PropertyGrid properties={filteredProperties} />
          </div>
        </div>
      </section>
    </main>
  );
}
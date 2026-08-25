"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBox() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const search = () => {
    router.push(`/properties?search=${encodeURIComponent(query)}`);
  };

  return (
    <section className="-mt-10 relative z-10 px-6">
      <div className="mx-auto max-w-6xl rounded-3xl bg-white p-5 shadow-2xl">
        <div className="grid gap-3 md:grid-cols-[1fr_180px_180px_auto]">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by location or property..."
            className="rounded-2xl border border-gray-200 px-5 py-4 outline-none focus:border-emerald-500"
          />

          <select className="rounded-2xl border border-gray-200 px-4 py-4 outline-none">
            <option>Buy</option>
            <option>Rent</option>
          </select>

          <select className="rounded-2xl border border-gray-200 px-4 py-4 outline-none">
            <option>Property Type</option>
            <option>Apartment</option>
            <option>House</option>
            <option>Villa</option>
            <option>Duplex</option>
          </select>

          <button
            onClick={search}
            className="rounded-2xl bg-gray-950 px-7 py-4 font-semibold text-white hover:bg-emerald-600"
          >
            Search
          </button>
        </div>
      </div>
    </section>
  );
}
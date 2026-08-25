"use client";

type Filters = {
  type: string;
  minPrice: string;
  maxPrice: string;
  bedrooms: string;
};

export default function PropertyFilters({
  filters,
  setFilters,
}: {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
}) {
  return (
    <aside className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-xl font-bold">Filters</h2>
        <p className="mt-1 text-sm text-gray-500">
          Refine your property search
        </p>
      </div>

      <div className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-semibold">
            Property Type
          </label>

          <select
            value={filters.type}
            onChange={(e) =>
              setFilters((current) => ({
                ...current,
                type: e.target.value,
              }))
            }
            className="w-full rounded-xl border border-gray-200 p-3 outline-none"
          >
            <option value="">All Types</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
            <option value="Villa">Villa</option>
            <option value="Duplex">Duplex</option>
            <option value="Land">Land</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Minimum Price
          </label>

          <input
            type="number"
            placeholder="₦0"
            value={filters.minPrice}
            onChange={(e) =>
              setFilters((current) => ({
                ...current,
                minPrice: e.target.value,
              }))
            }
            className="w-full rounded-xl border border-gray-200 p-3 outline-none"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Maximum Price
          </label>

          <input
            type="number"
            placeholder="₦500,000,000"
            value={filters.maxPrice}
            onChange={(e) =>
              setFilters((current) => ({
                ...current,
                maxPrice: e.target.value,
              }))
            }
            className="w-full rounded-xl border border-gray-200 p-3 outline-none"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Bedrooms
          </label>

          <select
            value={filters.bedrooms}
            onChange={(e) =>
              setFilters((current) => ({
                ...current,
                bedrooms: e.target.value,
              }))
            }
            className="w-full rounded-xl border border-gray-200 p-3 outline-none"
          >
            <option value="">Any</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
            <option value="5">5+</option>
          </select>
        </div>

        <button
          onClick={() =>
            setFilters({
              type: "",
              minPrice: "",
              maxPrice: "",
              bedrooms: "",
            })
          }
          className="w-full rounded-xl border border-gray-200 py-3 text-sm font-semibold hover:bg-gray-50"
        >
          Clear Filters
        </button>
      </div>
    </aside>
  );
}
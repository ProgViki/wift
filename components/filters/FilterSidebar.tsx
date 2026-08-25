"use client";

export default function FilterSidebar({
  onFilter,
}: {
  onFilter: (filters: any) => void;
}) {
  return (
    <div className="p-4 border rounded-xl space-y-4">
      <h3 className="font-semibold">Filters</h3>

      <select
        onChange={(e) => onFilter({ type: e.target.value })}
        className="w-full border p-2 rounded"
      >
        <option value="">All Types</option>
        <option value="house">House</option>
        <option value="apartment">Apartment</option>
        <option value="land">Land</option>
      </select>

      <input
        type="range"
        min="10000"
        max="1000000"
        onChange={(e) =>
          onFilter({ price: Number(e.target.value) })
        }
      />
    </div>
  );
}
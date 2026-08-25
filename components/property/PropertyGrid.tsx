import { Property } from "@/types/property";
import PropertyCard from "./PropertyCard";

export default function PropertyGrid({
  properties,
}: {
  properties: Property[];
}) {
  if (!properties.length) {
    return (
      <div className="rounded-3xl border border-dashed border-gray-300 p-16 text-center">
        <h3 className="text-xl font-bold">No properties found</h3>
        <p className="mt-2 text-gray-500">
          Try changing your search or filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}
import { Property } from "@/types/property";
import PropertyCard from "./PropertyCard";

export default function PropertyGrid({ data }: { data: Property[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {data.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}
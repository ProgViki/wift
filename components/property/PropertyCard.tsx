import { Property } from "@/types/property";
import Image from "next/image";
import Link from "next/link";

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <Link href={`/properties/${property.id}`}>
      <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition bg-white">
        
        <div className="relative h-48">
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            className="object-cover"
          />
        </div>

        <div className="p-4">
          <h3 className="font-semibold text-lg">{property.title}</h3>
          <p className="text-gray-500 text-sm">{property.location}</p>

          <div className="mt-2 flex justify-between text-sm">
            <span>{property.bedrooms} Beds</span>
            <span>{property.bathrooms} Baths</span>
            <span>{property.area} sqft</span>
          </div>

          <p className="mt-3 font-bold text-green-600">
            ${property.price.toLocaleString()}
          </p>
        </div>
      </div>
    </Link>
  );
}
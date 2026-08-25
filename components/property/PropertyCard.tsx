import Image from "next/image";
import Link from "next/link";
import { Property } from "@/types/property";

export default function PropertyCard({
  property,
}: {
  property: Property;
}) {
  return (
    <Link href={`/properties/${property.id}`} className="group block">
      <article className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
        <div className="relative h-64 overflow-hidden">
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="absolute left-4 top-4 rounded-full bg-white px-3 py-2 text-xs font-bold">
            {property.purpose}
          </div>

          <button
            onClick={(e) => e.preventDefault()}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg shadow"
          >
            ♡
          </button>
        </div>

        <div className="p-5">
          <p className="text-sm font-medium text-emerald-600">
            {property.type}
          </p>

          <h3 className="mt-1 line-clamp-1 text-xl font-bold text-gray-900">
            {property.title}
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            📍 {property.location}
          </p>

          <div className="my-5 grid grid-cols-3 border-y border-gray-100 py-4 text-sm text-gray-600">
            <span>{property.bedrooms} Beds</span>
            <span>{property.bathrooms} Baths</span>
            <span>{property.area.toLocaleString()} sqft</span>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-xl font-bold">
              ₦{property.price.toLocaleString()}
            </p>

            <span className="text-sm font-semibold text-emerald-600">
              View →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
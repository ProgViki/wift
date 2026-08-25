import { notFound } from "next/navigation";
import { properties } from "@/data/properties";
import { agents } from "@/data/agents";
import PropertyCarousel from "@/components/property/PropertyCarousel";


export function generateStaticParams() {
  return properties.map((property) => ({
    id: property.id,
  }));
}

export default async function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const property = properties.find((item) => item.id === id);

  if (!property) {
    notFound();
  }

  const agent = agents.find((item) => item.id === property.agentId);

  return (
    <main className="min-h-screen bg-gray-50">
      <section className="mx-auto max-w-7xl px-6 py-10">
        <PropertyCarousel
          images={property.images}
          title={property.title}
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_350px]">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
                {property.purpose}
              </span>

              <span className="rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold">
                {property.type}
              </span>
            </div>

            <h1 className="mt-5 text-4xl font-bold md:text-5xl">
              {property.title}
            </h1>

            <p className="mt-3 text-gray-500">
              📍 {property.location}, {property.city}
            </p>

            <p className="mt-8 text-3xl font-bold">
              ₦{property.price.toLocaleString()}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-4">
              <div>
                <p className="text-sm text-gray-500">Bedrooms</p>
                <p className="mt-1 text-xl font-bold">
                  {property.bedrooms}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Bathrooms</p>
                <p className="mt-1 text-xl font-bold">
                  {property.bathrooms}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Area</p>
                <p className="mt-1 text-xl font-bold">
                  {property.area.toLocaleString()}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Type</p>
                <p className="mt-1 text-xl font-bold">
                  {property.type}
                </p>
              </div>
            </div>

            <div className="mt-10">
              <h2 className="text-2xl font-bold">About this property</h2>

              <p className="mt-4 leading-8 text-gray-600">
                {property.description}
              </p>
            </div>
          </div>

          <aside className="h-fit rounded-3xl bg-white p-7 shadow-sm">
            <h2 className="text-xl font-bold">Interested in this property?</h2>

            {agent && (
              <div className="mt-6 border-t pt-6">
                <p className="text-sm text-gray-500">Listed by</p>

                <h3 className="mt-1 text-lg font-bold">
                  {agent.name}
                </h3>

                <p className="mt-1 text-sm text-emerald-600">
                  {agent.role}
                </p>
              </div>
            )}

            <button className="mt-7 w-full rounded-xl bg-gray-950 py-4 font-semibold text-white hover:bg-emerald-600">
              Contact Agent
            </button>

            <button className="mt-3 w-full rounded-xl border border-gray-200 py-4 font-semibold hover:bg-gray-50">
              Schedule Viewing
            </button>
          </aside>
        </div>
      </section>
    </main>
  );
}
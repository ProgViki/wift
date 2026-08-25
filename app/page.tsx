import Hero from "@/components/home/Hero";
import SearchBox from "@/components/home/SearchBox";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import AgentCard from "@/components/agent/AgentCard";
import { agents } from "@/data/agents";

export default function HomePage() {
  return (
    <main>
      <Hero />

      <SearchBox />

      <FeaturedProperties />

      <section id="about" className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
                Why EstateHub
              </p>

              <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
                Property search made simple.
              </h2>

              <p className="mt-6 leading-8 text-gray-500">
                We make it easier to discover beautiful homes, compare
                properties and connect with experienced real estate agents.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6">
                <div>
                  <p className="text-3xl font-bold">500+</p>
                  <p className="mt-1 text-sm text-gray-500">
                    Properties
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-bold">50+</p>
                  <p className="mt-1 text-sm text-gray-500">
                    Trusted Agents
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-bold">12</p>
                  <p className="mt-1 text-sm text-gray-500">
                    Locations
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-bold">98%</p>
                  <p className="mt-1 text-sm text-gray-500">
                    Happy Clients
                  </p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154"
                alt="Luxury interior"
                className="h-[500px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="agents" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            Meet our experts
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            Trusted real estate agents
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {agents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      </section>
    </main>
  );
}
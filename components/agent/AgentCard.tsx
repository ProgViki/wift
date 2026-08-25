import Image from "next/image";

type Agent = {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  image: string;
  properties: number;
};

export default function AgentCard({ agent }: { agent: Agent }) {
  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full">
        <Image
          src={agent.image}
          alt={agent.name}
          fill
          className="object-cover"
        />
      </div>

      <div className="mt-5 text-center">
        <h3 className="text-xl font-bold">{agent.name}</h3>

        <p className="mt-1 text-sm text-emerald-600">
          {agent.role}
        </p>

        <p className="mt-4 text-sm text-gray-500">
          {agent.properties} listed properties
        </p>

        <button className="mt-5 w-full rounded-xl bg-gray-950 py-3 text-sm font-semibold text-white hover:bg-emerald-600">
          Contact Agent
        </button>
      </div>
    </div>
  );
}
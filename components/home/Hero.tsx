import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[650px] overflow-hidden bg-gray-950">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c')",
        }}
      />

      <div className="absolute inset-0 bg-black/55" />

      <div className="relative mx-auto flex min-h-[650px] max-w-7xl items-center px-6">
        <div className="max-w-3xl text-white">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
            Find your next home
          </p>

          <h1 className="text-5xl font-bold leading-tight md:text-7xl">
            Find a place you&apos;ll love to call home.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-200">
            Explore carefully selected properties, discover great locations,
            and connect with trusted real estate professionals.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/properties"
              className="rounded-full bg-emerald-500 px-7 py-4 font-semibold text-white transition hover:bg-emerald-400"
            >
              Explore Properties
            </Link>

            <button className="rounded-full border border-white/40 bg-white/10 px-7 py-4 font-semibold backdrop-blur transition hover:bg-white/20">
              Find an Agent
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
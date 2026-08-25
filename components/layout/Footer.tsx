export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">
        <div>
          <h2 className="text-2xl font-bold">
            Estate<span className="text-emerald-500">Hub</span>
          </h2>

          <p className="mt-4 max-w-xs text-sm leading-7 text-gray-400">
            Discover exceptional properties and connect with trusted real
            estate professionals.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">Explore</h3>

          <div className="mt-4 space-y-3 text-sm text-gray-400">
            <p>Properties</p>
            <p>Luxury Homes</p>
            <p>Apartments</p>
            <p>Land</p>
          </div>
        </div>

        <div>
          <h3 className="font-semibold">Company</h3>

          <div className="mt-4 space-y-3 text-sm text-gray-400">
            <p>About Us</p>
            <p>Our Agents</p>
            <p>Contact</p>
            <p>Careers</p>
          </div>
        </div>

        <div>
          <h3 className="font-semibold">Contact</h3>

          <div className="mt-4 space-y-3 text-sm text-gray-400">
            <p>Lagos, Nigeria</p>
            <p>+234 800 000 0000</p>
            <p>hello@estatehub.com</p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 px-6 py-6 text-center text-sm text-gray-500">
        © 2026 EstateHub. All rights reserved.
      </div>
    </footer>
  );
}
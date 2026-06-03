import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* Navbar */}
      <nav className="w-full flex items-center justify-between px-10 py-6 border-b border-gray-800">

        {/* Logo */}
        <div className="text-3xl font-bold tracking-wider">
          FLOWELL
        </div>

        {/* Menu */}
        <div className="flex gap-8 text-sm uppercase tracking-widest">

          <a href="#" className="hover:text-gray-400 transition duration-300">
            Home
          </a>

          <a href="/products" className="hover:text-gray-400 transition duration-300">
            Products
          </a>

          <a href="#" className="hover:text-gray-400 transition duration-300">
            OEM Solutions
          </a>

          <a href="/about" className="hover:text-gray-400 transition duration-300">
            About Us
          </a>

          <a href="/contact" className="hover:text-gray-400 transition duration-300">
            Contact Us
          </a>

        </div>

      </nav>
      {/* Hero Section */}

      <section
        className="relative flex flex-col items-center justify-center text-center py-40 px-6 bg-cover bg-center"
        style={{ backgroundImage: "url('/hero-bg.png')" }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <p className="relative z-10 uppercase tracking-[0.4em] text-gray-500 mb-6">
          Natural Pumice Stone Cleaning Solutions
        </p>

        <h1 className="relative z-10 text-5xl md:text-7xl font-bold leading-none mb-8">
          Tough Stains Don't Stand a Chance
        </h1>

        <p className="relative z-10 max-w-2xl text-gray-400 text-lg leading-8 mb-10">
          Natural pumice stone cleaning solutions for grill, toilet and more.
        </p>

        <Link
          href="/products"
          className="relative z-10 inline-block border border-white px-10 py-4 rounded-full hover:bg-white hover:text-black transition"
        >
          Explore Products
        </Link>

      </section>
      {/* Features Section */}

      <section className="bg-black text-white py-20 px-6">

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-center">

          <div>
            <div className="text-5xl mb-4">🛡️</div>
            <h3 className="text-xl font-semibold mb-2">
              SAFE & NON-TOXIC
            </h3>
            <p className="text-gray-400 text-sm">
              No harsh chemicals
            </p>
          </div>

          <div>
            <div className="text-5xl mb-4">💨</div>
            <h3 className="text-xl font-semibold mb-2">
              POWERFUL CLEANING
            </h3>
            <p className="text-gray-400 text-sm">
              Remove tough stains with ease
            </p>
          </div>

          <div>
            <div className="text-5xl mb-4">🌿</div>
            <h3 className="text-xl font-semibold mb-2">
              NATURAL PUMICE
            </h3>
            <p className="text-gray-400 text-sm">
              Eco-friendly volcanic mineral
            </p>
          </div>

          <div>
            <div className="text-5xl mb-4">📦</div>
            <h3 className="text-xl font-semibold mb-2">
              OEM & BULK SUPPLY
            </h3>
            <p className="text-gray-400 text-sm">
              Flexible solutions for your brand
            </p>
          </div>

        </div>

      </section>
      {/* Product Showcase */}

      <section className="bg-black text-white px-6 pb-24">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6">

          {/* Left Card */}

          <div className="relative h-[360px] rounded-2xl overflow-hidden transition-transform duration-500 hover:scale-[1.02]">

            <img
              src="/products/grill-cleaning-brick.png"
              alt="Grill Cleaning Brick"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-black/50"></div>

            <div className="relative z-10 p-10 flex flex-col justify-end h-full">

              <p className="text-blue-500 uppercase tracking-widest mb-3">
                Grill
              </p>

              <h2 className="text-4xl font-bold mb-4">
                Cleaning Brick
              </h2>

              <p className="text-gray-300 mb-8 max-w-sm">
                Heavy duty cleaning for grill grates and metal surfaces.
              </p>

              <Link
                href="/products/grill-cleaning-brick"
                className="inline-block border border-white px-6 py-3 rounded-full w-fit hover:bg-white hover:text-black transition"
              >
                View Details
              </Link>

            </div>

          </div>

          {/* Right Card */}

          <div className="relative h-[360px] rounded-2xl overflow-hidden transition-transform duration-500 hover:scale-[1.02]">

            <img
              src="/products/toilet-cleaning-stone.png"
              alt="Toilet Cleaning Stone"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-black/60"></div>

            <div className="relative z-10 p-10 flex flex-col justify-end h-full">

              <p className="text-blue-500 uppercase tracking-widest mb-3">
                Toilet
              </p>

              <h2 className="text-4xl font-bold mb-4">
                Cleaning Stone
              </h2>

              <p className="text-gray-300 mb-8 max-w-sm">
                Efficiently remove hard water stains and toilet rings.
              </p>

              <Link
                href="/products/toilet-cleaning-stone"
                className="inline-block w-fit border border-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition"
              >
                View Details
              </Link>

            </div>

          </div>

        </div>

      </section>
      {/* Stats Section */}

      <section className="bg-black text-white px-6 pb-24">

        <div className="max-w-7xl mx-auto border border-white/10 rounded-2xl grid grid-cols-2 md:grid-cols-4 overflow-hidden">

          <div className="p-10 text-center border-b md:border-b-0 md:border-r border-white/10">
            <h2 className="text-5xl font-bold mb-3">
              100%
            </h2>
            <p className="text-gray-400 uppercase tracking-wider text-sm">
              Natural Pumice
            </p>
          </div>

          <div className="p-10 text-center border-b md:border-b-0 md:border-r border-white/10">
            <h2 className="text-5xl font-bold mb-3">
              15+
            </h2>
            <p className="text-gray-400 uppercase tracking-wider text-sm">
              Years Experience
            </p>
          </div>

          <div className="p-10 text-center border-b md:border-b-0 md:border-r border-white/10">
            <h2 className="text-5xl font-bold mb-3">
              30+
            </h2>
            <p className="text-gray-400 uppercase tracking-wider text-sm">
              Countries Served
            </p>
          </div>

          <div className="p-10 text-center">
            <h2 className="text-5xl font-bold mb-3">
              OEM
            </h2>
            <p className="text-gray-400 uppercase tracking-wider text-sm">
              Custom Solutions
            </p>
          </div>

        </div>

      </section>
      {/* Contact CTA Section */}

      <section className="bg-black text-white px-6 pb-28">

        <div className="max-w-7xl mx-auto rounded-2xl border border-white/10 bg-white/5 p-12 text-center">

          <p className="text-blue-500 uppercase tracking-[0.3em] mb-4">
            Ready to Build Your Brand?
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Get Your Custom Pumice Stone Quote
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mb-10">
            Contact us today for OEM, bulk supply, private label and global shipping solutions.
          </p>

          <Link
            href="/contact"
            className="inline-block bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-full transition"
          >
            Get a Quote
          </Link>

        </div>

      </section>
    </main>
  );
}
import Link from "next/link"

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold tracking-widest text-white"
        >
          FLOWELL
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-10 text-sm uppercase tracking-[0.2em] text-white">

          <Link
            href="/"
            className="hover:text-gray-400 transition duration-300"
          >
            Home
          </Link>

          <Link
            href="/products"
            className="hover:text-gray-400 transition duration-300"
          >
            Products
          </Link>

          <Link
            href="/about"
            className="hover:text-gray-400 transition duration-300"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="hover:text-gray-400 transition duration-300"
          >
            Contact
          </Link>

        </nav>

      </div>

    </header>
  )
}
import Link from "next/link"

const products = [
  {
    category: "Grill Cleaning",
    title: "Grill Cleaning Brick",
    image: "/products/grill-cleaning-brick.png",
    description:
      "Heavy-duty pumice cleaning brick for removing grease, rust, carbon buildup and burnt residue from grill grates.",
    specs: ["Natural pumice stone", "Safe for grill grates", "OEM packaging available"],
    href: "/products/grill-cleaning-brick",
    button: "View Details",
  },
  {
    category: "Toilet Cleaning",
    title: "Toilet Cleaning Stone",
    image: "/products/toilet-cleaning-stone.png",
    description:
      "Pumice cleaning stone for removing hard water stains, toilet rings, calcium buildup and rust from porcelain surfaces.",
    specs: ["Scratch-safe cleaning", "Household & commercial use", "Bulk wholesale supply"],
    href: "/products/toilet-cleaning-stone",
    button: "View Details",
  },
  {
    category: "OEM Solutions",
    title: "Private Label Pumice Stone",
    image: "/products/oem-private-label.png",
    imageClass: "object-contain bg-white",
    description:
      "Custom branding, packaging, shape and bulk manufacturing solutions for distributors, retailers and cleaning brands.",
    specs: ["Custom logo", "Custom packaging", "Global shipping support"],
    href: "/contact",
    button: "Contact Us",
  },
]

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-28">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="uppercase tracking-[0.4em] text-blue-500 mb-6">
            Our Products
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Premium Pumice Stone Products
          </h1>

          <p className="text-gray-400 text-xl max-w-4xl mx-auto leading-relaxed">
            Natural pumice stone cleaning solutions for grill cleaning, toilet
            cleaning, household use and OEM private label wholesale supply.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.title}
              className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 max-w-none"
            >
              <img
                src={product.image}
                alt={product.title}
                className={`w-full h-[240px] ${product.imageClass || "object-cover"}`}
              />

              <div className="p-10 flex flex-col flex-1">
                <p className="uppercase tracking-[0.3em] text-blue-500 text-sm mb-5">
                  {product.category}
                </p>

                <h2 className="text-2xl font-bold mb-4 leading-tight">
                  {product.title}
                </h2>

                <p className="text-gray-400 text-base leading-8 mb-8">
                  {product.description}
                </p>

                <ul className="space-y-2 text-gray-300 mb-6">
                  {product.specs.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>

                <Link
                  href={product.href}
                  className="inline-block w-fit border border-white rounded-full px-8 py-4 hover:bg-white hover:text-black transition"
                >
                  {product.button}
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 border border-white/10 rounded-3xl p-10 md:p-16 text-center bg-white/5">
          <p className="uppercase tracking-[0.4em] text-blue-500 mb-6">
            OEM Wholesale
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Need Custom Packaging or Bulk Supply?
          </h2>

          <p className="text-gray-400 text-xl max-w-3xl mx-auto mb-10">
            We support private label, custom box design, bulk orders and global
            shipping for cleaning brands, importers and distributors.
          </p>

          <Link
            href="/contact"
            className="inline-block bg-blue-600 hover:bg-blue-500 transition px-10 py-4 rounded-full text-lg font-medium"
          >
            Request OEM Quote
          </Link>
        </div>
      </div>
    </main>
  )
}
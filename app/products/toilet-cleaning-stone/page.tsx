export default function ToiletCleaningStonePage() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* Hero */}
      <section className="px-6 py-32">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          <div>
            <p className="uppercase tracking-[0.3em] text-blue-500 mb-6">
              Premium Cleaning Stone
            </p>

            <h1 className="text-4xl md:text-6xl font-bold mb-10 leading-tight">
              Toilet Cleaning Stone
            </h1>

            <p className="text-gray-400 text-xl leading-relaxed mb-10">
              Professional pumice cleaning stone designed to remove hard water
              stains, toilet rings, calcium buildup and rust safely without
              scratching porcelain surfaces.
            </p>

            <button className="border border-white rounded-full px-10 py-4 hover:bg-white hover:text-black transition">
              Request Quote
            </button>
          </div>

          <div>
            <img
              src="/products/toilet-cleaning-stone.png"
              alt="Toilet Cleaning Stone"
              className="w-full max-h-[560px] object-cover rounded-3xl"
            />
          </div>

        </div>
      </section>

      {/* Product Features */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="mb-16">

          <p className="uppercase tracking-[0.3em] text-blue-500 mb-4 text-sm">
            Product Features
          </p>

          <h2 className="text-4xl font-bold mb-4">
            Key Benefits & Advantages
          </h2>

          <p className="text-gray-400 max-w-3xl">
            Designed for effective removal of hard water stains,
            toilet rings, calcium buildup and rust without damaging
            porcelain surfaces.
          </p>

        </div>

        <div className="grid md:grid-cols-4 gap-8">

          <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
            <h3 className="text-xl font-semibold mb-4">
              Scratch Safe
            </h3>
            <p className="text-gray-400">
              Cleans porcelain surfaces effectively without scratching.
            </p>
          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
            <h3 className="text-xl font-semibold mb-4">
              Removes Hard Water Stains
            </h3>
            <p className="text-gray-400">
              Easily removes mineral deposits, lime scale and toilet rings.
            </p>
          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
            <h3 className="text-xl font-semibold mb-4">
              Long Lasting
            </h3>
            <p className="text-gray-400">
              Durable pumice material provides extended cleaning performance.
            </p>
          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
            <h3 className="text-xl font-semibold mb-4">
              Eco Friendly
            </h3>
            <p className="text-gray-400">
              Natural pumice stone with no harsh chemicals required.
            </p>
          </div>

        </div>

      </section>

      {/* Product Specifications */}
      <section className="max-w-7xl mx-auto px-6 pb-24">

        <div className="mb-16">

          <p className="uppercase tracking-[0.3em] text-blue-500 mb-4 text-sm">
            Product Specifications
          </p>

          <h2 className="text-4xl font-bold mb-4">
            Technical Details
          </h2>

          <p className="text-gray-400">
            Standard specifications available for wholesale and OEM orders.
          </p>

        </div>

        <div className="overflow-hidden rounded-3xl border border-zinc-800">

          <table className="w-full">

            <tbody>

              <tr className="border-b border-zinc-800">
                <td className="p-6 bg-zinc-900 font-medium">
                  Material
                </td>
                <td className="p-6 text-gray-300">
                  Natural Pumice Stone
                </td>
              </tr>

              <tr className="border-b border-zinc-800">
                <td className="p-6 bg-zinc-900 font-medium">
                  Application
                </td>
                <td className="p-6 text-gray-300">
                  Toilet Cleaning, Bathroom Cleaning
                </td>
              </tr>

              <tr className="border-b border-zinc-800">
                <td className="p-6 bg-zinc-900 font-medium">
                  Color
                </td>
                <td className="p-6 text-gray-300">
                  White / Grey / Custom
                </td>
              </tr>

              <tr className="border-b border-zinc-800">
                <td className="p-6 bg-zinc-900 font-medium">
                  Size
                </td>
                <td className="p-6 text-gray-300">
                  Custom Sizes Available
                </td>
              </tr>

              <tr className="border-b border-zinc-800">
                <td className="p-6 bg-zinc-900 font-medium">
                  OEM Service
                </td>
                <td className="p-6 text-gray-300">
                  Logo, Packaging & Private Label
                </td>
              </tr>

              <tr>
                <td className="p-6 bg-zinc-900 font-medium">
                  MOQ
                </td>
                <td className="p-6 text-gray-300">
                  Contact Us For Details
                </td>
              </tr>

            </tbody>

          </table>

        </div>

      </section>

    </main>
  )
}
export default function GrillCleaningBrickPage() {
    return (
      <main className="bg-black text-white min-h-screen">
  
        {/* Hero Section */}
        <section className="pt-40 pb-24 px-6 border-b border-white/10">
  
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
  
            {/* Left Content */}
            <div>
  
              <p className="uppercase tracking-[0.3em] text-blue-500 mb-6 text-sm">
                Premium Cleaning Stone
              </p>
  
              <h1 className="text-4xl md:text-6xl font-bold leading-none mb-8">
                Grill Cleaning Brick
              </h1>
  
              <p className="text-gray-400 text-xl leading-9 mb-10">
                Heavy-duty pumice stone designed to remove grease, burnt food,
                rust and carbon buildup from grill grates safely and effectively.
              </p>
  
              <button className="border border-white px-10 py-4 rounded-full hover:bg-white hover:text-black transition duration-300">
                Request Quote
              </button>
  
            </div>
  
            {/* Right Image */}
            <div>
  
              <img
                src="/products/grill-cleaning-brick.png"
                alt="Grill Cleaning Brick"
                className="w-full max-h-[560px] object-cover rounded-3xl"
              />
  
            </div>
  
          </div>
  
        </section>
  
        {/* Features */}
        <section className="py-24 px-6 border-b border-white/10">
  
          <div className="max-w-7xl mx-auto">
  
            <p className="uppercase tracking-[0.3em] text-blue-500 mb-6 text-sm">
              Product Features
            </p>
  
            <h2 className="text-4xl md:text-6xl font-bold mb-16">
              Why Choose Our Cleaning Brick
            </h2>
  
            <div className="grid md:grid-cols-3 gap-10">
  
              <div className="border border-white/10 rounded-3xl p-10 bg-white/5">
                <h3 className="text-2xl font-semibold mb-5">
                  Natural Pumice
                </h3>
  
                <p className="text-gray-400 leading-8">
                  Made from eco-friendly volcanic pumice stone with no harsh
                  chemicals.
                </p>
              </div>
  
              <div className="border border-white/10 rounded-3xl p-10 bg-white/5">
                <h3 className="text-2xl font-semibold mb-5">
                  Powerful Cleaning
                </h3>
  
                <p className="text-gray-400 leading-8">
                  Easily removes carbon buildup, grease and burnt stains from
                  grill surfaces.
                </p>
              </div>
  
              <div className="border border-white/10 rounded-3xl p-10 bg-white/5">
                <h3 className="text-2xl font-semibold mb-5">
                  OEM Available
                </h3>
  
                <p className="text-gray-400 leading-8">
                  Support for private label, custom packaging and global wholesale
                  supply.
                </p>
              </div>
  
            </div>
  
          </div>
  
        </section>
  
        {/* Specifications */}
        <section className="py-24 px-6">
  
          <div className="max-w-5xl mx-auto">
  
            <p className="uppercase tracking-[0.3em] text-blue-500 mb-6 text-sm">
              Specifications
            </p>
  
            <h2 className="text-4xl md:text-6xl font-bold mb-16">
              Product Details
            </h2>
  
            <div className="border border-white/10 rounded-3xl overflow-hidden">
  
              <div className="grid grid-cols-2 border-b border-white/10">
                <div className="p-6 text-gray-400">Material</div>
                <div className="p-6">Natural Pumice Stone</div>
              </div>
  
              <div className="grid grid-cols-2 border-b border-white/10">
                <div className="p-6 text-gray-400">Usage</div>
                <div className="p-6">Grill Cleaning</div>
              </div>
  
              <div className="grid grid-cols-2 border-b border-white/10">
                <div className="p-6 text-gray-400">Color</div>
                <div className="p-6">Gray / Black</div>
              </div>
  
              <div className="grid grid-cols-2 border-b border-white/10">
                <div className="p-6 text-gray-400">OEM</div>
                <div className="p-6">Supported</div>
              </div>
  
              <div className="grid grid-cols-2">
                <div className="p-6 text-gray-400">MOQ</div>
                <div className="p-6">1000 PCS</div>
              </div>
  
            </div>
  
          </div>
  
        </section>
  
      </main>
    )
  }
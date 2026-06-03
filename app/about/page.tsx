export default function AboutPage() {
    return (
      <main className="bg-black text-white min-h-screen">
  
        {/* Hero Section */}
        <section className="px-6 py-28 text-center border-b border-white/10">
          
          <p className="text-blue-500 uppercase tracking-[0.3em] mb-4">
            About Flowell
          </p>
  
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8">
            Natural Pumice Stone
            <br />
            Cleaning Experts
          </h1>
  
          <p className="max-w-3xl mx-auto text-gray-400 text-lg leading-8">
            We specialize in premium pumice stone cleaning products
            for grill cleaning, toilet cleaning and OEM private label solutions.
          </p>
  
        </section>
  
        {/* Story Section */}
        <section className="px-6 py-24">
  
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
  
            {/* Left */}
            <div>
  
              <p className="text-blue-500 uppercase tracking-[0.3em] mb-4">
                Our Story
              </p>
  
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Built For Global
                <br />
                Cleaning Brands
              </h2>
  
              <p className="text-gray-400 leading-8 mb-6">
                Flowell provides high-quality pumice stone cleaning products
                for distributors, wholesalers and private label brands worldwide.
              </p>
  
              <p className="text-gray-400 leading-8">
                Our products are designed for effective stain removal,
                eco-friendly cleaning and long-lasting performance.
              </p>
  
            </div>
  
            {/* Right Card */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10">
  
              <div className="grid grid-cols-2 gap-10 text-center">
  
                <div>
                  <h3 className="text-5xl font-bold mb-3">15+</h3>
                  <p className="text-gray-400 uppercase tracking-wider">
                    Years Experience
                  </p>
                </div>
  
                <div>
                  <h3 className="text-5xl font-bold mb-3">30+</h3>
                  <p className="text-gray-400 uppercase tracking-wider">
                    Countries
                  </p>
                </div>
  
                <div>
                  <h3 className="text-5xl font-bold mb-3">100%</h3>
                  <p className="text-gray-400 uppercase tracking-wider">
                    Natural Pumice
                  </p>
                </div>
  
                <div>
                  <h3 className="text-5xl font-bold mb-3">OEM</h3>
                  <p className="text-gray-400 uppercase tracking-wider">
                    Solutions
                  </p>
                </div>
  
              </div>
  
            </div>
  
          </div>
  
        </section>
  
      </main>
    )
  }
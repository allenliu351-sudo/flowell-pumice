export default function Footer() {
    return (
      <footer className="bg-black border-t border-white/10 text-white px-6 py-16">
        
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
  
          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold mb-4 tracking-widest">
              FLOWELL
            </h2>
  
            <p className="text-gray-400 leading-7">
              Premium pumice stone cleaning solutions for global wholesale,
              OEM and private label partners.
            </p>
          </div>
  
          {/* Navigation */}
          <div>
            <h3 className="uppercase tracking-[0.2em] text-sm mb-5 text-gray-300">
              Navigation
            </h3>
  
            <div className="flex flex-col gap-3 text-gray-400">
              <a href="/">Home</a>
              <a href="/products">Products</a>
              <a href="/about">About</a>
              <a href="/contact">Contact</a>
            </div>
          </div>
  
          {/* Products */}
          <div>
            <h3 className="uppercase tracking-[0.2em] text-sm mb-5 text-gray-300">
              Products
            </h3>
  
            <div className="flex flex-col gap-3 text-gray-400">
              <p>Grill Cleaning Brick</p>
              <p>Toilet Cleaning Stone</p>
              <p>Kitchen Cleaning Block</p>
              <p>OEM Solutions</p>
            </div>
          </div>
  
          {/* Contact */}
          <div>
            <h3 className="uppercase tracking-[0.2em] text-sm mb-5 text-gray-300">
              Contact
            </h3>
  
            <div className="flex flex-col gap-3 text-gray-400">
              <p>service@flowell.com</p>
              <p>+86 000 0000 0000</p>
              <p>Global OEM Supply</p>
            </div>
          </div>
  
        </div>
  
        {/* Bottom */}
        <div className="border-t border-white/10 mt-16 pt-8 text-center text-gray-500 text-sm">
          © 2025 FLOWELL. All rights reserved.
        </div>
  
      </footer>
    )
  }
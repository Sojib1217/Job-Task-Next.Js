export default function Hero() {
  return (
    <section className="bg-gradient to-r from-gray-900 to-black text-white">
      <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-10">
        
        {/* Left Content */}
        <div className="lg:w-1/2">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            Welcome to <span className="text-blue-400">MobileShop</span>
          </h1>
          <p className="text-gray-800 mb-6">
            Discover the best mobile phones at amazing prices.  
            Explore top brands, compare specs, and buy your next phone in one place.
          </p>

          <div className="flex gap-4">
            <a
              href="/items"
              className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg font-semibold"
            >
              Explore Mobiles
            </a>

           
          </div>

          <div className="mt-6 text-black">
            <p>🔥 Featured: iPhone 17 Pro Max, Samsung S25 Ultra, Xiaomi 17 Ultra</p>
          </div>
        </div>

        {/* Right Image */}
        <div className="lg:w-1/2">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <img
              src="https://i.ibb.co.com/CsnBGmpH/bagus-hernawan-A6-Jx-K37-Il-Po-unsplash.jpg"
              alt="Mobile hero"
              className="w-full rounded-xl"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

import mobiles from "@/data/mobile.json";
import Link from "next/link";

export default async function MobileDetails({ params }) {
  const { id } = await params;
  const mobile = mobiles.find((m) => String(m.id) === String(id));

  if (!mobile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-100 to-indigo-100">
        <h1 className="text-3xl font-bold text-gray-700">Mobile not found</h1>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-200 via-white to-indigo-200">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* LEFT SIDE IMAGE */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-black/20" />
            <img
              src={mobile.image}
              alt={mobile.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* RIGHT SIDE DETAILS */}
          <div className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-8">
            <h1 className="text-4xl font-extrabold mb-3 text-gray-900">
              {mobile.name}
            </h1>

            <p className="text-gray-700 mb-6 leading-relaxed">
              {mobile.description}
            </p>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-bold text-black">
                ৳ {mobile.price}
              </span>
              <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full font-semibold">
                ⭐ {mobile.rating} Rating
              </span>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-lg mb-2">Key Features</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                {mobile.features?.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4">
              <button className="px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition">
                Add to Cart
              </button>

              <button className="px-6 py-3 border border-black rounded-full hover:bg-black hover:text-white transition">
                Buy Now
              </button>
            </div>

            <div className="mt-8 text-gray-500">
              <span className="font-semibold text-gray-800">Note:</span> This is a mock data based shop.
            </div>
          </div>
        </div>
      </div>
      <div className="items-center justify-center flex pb-10">

      <Link href={'/items'} className="mt-4 text-center inline-block bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition">
      Back to Mobiles List
      </Link>
      </div>
    </main>
  );
}

import Link from "next/link";
import mobiles from "../data/mobile.json";

export default function TopMobiles() {
  const topMobiles = mobiles.slice(0, 3);

  return (
    <section className="py-16 bg-gradient-to-b from-sky-100 to-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-6">
          Top <span className="text-blue-500">Mobiles</span>
        </h2>
        <p className="text-gray-500 text-center mb-10">
          Explore our best selling mobiles with great offers.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {topMobiles.map((mobile) => (
            <div
              key={mobile.id}
              className="group border rounded-3xl p-6 bg-white shadow-sm overflow-hidden transform transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={mobile.image}
                  alt={mobile.name}
                  className="w-full h-56 object-cover rounded-2xl transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />
              </div>

              <h3 className="text-xl font-bold mt-4 mb-2 text-gray-900">
                {mobile.name}
              </h3>

              <div className="flex items-center justify-between mb-4">
                <span className="text-yellow-500 font-semibold">
                  ⭐ {mobile.rating}
                </span>
                <span className="text-blue-500 font-bold text-lg">
                  ৳ {mobile.price}
                </span>
              </div>

              <Link
                href={`/items/${mobile.id}`}
                className="inline-block bg-black text-white px-4 py-2 rounded-full font-semibold transition duration-300 hover:bg-gray-800"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

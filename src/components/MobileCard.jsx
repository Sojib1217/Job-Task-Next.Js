import Link from "next/link";

export default function MobileCard({ mobile }) {
  return (
    <div className="group border rounded-2xl bg-white shadow-sm overflow-hidden transform transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
      
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={mobile.image}
          alt={mobile.name}
          className="w-full h-56 object-cover rounded-t-2xl transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-bold mb-2 text-gray-900">{mobile.name}</h3>
        <p className="text-gray-500 mb-4">
          {mobile.description.slice(0, 60)}...
        </p>

        <div className="flex items-center justify-between">
          <span className="text-blue-600 font-bold text-lg">
            ৳ {mobile.price}
          </span>

          <Link
            href={`/items/${mobile.id}`}
            className="px-4 py-2 rounded-full bg-black text-white font-semibold transition duration-300 hover:bg-gray-800"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

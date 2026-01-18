import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="py-16 bg-blue-400">
      <div className="max-w-6xl mx-auto px-6 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to buy your next mobile?</h2>
        <p className="mb-6">
          Login and explore the best mobile collection. Get exclusive offers and fast delivery.
        </p>

        <Link href="/items">
          <button className="bg-white text-blue-600 px-6 py-3 rounded font-bold hover:bg-black hover:text-white">
            Browse Mobiles
          </button>
        </Link>
      </div>
    </section>
  );
}

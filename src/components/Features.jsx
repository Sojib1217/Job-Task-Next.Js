export default function Features() {
  const features = [
    {
      title: "Fast Delivery",
      desc: "Get your mobile delivered within 24 hours in major cities.",
      icon: "🚚",
    },
    {
      title: "Best Price",
      desc: "We offer competitive prices on all top brands.",
      icon: "💰",
    },
    {
      title: "Verified Products",
      desc: "All products are verified and come with warranty.",
      icon: "✔️",
    },
    {
      title: "Easy Returns",
      desc: "Hassle-free returns within 7 days of purchase.",
      icon: "↩️",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6  ">
        <h2 className="text-3xl font-bold text-center mb-6">
          Why Choose <span className="text-blue-500">MobileShop</span>
        </h2>
        <p className="text-gray-500 text-center mb-10">
          Best deals, verified products, and fast delivery — everything in one place.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="border rounded-xl p-6 hover:shadow-2xl transition hover:bg-sky-200"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="font-bold text-xl mb-2">{feature.title}</h3>
              <p className="text-gray-500">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

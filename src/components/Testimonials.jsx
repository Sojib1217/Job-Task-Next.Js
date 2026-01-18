export default function Testimonials() {
  const reviews = [
    {
      name: "Ayesha Rahman",
      role: "Student",
      review: "Great mobile collection and fast delivery. Very satisfied with the quality!",
    },
    {
      name: "Sabbir Hossain",
      role: "Designer",
      review: "Amazing phones at affordable prices. UI is clean and easy to use.",
    },
    {
      name: "Rina Akter",
      role: "Business Owner",
      review: "Customer support was very helpful. I got the best deal for my new phone!",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-6">Customer <span className="text-blue-500">Reviews</span></h2>
        <p className="text-gray-500 text-center mb-10">
          See what our customers are saying about our mobile shop.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((item, index) => (
            <div key={index} className="border rounded-xl p-6 bg-gray-50 hover:shadow-2xl transition hover:bg-sky-200   ">
              <h3 className="font-bold text-lg">{item.name}</h3>
              <p className="text-gray-400 text-sm mb-3">{item.role}</p>
              <p className="text-gray-600">{item.review}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

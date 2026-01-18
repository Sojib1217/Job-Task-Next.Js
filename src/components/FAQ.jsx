export default function FAQ() {
  const faqs = [
    {
      question: "Do you offer warranty?",
      answer: "Yes, all products come with official manufacturer warranty as mentioned in the product description.",
    },
    {
      question: "How long does delivery take?",
      answer: "Delivery usually takes 2–4 business days depending on your location.",
    },
    {
      question: "Do you accept returns?",
      answer: "Yes, returns are accepted within 7 days if the product is damaged or not as described.",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-6">Frequently <span className="text-blue-500">Asked Questions</span></h2>

        <div className="space-y-4">
          {faqs.map((item, index) => (
            <div key={index} className="border rounded-xl p-6 bg-white">
              <h3 className="font-bold text-lg">{item.question}</h3>
              <p className="text-gray-600 mt-2">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

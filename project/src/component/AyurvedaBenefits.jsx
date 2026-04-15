function AyurvedaBenefits() {
  return (
    <section className="bg-green-50 py-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-green-800 mb-8 text-center">
          Why Choose Ayurvedic Remedies?
        </h2>

        {/* Benefits List */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="font-semibold text-green-700 mb-2">🌿 Natural Healing</h3>
            <p className="text-gray-600 text-sm">
              Herbal formulations crafted from nature’s ingredients, gentle yet effective.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="font-semibold text-green-700 mb-2">🌿 Root Cause Treatment</h3>
            <p className="text-gray-600 text-sm">
              Focuses on eliminating the underlying imbalance, not just symptoms.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="font-semibold text-green-700 mb-2">🌿 Holistic Approach</h3>
            <p className="text-gray-600 text-sm">
              Supports body, mind, and spirit for complete well‑being.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="font-semibold text-green-700 mb-2">🌿 Safe & Long‑Term</h3>
            <p className="text-gray-600 text-sm">
              Free from harmful chemicals, suitable for everyday use.
            </p>
          </div>
        </div>

        {/* Health Conditions */}
        <h3 className="text-2xl font-semibold text-green-700 mb-6 text-center">
          Common Conditions Ayurveda Helps With
        </h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700 mb-12">
          <li>• Digestive issues: acidity, bloating, indigestion</li>
          <li>• Weak immunity & frequent infections</li>
          <li>• Respiratory allergies & asthma</li>
          <li>• Stress, anxiety, and sleep problems</li>
          <li>• Joint pain, stiffness, and inflammation</li>
          <li>• Skin concerns: acne, dryness, dullness</li>
        </ul>

        {/* FAQ Section */}
        <h3 className="text-2xl font-semibold text-green-700 mb-6 text-center">
          Frequently Asked Questions
        </h3>
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h4 className="font-semibold text-green-700">1. What are Ayurvedic medicines used for?</h4>
            <p className="text-gray-600 text-sm">
              They are used for a wide range of health concerns including digestion, stress relief, joint care, and skin health.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h4 className="font-semibold text-green-700">2. Are they safe for long‑term use?</h4>
            <p className="text-gray-600 text-sm">
              Yes, when taken as directed, Ayurvedic remedies are safe and gentle for regular use.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h4 className="font-semibold text-green-700">3. How do they work?</h4>
            <p className="text-gray-600 text-sm">
              By restoring balance in the body and addressing the root cause of illness.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h4 className="font-semibold text-green-700">4. Why prefer Ayurveda over modern medicines?</h4>
            <p className="text-gray-600 text-sm">
              Ayurveda offers natural, holistic relief with minimal side effects compared to chemical‑based options.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h4 className="font-semibold text-green-700">5. Can I combine Ayurveda with other treatments?</h4>
            <p className="text-gray-600 text-sm">
              Generally safe, but it’s best to consult a doctor for compatibility with ongoing medications.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AyurvedaBenefits;

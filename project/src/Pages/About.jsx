function About() {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h2 className="text-3xl font-semibold text-green-800">About Us</h2>

      <p className="text-gray-700 text-lg">
        🌿 <strong>Shree Dadhimati Ayurvedic Store</strong> is a trusted name in Ayurveda with over <strong>15 years of experience</strong> serving our community. We provide authentic, high-quality ayurvedic products for your health and wellness.
      </p>

      <p className="text-gray-700 text-lg">
        Our mission is to offer <strong>pure and effective Ayurvedic remedies</strong> while maintaining the traditional values and trust that have been passed down for generations.
      </p>

      <ul className="list-disc list-inside text-gray-700 text-lg space-y-1">
        <li>✔ 15+ Years of Experience</li>
        <li>✔ Trusted Ayurvedic Products</li>
        <li>✔ Genuine Consultation</li>
        <li>✔ Affordable Prices</li>
      </ul>
      {/* Founder Story / Team */}
<section className="bg-green-50 p-6 rounded-lg shadow-md mt-8">
  <h3 className="text-2xl font-semibold text-green-800 mb-4">Our Founder</h3>
  
  <div className="flex flex-col md:flex-row items-center gap-6">
    {/* Founder Image */}
    <img
      src="https://via.placeholder.com/150"
      alt="Founder"
      className="w-36 h-36 rounded-full object-cover shadow-lg"
    />

    {/* Founder Text */}
    <div className="text-gray-700 text-lg space-y-2">
      <p>
        🌿 Meet <strong>Shashikant Sharma </strong>, the visionary behind Shree Dadhimati Ayurvedic Store.
        With over 15 years of experience in authentic Ayurveda, he started this store with a mission to bring pure, effective herbal remedies to the community.
      </p>
      <p>
        Our founder believes in <strong>quality, trust, and customer care</strong>, and personally oversees every step of product selection and consultation.
      </p>
    </div>
  </div>
</section>
{/* Our Process */}
<section className="mt-12 max-w-5xl mx-auto p-6">
  <h3 className="text-2xl font-semibold text-green-800 mb-6">Our Process</h3>

  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
    {/* Step 1 */}
    <div className="bg-white p-4 rounded-lg shadow-md text-center transform transition duration-300 hover:scale-105 hover:shadow-xl">
      <div className="text-green-700 text-3xl mb-2">🌿</div>
      <h4 className="font-semibold text-lg mb-1">Harvest</h4>
      <p className="text-gray-700 text-sm">Selecting pure herbs from trusted sources.</p>
    </div>

    {/* Step 2 */}
    <div className="bg-white p-4 rounded-lg shadow-md text-center transform transition duration-300 hover:scale-105 hover:shadow-xl">

      <div className="text-green-700 text-3xl mb-2">⚗️</div>
      <h4 className="font-semibold text-lg mb-1">Manufacture</h4>
      <p className="text-gray-700 text-sm">Traditional Ayurvedic methods for effective remedies.</p>
    </div>

    {/* Step 3 */}
    <div className="bg-white p-4 rounded-lg shadow-md text-center transform transition duration-300 hover:scale-105 hover:shadow-xl">

      <div className="text-green-700 text-3xl mb-2">✅</div>
      <h4 className="font-semibold text-lg mb-1">Quality Check</h4>
      <p className="text-gray-700 text-sm">Ensuring purity and potency in every batch.</p>
    </div>

    {/* Step 4 */}
    <div className="bg-white p-4 rounded-lg shadow-md text-center transform transition duration-300 hover:scale-105 hover:shadow-xl">

      <div className="text-green-700 text-3xl mb-2">📦</div>
      <h4 className="font-semibold text-lg mb-1">Delivery</h4>
      <p className="text-gray-700 text-sm">Fast and safe delivery to our valued customers.</p>
    </div>
  </div>
</section>
{/* Testimonials */}
<section className="mt-12 bg-green-50 p-6 rounded-lg shadow-md max-w-5xl mx-auto">
  <h3 className="text-2xl font-semibold text-green-800 mb-6">What Our Customers Say</h3>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    {/* Testimonial 1 */}
    <div className="bg-white p-4 rounded-lg shadow-md">
      <p className="text-gray-700 mb-2">
        "🌿 Amazing quality products! My family has been using them for years and we trust Shree Dadhimati completely."
      </p>
      <h4 className="font-semibold text-green-700">– Ramesh Sharma</h4>
    </div>

    {/* Testimonial 2 */}
    <div className="bg-white p-4 rounded-lg shadow-md">
      <p className="text-gray-700 mb-2">
        "The founder’s personal touch and guidance make this store stand out. Highly recommended for authentic Ayurveda."
      </p>
      <h4 className="font-semibold text-green-700">– Priya Verma</h4>
    </div>

    {/* Testimonial 3 */}
    <div className="bg-white p-4 rounded-lg shadow-md">
      <p className="text-gray-700 mb-2">
        "Excellent customer service and genuine products. I trust them for all my Ayurvedic needs."
      </p>
      <h4 className="font-semibold text-green-700">– Anil Mehta</h4>
    </div>

    {/* Testimonial 4 */}
    <div className="bg-white p-4 rounded-lg shadow-md">
      <p className="text-gray-700 mb-2">
        "Reliable, authentic, and premium quality. Shree Dadhimati Ayurvedic Store is my go-to for herbal remedies."
      </p>
      <h4 className="font-semibold text-green-700">– Sunita Gupta</h4>
    </div>
  </div>
</section>
{/* Awards / Certificates */}
<section className="mt-12 max-w-5xl mx-auto p-6">
  <h3 className="text-2xl font-semibold text-green-800 mb-6">Awards & Certificates</h3>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {/* Award 1 */}
    <div className="bg-white p-4 rounded-lg shadow-md flex flex-col items-center text-center hover:shadow-xl transition duration-300">
      <img
        src="https://via.placeholder.com/100"
        alt="Award 1"
        className="mb-2"
      />
      <h4 className="font-semibold text-green-700">Best Ayurvedic Store 2019</h4>
    </div>

    {/* Award 2 */}
    <div className="bg-white p-4 rounded-lg shadow-md flex flex-col items-center text-center hover:shadow-xl transition duration-300">
      <img
        src="https://via.placeholder.com/100"
        alt="Award 2"
        className="mb-2"
      />
      <h4 className="font-semibold text-green-700">Certified Organic Products</h4>
    </div>

    {/* Award 3 */}
    <div className="bg-white p-4 rounded-lg shadow-md flex flex-col items-center text-center hover:shadow-xl transition duration-300">
      <img
        src="https://via.placeholder.com/100"
        alt="Award 3"
        className="mb-2"
      />
      <h4 className="font-semibold text-green-700">Trusted by Customers 2021</h4>
    </div>
  </div>
</section>


    </div>
    
  );
}

export default About;

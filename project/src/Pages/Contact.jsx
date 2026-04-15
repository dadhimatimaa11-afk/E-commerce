
import React, { useState } from "react";
import axios from "axios";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/contact", form);
      alert("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      alert("Failed to send message");
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-12">
      <section className="text-center">
        <h2 className="text-3xl font-semibold text-green-800 mb-2">Get in Touch</h2>
        <p className="text-gray-700">
          Have questions or want to order? Fill the form below or reach us on WhatsApp directly.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow-md space-y-4"
        >
          <div>
            <label className="block text-gray-700 font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-700 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-700 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your Message"
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-700 focus:outline-none"
              rows="4"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-green-700 text-white px-6 py-2 rounded-full hover:bg-green-800 transition"
          >
            Send Message
          </button>
        </form>

        {/* WhatsApp + Map */}
        <div className="flex flex-col gap-6">
          <a
            href="https://wa.me/919783865031"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-700 text-white px-6 py-3 rounded-full text-center hover:bg-green-800 transition"
          >
            💬 Chat with us on WhatsApp
          </a>

          <div className="w-full h-64 rounded-lg overflow-hidden shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?...your-map-url..."
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;

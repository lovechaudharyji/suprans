
import React, { useState, useEffect } from "react";
import axios from "axios";
import AOS from "aos";
import "aos/dist/aos.css";

import rectangle from "../../assets/images/Rectanglerobot.png";
import Store from "../../assets/images/Store.png";
import Bag from "../../assets/images/Bag.png";
export const CallbackForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    city: "",
    services: "", // ✅ Added services field
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-out", once: true });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const airtableUrl = `https://api.airtable.com/v0/${import.meta.env.VITE_AIRTABLE_BASE_ID}/${import.meta.env.VITE_AIRTABLE_TABLE_NAME}`;

    try {
      await axios.post(
        airtableUrl,
        {
          fields: {
            Name: formData.name,
            Mobile: formData.mobile,
            Email: formData.email,
            City: formData.city,
            Services: formData.services, // ✅ Send to Airtable
          },
        },
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_AIRTABLE_TOKEN}`,
            "Content-Type": "application/json",
          },
        }
      );

      alert("Form submitted successfully!");
      setFormData({ name: "", mobile: "", email: "", city: "", services: "" });
    } catch (error) {
      console.error("Error submitting to Airtable:", error.response?.data || error.message);
      alert("Failed to submit form. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative bg-white py-10 px-4" data-aos="fade-up">
      <div className="bg-red-600 text-white text-center font-semibold py-2 rounded-t-lg max-w-4xl mx-auto">
        Fill the form and just wait, we will contact you soon
      </div>

      <img
        src={Store}
        alt="Machine Icon"
        className="absolute top-2 right-3 w-10 md:w-40 z-10 transition-transform duration-300 hover:scale-110 hover:rotate-6 cursor-pointer"
      />
      <img
        src={Bag}
        alt="Shopping Bag"
        className="absolute bottom-0 left-6 w-16 md:w-20 z-10 transition-transform duration-300 hover:scale-110 hover:-rotate-6 cursor-pointer"
      />

      <div className="border-2 border-red-500 rounded-b-lg max-w-4xl mx-auto flex flex-col md:flex-row overflow-hidden mt-2 relative z-0 bg-white">
        <div className="md:w-1/2 w-full">
          <img
            src={rectangle}
            alt="Robot"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="md:w-1/2 w-full p-6 space-y-4 flex flex-col justify-center">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">Name:</label>
              <input
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border-2 border-red-500 rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">Mobile:</label>
              <input
                name="mobile"
                type="tel"
                value={formData.mobile}
                onChange={handleChange}
                required
                className="w-full border-2 border-red-500 rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">Email:</label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border-2 border-red-500 rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">City:</label>
              <input
                name="city"
                type="text"
                value={formData.city}
                onChange={handleChange}
                required
                className="w-full border-2 border-red-500 rounded px-3 py-2"
              />
            </div>

            {/* ✅ Services Dropdown with 4 Options */}
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">Services:</label>
              <select
                name="services"
                value={formData.services}
                onChange={handleChange}
                required
                className="w-full border-2 border-red-500 rounded px-3 py-2"
              >
                <option value="">Select a service</option>
                <option value="Repair">Repair</option>
                <option value="Installation">Installation</option>
                <option value="Consultation">Consultation</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>

            <div className="text-center font-bold text-red-600 text-xl">
              Request a <span className="text-3xl">CALLBACK</span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-full mt-2 transition-colors duration-300 hover:shadow-lg ${
                loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Submitting..." : "SUBMIT"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

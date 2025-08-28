
import React from "react";
import { FaUser, FaPhoneAlt, FaEnvelope, FaCity, FaBoxes } from "react-icons/fa";

const BulkEnquiryForm = () => {
  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-start bg-gradient-to-br from-gray-50 to-red-50 py-12">
      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-3 tracking-wide">
        Want <span className="text-red-600 italic">LA BELLA MONTE</span> in Bulk?
      </h1>
      <p className="text-center mb-8 text-base text-gray-600">
        Fill the form below and we’ll get back to you
      </p>

      {/* Form Container */}
      <div className="w-[90%] max-w-md bg-white border border-red-200 shadow-xl rounded-2xl p-8">
        <h2 className="text-center font-bold text-xl mb-6 text-gray-800">
          Enquire about Watch
        </h2>

        <form className="space-y-5">
          {/* Input Group */}
          {[
            { label: "Name", icon: <FaUser className="text-red-600" /> },
            { label: "Mobile no:", icon: <FaPhoneAlt className="text-red-600" /> },
            { label: "Email:", icon: <FaEnvelope className="text-red-600" /> },
            { label: "City:", icon: <FaCity className="text-red-600" /> },
            { label: "Quantity:", icon: <FaBoxes className="text-red-600" /> },
          ].map((field, index) => (
            <div
              key={index}
              className="flex items-center border border-gray-300 rounded-lg px-3 py-2 focus-within:border-red-600 transition"
            >
              <span className="mr-3 text-lg">{field.icon}</span>
              <input
                type="text"
                placeholder={field.label}
                className="flex-1 bg-transparent focus:outline-none text-gray-700"
              />
            </div>
          ))}

          {/* Checkbox */}
          <div className="flex items-center text-sm mt-2">
            <input type="checkbox" id="terms" className="mr-2 accent-red-600" />
            <label htmlFor="terms" className="text-gray-700">
              I accept the{" "}
              <a href="#" className="text-red-600 font-medium underline">
                Terms & Conditions
              </a>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-red-600 text-white font-semibold py-3 rounded-full mt-4 hover:bg-red-700 shadow-md transition transform hover:scale-[1.02]"
          >
            SUBMIT
          </button>
        </form>
      </div>
    </div>
  );
};

export default BulkEnquiryForm;

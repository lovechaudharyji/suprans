
import React, { useEffect } from "react";
import { FaCheckCircle } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import Brandsup from "../../assets/images/brandsup.png"
import Brandsup2 from "../../assets/images/B1.png"
import { Link } from "react-router-dom";

const DealsSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div
      className="max-w-7xl mx-auto px-4 pt-16 grid grid-cols-1 md:grid-cols-3 gap-8 items-start"
      data-aos="fade-up"
    >
      {/* Left Side Content */}
      <div className="md:col-span-2 space-y-6" data-aos="fade-right" data-aos-delay="100">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold leading-snug">
          Grab deals on ecomm tools to <br className="hidden sm:block" /> start your new business!
        </h2>

        <p className="text-sm sm:text-base">
          <span className="bg-red-600 text-white px-2 py-1 rounded-md font-semibold">
            Save $299
          </span>{" "}
          with deals on essential business tools
        </p>

        {/* Placeholder for chart image */}
        <div className="relative bg-[#1E1E3F] rounded-xl h-48 sm:h-56 md:h-80 flex items-center justify-center w-195">
          <p className="text-white text-xs sm:text-sm"> <img className="h-80 w-190" src={Brandsup} alt="" /> </p>
          <span className="absolute -bottom-3 left-4 bg-red-600 text-white text-[10px] sm:text-xs px-2 sm:px-3 py-1 rounded-full">
            Stats for the day
          </span>
        </div>
      </div>

      {/* Right Card */}
      <div
        className="bg-red-100 rounded-2xl p-4 text-center relative cursor-pointer hover:shadow-lg hover:scale-[1.03] transition-transform duration-300"
        data-aos="fade-left"
        data-aos-delay="200"
      >
        {/* Image Placeholder */}
        <div className="w-full h-48 sm:h-56 md:h-70 bg-gray-300 rounded-xl mb-4 flex items-center justify-center">
          <p className="text-xs sm:text-sm text-gray-600"><img className="h-70 w-90 rounded-2xl"  src={Brandsup2} alt="" /></p>
        </div>

        <h3 className="font-semibold text-base sm:text-lg mb-2 text-red-700">
          Get the Mr. Suprans Deal Pack
        </h3>

        <div className="text-xs sm:text-sm text-left space-y-2 text-red-700 font-medium px-1 sm:px-2">
          <div className="flex items-center gap-2">
            <FaCheckCircle className="text-red-600 flex-shrink-0" />
            Save up to $299
          </div>
          <div className="flex items-center gap-2">
            <FaCheckCircle className="text-red-600 flex-shrink-0" />
            Get resources for free
          </div>
          <div className="flex items-center gap-2">
            <FaCheckCircle className="text-red-600 flex-shrink-0" />
            No Credit Card Required
          </div>
        </div>

        {/* CTA Button */}
<a
  href="https://connect.suprans.in/#/lumbeeinternationalpvtltd"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-6 border border-red-600 text-red-600 px-4 sm:px-5 py-2 rounded-full font-medium text-sm sm:text-base hover:bg-red-600 hover:text-white transition w-full sm:w-auto inline-block text-center"
>
  Book a Personal VideoCall Now!
</a>
      </div>
    </div>
  );
};

export default DealsSection;


import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";

const GrowSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div
      className="bg-red-600 text-white px-4 sm:px-6 py-10 sm:py-12 md:py-16"
      data-aos="fade-up"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-6 sm:gap-8">

        {/* Left Side Text */}
        <div
          className="text-left space-y-1 md:space-y-2"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div className="text-sm sm:text-base md:text-3xl font-light">Build</div>
          <div className="text-2xl sm:text-3xl md:text-5xl font-bold">GROW</div>
          <div className="text-sm sm:text-base md:text-3xl font-light">Earn</div>
        </div>

        {/* Right Side Content */}
        <div
          className="text-white max-w-xl text-center md:text-left space-y-3 sm:space-y-4"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <p className="text-xs sm:text-sm md:text-2xl font-light">
            You don't just want to exist in the market — you want to own a space in the customer's mind.
            That’s the power of a strong brand.
          </p>
      <Link
  to="/contactform1"
  className="bg-white text-red-600 px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-medium
    hover:bg-red-100 hover:scale-105 transition transform duration-300 w-full sm:w-auto md:ml-[100px] inline-block"
>
  Start Branding Now
</Link>
        </div>

      </div>
    </div>
  );
};

export default GrowSection;


import React, { useEffect } from "react";
import shopifyLogo from "../../assets/images/bagsopify.jpeg";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";

export default function ShopifyBanner() {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  return (
    <div
      className="bg-[#52763e] w-full flex flex-col md:flex-row items-center justify-between px-4 md:px-16 py-6 md:py-0 text-white gap-4 md:gap-0"
      data-aos="fade-up"
    >
      {/* Left Text */}
      <div
        className="flex flex-col text-center md:text-left text-base md:text-4xl font-medium leading-tight"
        data-aos="fade-right"
      >
        <span>Built Your</span>
        <span className="font-bold text-white">
          <span className="text-[#96d000]">SHOPIFY</span> Store
        </span>
        <span className="font-semibold">NOW!!</span>
      </div>

      {/* Center Logo & Brand */}
      <div
        className="flex items-center space-x-3 cursor-pointer"
        data-aos="zoom-in"
        data-aos-delay="300"
      >
        <img
          src={shopifyLogo}
          alt="Shopify Logo"
          className="w-20 md:w-32 max-h-16 md:max-h-20 object-contain transition-transform duration-500 hover:rotate-6 hover:scale-110"
        />
        <span
          className="text-black font-bold text-xl md:text-6xl transition-colors duration-500 hover:text-[#96d000]"
        >
          shopify <span className="font-normal italic">partners</span>
        </span>
      </div>

      {/* Right Button */}
      <div
        className="flex flex-col items-center md:items-end text-center md:text-right"
        data-aos="fade-left"
      >
        <span className="text-xs md:text-lg mb-2">
          Build Your Store With Us For Absolutely FREE
        </span>
       <Link
  to="/contactform1"
  className="bg-white text-[#4f6f3e] text-xs md:text-sm px-4 py-1 rounded-full font-medium transition-transform duration-300 hover:bg-gray-100 hover:scale-110 hover:shadow-lg h-8 md:h-10 flex items-center justify-center"
>
  Start Your Business →
</Link>
      </div>
    </div>
  );
}

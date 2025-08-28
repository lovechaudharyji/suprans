
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function DigitalProductFreedom() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <>
      {/* Floating + Hover Animation */}
      <style>
        {`
          @keyframes float {
            0% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-8px);
            }
            100% {
              transform: translateY(0px);
            }
          }

          .float-animation {
            animation: float 4s ease-in-out infinite;
          }
        `}
      </style>

      <div
        className="bg-gradient-to-b from-[#350000] to-[#730000] flex flex-col md:flex-row justify-between items-center px-6 md:px-20 py-10 text-white font-sans"
        data-aos="fade-up"
      >
        {/* Left Section */}
        <div className="max-w-xl space-y-6" data-aos="fade-right">
          <h1 className="text-3xl md:text-4xl font-bold leading-snug">
            You’re building the right{" "}
            <span className="text-white">path — digital products set you free</span>
          </h1>

          <ul className="space-y-4 text-2xl">
            <li className="flex items-start" data-aos="fade-up" data-aos-delay="100">
              <span className="text-green-400 mr-3 text-3xl">✔</span>
              You earn without clocking in or out — income flows even when you rest.
            </li>
            <li className="flex items-start" data-aos="fade-up" data-aos-delay="200">
              <span className="text-green-400 mr-3 text-3xl">✔</span>
              Your time is yours — work from anywhere, whenever you choose.
            </li>
            <li className="flex items-start" data-aos="fade-up" data-aos-delay="300">
              <span className="text-green-400 mr-3 text-3xl">✔</span>
              No manager, no meetings, just complete focus on your vision.
            </li>
            <li className="flex items-start" data-aos="fade-up" data-aos-delay="400">
              <span className="text-green-400 mr-3 text-3xl">✔</span>
              Your growth depends on creativity, not hours worked.
            </li>
          </ul>
        </div>

        {/* Right Section (Diagonal Bar Graph) */}
        <div
          className="relative mt-10 md:mt-0 w-full md:w-1/3 h-[250px] md:h-[300px] flex items-center justify-center"
          data-aos="zoom-in-left"
        >
          {/* Diagonal Bar */}
          <div
            className="w-[15px] md:w-[25px] h-[350px] sm:h-[450px] md:h-[650px] bg-gradient-to-b from-green-600 to-gray-300 rotate-[130deg] rounded-full shadow-lg transition-transform duration-500 hover:scale-105 float-animation"
            title="Money vs Time"
          ></div>

          {/* Labels */}
          <div className="absolute -top-4 sm:-top-6 right-0 translate-x-4 sm:translate-x-6 md:translate-x-10 text-xs sm:text-base md:text-4xl whitespace-nowrap">
            <span>Money Earned</span>
          </div>
          <div className="absolute -bottom-4 sm:-bottom-6 left-0 -translate-x-4 sm:-translate-x-6 md:-translate-x-10 text-xs sm:text-base md:text-4xl whitespace-nowrap">
            <span>Time Working</span>
          </div>
        </div>
      </div>
    </>
  );
}

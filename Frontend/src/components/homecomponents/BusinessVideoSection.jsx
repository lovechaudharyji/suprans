
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom"; // 👈 import Link

export default function BusinessVideoSection() {
  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-out", once: true });
  }, []);

  return (
    <div className="bg-white py-10">
      {/* VIDEO BOX */}
      <div
        className="w-full flex justify-center mb-10"
        data-aos="fade-up"
      >
        <div
          className="w-full max-w-3xl border-t-2 border-b-2 border-red-500 overflow-hidden 
                        transition-transform duration-300 hover:scale-105 cursor-pointer"
        >
          <iframe
            className="w-full h-[200px] sm:h-[280px] md:h-[320px]"
            src="https://www.youtube.com/embed/4OvotVfyhnA"
            title="Sample Business Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>

      {/* CTA Section */}
      <div
        className="bg-red-600 text-white px-6 md:px-20 py-8 flex flex-col md:flex-row justify-between items-center"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <h2 className="text-xl md:text-4xl font-semibold">
            Start, Run and Grow your Business
          </h2>
          <h2 className="text-4xl">in United States</h2>
        </div>
        <div className="text-sm md:text-base max-w-md text-center md:text-left">
          <p className="mb-3">
            Get your U.S. company today. With our expert support at every step,
            we make it easy to get your company online and running smoothly.
          </p>

          {/* 👇 Redirect with Link */}
          <Link
            to="/usllc"
            className="bg-white text-red-600 font-semibold py-2 px-4 rounded-3xl hover:bg-gray-100 transition inline-block"
          >
            Start Your US LLC
          </Link>
        </div>
      </div>
    </div>
  );
}

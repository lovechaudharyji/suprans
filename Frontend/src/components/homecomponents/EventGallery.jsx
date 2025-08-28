
import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import img1 from "../../assets/images/p1.png";
import img2 from "../../assets/images/p2.png";
import img3 from "../../assets/images/p3.png";
import img4 from "../../assets/images/p4.png";
import img5 from "../../assets/images/p5.png";
import img6 from "../../assets/images/p6.png";
import img7 from "../../assets/images/p7.png";

const images = [img1, img2, img3, img4, img5, img6, img7];

export default function EventGallery() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
      mirror: false,
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const getPositionClass = (index) => {
    const diff = (index - current + images.length) % images.length;
    switch (diff) {
      case 0:
        return "z-30 scale-100 opacity-100";
      case 1:
        return "translate-x-[180px] z-20 scale-90 opacity-70";
      case 2:
        return "translate-x-[360px] z-10 scale-75 opacity-50";
      case images.length - 1:
        return "-translate-x-[180px] z-20 scale-90 opacity-70";
      case images.length - 2:
        return "-translate-x-[360px] z-10 scale-75 opacity-50";
      default:
        return "opacity-0 pointer-events-none";
    }
  };

  return (
    <div className="flex flex-col items-center py-5 bg-white">
      {/* Title */}
      <h2 className="text-5xl font-semibold mb-10" data-aos="fade-down">
        <span className="text-red-600 font-bold">EVENT</span> Gallery
      </h2>

      {/* Images container */}
      <div
        className="relative w-[1000px] h-[350px] flex items-center justify-center overflow-hidden"
        data-aos="fade-up"
      >
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`event-${index}`}
            className={`absolute rounded-xl shadow-xl object-cover w-[400px] h-[300px] transition-transform transition-opacity duration-1000 ease-in-out ${getPositionClass(
              index
            )} cursor-pointer hover:scale-105 hover:z-40 hover:shadow-2xl`}
          />
        ))}
      </div>
    </div>
  );
}

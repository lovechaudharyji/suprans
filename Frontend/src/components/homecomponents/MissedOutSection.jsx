
import React from "react";

// Replace these with your actual image imports
import img1 from "../../assets/images/start.jpeg";
import img2 from "../../assets/images/gem.jpeg";
import img3 from "../../assets/images/trust.jpeg";
import img4 from "../../assets/images/tata.jpeg";

export default function MissedOutSection() {
  return (
    <>
      <style>{`
        @keyframes floatUpDown {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        .floating {
          animation: floatUpDown 4s ease-in-out infinite;
        }
      `}</style>

      <div className="text-center py-10 px-4 md:px-12 bg-white">
        {/* Title */}
        <h2 className="text-xl md:text-2xl font-medium mb-4">
          <span className="text-red-600 font-semibold">Missed</span> out?
        </h2>

        {/* Call to Action Button */}
        <div className="inline-block bg-red-500 text-white font-medium px-10 py-3 rounded-xl shadow-md border-2 border-white hover:bg-red-600 transition mb-15 text-xl">
          Join Now! The Asia’s Biggest Seminar for Business all around the world
        </div>

        {/* Logo Images */}
        <div className="flex flex-wrap justify-center items-center gap-20">
          {[img1, img2, img3, img4].map((img, index) => (
            <div
              key={index}
              className="floating bg-white rounded-xl p-3 shadow-sm hover:shadow-md transition"
              style={{ display: "inline-block" }}
            >
              <img
                src={img}
                alt={`support-logo-${index}`}
                className="h-20 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

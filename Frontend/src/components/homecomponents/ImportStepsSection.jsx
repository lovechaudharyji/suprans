
import React from "react";
import img1 from "../../assets/images/productresearch.png";
import img2 from "../../assets/images/sampleproduct.png";
import img3 from "../../assets/images/Documentation.png";
import img4 from "../../assets/images/Freightbooking.png";
import img5 from "../../assets/images/Custom.png";

const steps = [
  { number: "01", title: "Product Research", desc: "Digging deeper to discover what the world truly needs.", img: img1, reverse: false },
  { number: "02", title: "Sample Procurement", desc: "Digging deeper to discover what the world truly needs.", img: img2, reverse: true },
  { number: "03", title: "Documentation", desc: "Digging deeper to discover what the world truly needs.", img: img3, reverse: false },
  { number: "04", title: "Freight Booking", desc: "Digging deeper to discover what the world truly needs.", img: img4, reverse: true },
  { number: "05", title: "Customs Clearance", desc: "Digging deeper to discover what the world truly needs.", img: img5, reverse: false },
];

export default function ImportStepsSection() {
  return (
    <div className="py-10 px-4 max-w-6xl mx-auto text-center relative">
      {/* Heading */}
      <h2 className="text-xl sm:text-2xl md:text-5xl font-semibold mb-12">
        Importing from <span className="text-red-600 font-bold">CHINA</span> in 5 Steps
      </h2>

      {/* Vertical red line */}
      <div className="absolute hidden md:block top-28 bottom-0 left-1/2 transform -translate-x-1/2 w-1 bg-red-500 z-0" />

      {/* Step List */}
      {steps.map((step, index) => (
        <div
          key={index}
          className={`flex flex-col md:flex-row ${
            step.reverse ? "md:flex-row-reverse" : ""
          } items-center justify-between mb-14 relative z-10`}
        >
          {/* Floating Image Card */}
          <div className="md:w-1/2 md:px-6">
            <div className="w-fit mx-auto bg-white p-2 rounded-xl border-[4px] sm:border-[6px] border-red-500 shadow-[4px_4px_0px_rgba(0,0,0,0.4)] sm:shadow-[8px_8px_0px_rgba(0,0,0,0.4)] floating transition-transform duration-300 hover:-translate-y-2">
              <img
                src={step.img}
                alt={step.title}
                className={`rounded-lg shadow-inner object-cover ${
                  step.number === "02" || step.number === "04"
                    ? "w-[260px] sm:w-[400px]" // Bigger size for step 2 & 4
                    : "w-[180px] sm:w-[240px]" // Smaller size for others
                }`}
              />
            </div>
          </div>

          {/* Center checkmark */}
          <div className="bg-white border-[4px] sm:border-[6px] border-red-500 rounded-full w-10 sm:w-12 h-10 sm:h-12 flex items-center justify-center z-10 my-6 md:my-0">
            <div className="bg-red-500 text-white text-xs sm:text-sm font-bold rounded-full w-5 sm:w-6 h-5 sm:h-6 flex items-center justify-center">
              ✔
            </div>
          </div>

          {/* Text Content */}
          <div
            className={`md:w-1/2 md:px-6 mt-6 md:mt-0 ${
              step.reverse ? "text-right" : "text-left"
            } text-center md:text-${step.reverse ? "right" : "left"}`}
          >
            <h3 className="text-4xl sm:text-5xl md:text-7xl font-bold text-red-600">#{step.number}</h3>
            <h4 className="text-2xl sm:text-3xl md:text-5xl font-semibold">{step.title}</h4>
            <p className="text-base sm:text-lg md:text-2xl text-gray-700 mt-2">{step.desc}</p>
          </div>
        </div>
      ))}

      {/* Floating animation style */}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-5px); }
            100% { transform: translateY(0px); }
          }
          .floating {
            animation: float 3s ease-in-out infinite;
          }
        `}
      </style>
    </div>
  );
}

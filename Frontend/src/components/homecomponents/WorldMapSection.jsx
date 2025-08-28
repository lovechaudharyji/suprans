
import React, { useState } from "react";
import worldMap from "../../assets/images/worldmap.jpeg";
import usaOffice from "../../assets/images/building.jpeg";
import indiaOffice from "../../assets/images/corporate.jpeg";
import chinaWarehouse from "../../assets/images/warehouse.jpeg";

export default function WorldMapSection() {
  const [showLocations, setShowLocations] = useState(false);

  return (
    <div className="py-10 flex flex-col items-center relative">
      <h2 className="text-2xl md:text-3xl font-semibold text-center mb-6">
        Our <span className="text-red-600 font-bold">BUSINESS</span> is expanded around the world
      </h2>

      {/* Map Container */}
      <div
        className="relative cursor-pointer w-full max-w-5xl"
        onClick={() => setShowLocations(true)}
      >
        <img
          src={worldMap}
          alt="World Map"
          className="w-full object-contain"
        />

        {/* RED DOTS */}
        {/* USA */}
        <div className="absolute top-[23%] left-[16%] flex flex-col items-center z-10">
          <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-red-600 animate-blink" />
          {!showLocations && (
            <span className="text-[10px] sm:text-xs text-red-600 mt-1">Click me</span>
          )}
        </div>

        {/* India */}
        <div className="absolute top-[48%] left-[64.5%] flex flex-col items-center z-10">
          <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-red-600 animate-blink" />
          {!showLocations && (
            <span className="text-[10px] sm:text-xs text-red-600 mt-1">Click me</span>
          )}
        </div>

        {/* China */}
        <div className="absolute top-[40%] left-[68.5%] flex flex-col items-center z-10">
          <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-red-600 animate-blink" />
          {!showLocations && (
            <span className="text-[10px] sm:text-xs text-red-600 mt-1">Click me</span>
          )}
        </div>

        {/* LOCATION CARDS — Desktop absolute / Mobile stacked */}
        {showLocations && (
          <>
            {/* USA */}
            <div className="hidden md:block absolute top-[-25%] left-[6%]">
              <div className="border-t-2 border-dashed border-red-500 w-[90px] absolute top-65 left-15" />
              <div className="absolute top-[140px] left-[-270px] bg-white rounded-xl shadow-lg border border-red-400 p-3 w-64 z-20 animate-fade-in">
                <img src={usaOffice} alt="USA" className="w-full h-32 object-cover rounded" />
                <h3 className="font-semibold text-red-500 mt-2">USA Office</h3>
                <p className="text-xs text-gray-600">
                  Location: vti-street-USA <br />
                  Our USA office adds a local edge to your global brand.
                </p>
              </div>
            </div>

            {/* India */}
            <div className="hidden md:block absolute top-[45%] left-[64.5%]">
              <div className="border-l-2 border-dashed border-red-500 h-[120px] absolute left-1 top-4" />
              <div className="absolute top-[110px] left-[-270px] bg-white rounded-xl shadow-lg border border-red-400 p-3 w-64 z-20 animate-fade-in delay-150">
                <img src={indiaOffice} alt="India" className="w-full h-32 object-cover rounded" />
                <h3 className="font-semibold text-red-500 mt-2">India Office</h3>
                <p className="text-xs text-gray-600">
                  Mumbai, India <br />
                  Our India team provides development and client support.
                </p>
              </div>
            </div>

            {/* China */}
            <div className="hidden md:block absolute top-[20%] left-[94.5%]">
              <div className="border-t-2 border-dashed border-red-500 w-[500px] absolute top-29 left-[-250px]" />
              <div className="absolute top-[110px] left-[30px] bg-white rounded-xl shadow-lg border border-red-400 p-3 w-64 z-20 animate-fade-in delay-300">
                <img src={chinaWarehouse} alt="China" className="w-full h-32 object-cover rounded" />
                <h3 className="font-semibold text-red-500 mt-2">China Warehouse</h3>
                <p className="text-xs text-gray-600">
                  Location: Shenzhen <br />
                  Efficient fulfillment and logistics for faster delivery.
                </p>
              </div>
            </div>

            {/* Mobile stacked cards */}
            <div className="mt-6 grid gap-4 md:hidden">
              <div className="bg-white rounded-xl shadow-lg border border-red-400 p-3 w-full animate-fade-in">
                <img src={usaOffice} alt="USA" className="w-full h-32 object-cover rounded" />
                <h3 className="font-semibold text-red-500 mt-2">USA Office</h3>
                <p className="text-sm text-gray-600">
                  Location: vti-street-USA <br />
                  Our USA office adds a local edge to your global brand.
                </p>
              </div>
              <div className="bg-white rounded-xl shadow-lg border border-red-400 p-3 w-full animate-fade-in delay-150">
                <img src={indiaOffice} alt="India" className="w-full h-32 object-cover rounded" />
                <h3 className="font-semibold text-red-500 mt-2">India Office</h3>
                <p className="text-sm text-gray-600">
                  Mumbai, India <br />
                  Our India team provides development and client support.
                </p>
              </div>
              <div className="bg-white rounded-xl shadow-lg border border-red-400 p-3 w-full animate-fade-in delay-300">
                <img src={chinaWarehouse} alt="China" className="w-full h-32 object-cover rounded" />
                <h3 className="font-semibold text-red-500 mt-2">China Warehouse</h3>
                <p className="text-sm text-gray-600">
                  Location: Shenzhen <br />
                  Efficient fulfillment and logistics for faster delivery.
                </p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes fadeIn {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in {
            animation: fadeIn 0.8s ease forwards;
          }
          @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.2; }
          }
          .animate-blink {
            animation: blink 1.2s infinite;
          }
        `}
      </style>
    </div>
  );
}

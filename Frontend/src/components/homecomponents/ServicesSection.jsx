
import React from 'react';
import { ShieldCheck, Package, Truck } from 'lucide-react';
import { Link } from "react-router-dom"; // 👈 import Link

const services = [
  {
    title: "Dropshipping",
    icon: <Package className="w-12 h-12 mx-auto mb-4 text-red-500" />,
    description: "Sell products without inventory — we handle sourcing, storage, and shipping for you.",
    button: "/services/dropshipping"
  },
  {
    title: "Brand Development",
    icon: <ShieldCheck className="w-12 h-12 mx-auto mb-4 text-blue-500" />,
    description: "We help you create a unique brand identity and market presence.",
    button: "/services/branddevelopment"
  },
  {
    title: "USA LLC Formation",
    icon: <Truck className="w-12 h-12 mx-auto mb-4 text-yellow-500" />,
    description: "Start your business in the USA with complete legal compliance and support.",
    button: "/usllc"
  },
];

export default function ServicesSection() {
  return (
    <>
      <style>
        {`
          @keyframes floating {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-8px); }
            100% { transform: translateY(0px); }
          }

          .animate-floating {
            animation: floating 3s ease-in-out infinite;
          }
        `}
      </style>

      <section className="py-16 bg-white text-center">
        <h2 className="text-xl font-medium text-gray-700">Our</h2>
        <h1 className="text-4xl font-bold text-red-600 mb-10">Services</h1>

        <div className="flex flex-wrap justify-center gap-8 px-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="w-full sm:w-72 bg-gradient-to-b from-white to-red-100 hover:shadow-xl hover:scale-[1.03] transition-all rounded-3xl p-6 border border-red-200 animate-floating"
            >
              {service.icon}
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-600 mb-4 text-sm">{service.description}</p>

              {/* 👇 Button navigates using Link */}
              <Link
                to={service.button}
                className="inline-block bg-white border border-red-500 text-red-600 rounded-full px-5 py-1 hover:bg-red-50 transition-all"
              >
                Learn More
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <button className="border border-red-500 text-red-600 rounded-full px-6 py-2 hover:bg-red-50 transition-all">
            See all services
          </button>
        </div>

        <div className="mt-20">
          <h2 className="text-3xl font-bold text-gray-800">Where It All Happens</h2>
          <p className="text-gray-500 mt-2 text-sm">
            Real footage from factory visits, student success stories, and business operations
          </p>
        </div>
      </section>
    </>
  );
}

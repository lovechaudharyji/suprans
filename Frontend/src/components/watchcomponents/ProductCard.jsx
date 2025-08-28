
// import React, { useEffect } from "react";
// import AOS from "aos";
// import "aos/dist/aos.css";

// import watchImage from "../../assets/images/watchmain.png"; // replace with your watch image path

// const ProductCard = () => {
//   useEffect(() => {
//     AOS.init({ duration: 1000, once: true });
//   }, []);

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-black text-white p-6">
//       <div
//         className="max-w-8xl w-full grid md:grid-cols-3 gap-16 items-start"
//         data-aos="fade-up"
//       >
//         {/* Left Side - Watch Image (1/3 width) */}
//         <div
//           className="flex  md:col-span-1"
//           data-aos="zoom-in"
//           data-aos-delay="100"
//         >
//           <img
//             src={watchImage}
//             alt="Suprans Watch"
//             className="rounded-xl shadow-lg transition-transform duration-500 hover:scale-105 h-150 w-110"
//           />
//         </div>

//         {/* Right Side - Product Details (2/3 width) */}
//         <div className="space-y-4 md:col-span-2 ml-">
//           <h2
//             className="text-3xl sm:text-5xl font-bold text-center"
//             data-aos="fade-left"
//             data-aos-delay="200"
//           >
//             Suprans Mechanical Watch
//           </h2>

//           <p
//             className="text-4xl font-semibold text-red-500 text-center"
//             data-aos="fade-left"
//             data-aos-delay="300"
//           >
//             $129.89
//           </p>

//           {/* QTY Selector */}
//           <div
//             className="flex items-center gap-3"
//             data-aos="fade-left"
//             data-aos-delay="400"
//           >
//             <span className="font-semibold text-2xl">QTY:</span>
//             <select className="bg-black border border-gray-600 rounded-md px-3 py-1 focus:outline-none focus:border-red-500">
//               <option>1</option>
//               <option>2</option>
//               <option>3</option>
//             </select>
//           </div>

//           {/* Strap Size */}
//           <div
//             className="flex items-center gap-3"
//             data-aos="fade-left"
//             data-aos-delay="500"
//           >
//             <span className="font-semibold text-2xl">Strap SIZE:</span>
//             <div className="flex gap-2">
//               {["XS", "S", "M", "L"].map((size, i) => (
//                 <button
//                   key={i}
//                   className="border border-gray-600 px-3 py-1 rounded-md hover:bg-red-500 hover:text-white transition"
//                 >
//                   {size}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Buy Now Button */}
//           <button
//             className="bg-white text-black font-semibold px-7 py-3 rounded-md shadow-lg hover:bg-red-500 hover:text-white transition-all"
//             data-aos="fade-up"
//             data-aos-delay="600"
//           >
//             BUY NOW
//           </button>

//           {/* Description */}
//           <div
//             className="space-y-3"
//             data-aos="fade-up"
//             data-aos-delay="700"
//           >
//             <h3 className="text-3xl font-semibold text-center ">DESCRIPTION</h3>
//             <p className="text-gray-300 text-xl">
//               With its vibrant orange strap and precision mechanical movement,
//               LA BELLA MONTE blends modern style with timeless craftsmanship,making every second a statement.
//              <p className="text-center"> making every second a statement.</p>
//             </p>
//           </div>

//           {/* Warranty & Water Resistant */}
//           <div
//             className="flex justify-between border-t border-gray-600 pt-3 text-sm text-gray-300"
//             data-aos="fade-up"
//             data-aos-delay="800"
//           >
//             <div>
//               <p className="font-semibold text-white text-3xl">Warranty</p>
//               <p className="text-2xl">1 year</p>
//             </div>
//             <div>
//               <p className="font-semibold text-white text-3xl">Water Resistant</p>
//               <p className="text-2xl">30 Mins</p>
//             </div>
//           </div>

//           {/* Rating */}
//           <div
//             className="flex items-center gap-2 text-xl font-bold ml-40 "
//             data-aos="zoom-in"
//             data-aos-delay="900"
//           >
//             <span className="text-yellow-400 text-6xl">★★★★★</span>
//             <span className="text-8xl">4.8</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductCard;
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import watchImage from "../../assets/images/watchmain.png"; // replace with your watch image path

const ProductCard = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white p-4 sm:p-6">
      <div
        className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 items-start"
        data-aos="fade-up"
      >
        {/* Left Side - Watch Image (1/3 width) */}
        <div
          className="flex justify-center md:justify-start md:col-span-1"
          data-aos="zoom-in"
          data-aos-delay="100"
        >
          <img
            src={watchImage}
            alt="Suprans Watch"
            className="rounded-xl shadow-lg transition-transform duration-500 hover:scale-105 w-64 sm:w-80 md:w-96 lg:w-[28rem] h-auto"
          />
        </div>

        {/* Right Side - Product Details (2/3 width) */}
        <div className="space-y-6 md:col-span-2">
          {/* Title */}
          <h2
            className="text-2xl sm:text-3xl md:text-5xl font-bold text-center md:text-left"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            Suprans Mechanical Watch
          </h2>

          {/* Price */}
          <p
            className="text-2xl sm:text-3xl md:text-4xl font-semibold text-red-500 text-center md:text-left"
            data-aos="fade-left"
            data-aos-delay="300"
          >
            $129.89
          </p>

          {/* QTY Selector */}
          <div
            className="flex flex-wrap items-center gap-3"
            data-aos="fade-left"
            data-aos-delay="400"
          >
            <span className="font-semibold text-lg sm:text-xl md:text-2xl">QTY:</span>
            <select className="bg-black border border-gray-600 rounded-md px-3 py-1 focus:outline-none focus:border-red-500">
              <option>1</option>
              <option>2</option>
              <option>3</option>
            </select>
          </div>

          {/* Strap Size */}
          <div
            className="flex flex-wrap items-center gap-3"
            data-aos="fade-left"
            data-aos-delay="500"
          >
            <span className="font-semibold text-lg sm:text-xl md:text-2xl">Strap SIZE:</span>
            <div className="flex gap-2">
              {["XS", "S", "M", "L"].map((size, i) => (
                <button
                  key={i}
                  className="border border-gray-600 px-3 py-1 rounded-md hover:bg-red-500 hover:text-white transition"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Buy Now Button */}
          <button
            className="bg-white text-black font-semibold px-6 sm:px-7 py-2 sm:py-3 rounded-md shadow-lg hover:bg-red-500 hover:text-white transition-all w-full sm:w-auto"
            data-aos="fade-up"
            data-aos-delay="600"
          >
            BUY NOW
          </button>

          {/* Description */}
          <div className="space-y-3" data-aos="fade-up" data-aos-delay="700">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-center md:text-left">
              DESCRIPTION
            </h3>
            <p className="text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed">
              With its vibrant orange strap and precision mechanical movement, LA BELLA MONTE blends modern style with timeless craftsmanship.
            </p>
            <p className="text-center text-gray-400 text-sm sm:text-base">
              Making every second a statement.
            </p>
          </div>

          {/* Warranty & Water Resistant */}
          <div
            className="flex flex-col sm:flex-row justify-between border-t border-gray-600 pt-3 text-gray-300 gap-4"
            data-aos="fade-up"
            data-aos-delay="800"
          >
            <div>
              <p className="font-semibold text-white text-xl sm:text-2xl">Warranty</p>
              <p className="text-base sm:text-lg md:text-xl">1 year</p>
            </div>
            <div>
              <p className="font-semibold text-white text-xl sm:text-2xl">Water Resistant</p>
              <p className="text-base sm:text-lg md:text-xl">30 Mins</p>
            </div>
          </div>

          {/* Rating */}
          <div
            className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-lg sm:text-xl font-bold justify-center md:justify-start"
            data-aos="zoom-in"
            data-aos-delay="900"
          >
            <span className="text-yellow-400 text-3xl sm:text-5xl md:text-6xl">★★★★★</span>
            <span className="text-3xl sm:text-6xl md:text-7xl">4.8</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

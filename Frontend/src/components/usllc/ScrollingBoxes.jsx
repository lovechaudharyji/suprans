

// ✅ Import images
import img1 from "../../assets/images/18.png";
import img2 from "../../assets/images/19.png";
import img3 from "../../assets/images/20.png";
import img4 from "../../assets/images/21.png";
import img5 from "../../assets/images/22.png";
import img6 from "../../assets/images/23.png";
import img7 from "../../assets/images/24.png";
import img8 from "../../assets/images/25.png";
import img9 from "../../assets/images/26.png";
import img10 from "../../assets/images/27.png";
import img11 from "../../assets/images/28.png";
import img12 from "../../assets/images/29.png";
import img13 from "../../assets/images/30.png";
import img14 from "../../assets/images/31.png";
import img15 from "../../assets/images/32.png";
import img16 from "../../assets/images/33.png";
import img17 from "../../assets/images/34.png";

// ✅ Animation styles
const styles = `
  @keyframes scroll-left {
    0% { transform: translateX(0%); }
    100% { transform: translateX(-100%); }
  }

  @keyframes scroll-right {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(0%); }
  }

  .marquee-left {
    animation: scroll-left 60s linear infinite;
  }

  .marquee-right {
    animation: scroll-right 55s linear infinite;
  }
`;

// ✅ Images for each row
const imagesRow1 = [img1, img2, img3, img4, img5, img6];
const imagesRow2 = [img7, img8, img9, img10, img11, img12];
const imagesRow3 = [img13, img14, img15, img16, img17, img17];

// ✅ Reusable scrolling row
const RedBoxRow = ({ images, direction }) => {
  const repeatedImages = [...images, ...images, ...images]; // repeat for smooth scroll

  return (
    <div className="overflow-hidden w-full py-4 sm:py-6">
      <div
        className={`flex gap-6 sm:gap-10 w-max ${
          direction === "left" ? "marquee-left" : "marquee-right"
        }`}
      >
        {repeatedImages.map((img, idx) => (
          <div
            key={idx}
            className="bg-red-600 rounded-xl w-52 h-34 sm:w-72 sm:h-46 flex items-center justify-center shrink-0"
          >
            <img
              src={img}
              alt={`scroll-box-${idx}`}
              className="w-39 h-42 sm:w-73 sm:h-54 object-contain rounded-md"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

// ✅ Main component
const ScrollingBoxes = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4">
      {/* Inject animation styles */}
      <style>{styles}</style>

      {/* Heading */}
      <h1 className="text-3xl sm:text-5xl font-semibold mb-6 sm:mb-8 text-center">
        Business developed by{" "}
        <span className="text-red-600 font-bold">SUPRANS</span>
      </h1>

      {/* Scrolling rows */}
      <RedBoxRow images={imagesRow1} direction="left" />
      <RedBoxRow images={imagesRow2} direction="right" />
      <RedBoxRow images={imagesRow3} direction="left" />
    </div>
  );
};

export default ScrollingBoxes;

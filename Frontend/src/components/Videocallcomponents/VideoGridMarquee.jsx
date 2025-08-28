
import React from "react";

// ✅ Animation Styles
const styles = `
  @keyframes scroll-left {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }

  @keyframes scroll-right {
    0% { transform: translateX(-50%); }
    100% { transform: translateX(0); }
  }

  .marquee-left {
    animation: scroll-left 40s linear infinite;
  }

  .marquee-right {
    animation: scroll-right 40s linear infinite;
  }

  .marquee-left-slow {
    animation: scroll-left 60s linear infinite;
  }
`;

const videosRow1 = [
  "https://www.w3schools.com/html/mov_bbb.mp4",
  "https://www.w3schools.com/html/movie.mp4",
  "https://www.w3schools.com/html/mov_bbb.mp4",
  "https://www.w3schools.com/html/movie.mp4",
];

const videosRow2 = [
  "https://www.w3schools.com/html/movie.mp4",
  "https://www.w3schools.com/html/mov_bbb.mp4",
  "https://www.w3schools.com/html/movie.mp4",
  "https://www.w3schools.com/html/mov_bbb.mp4",
];

const videosRow3 = [
  "https://www.w3schools.com/html/mov_bbb.mp4",
  "https://www.w3schools.com/html/movie.mp4",
  "https://www.w3schools.com/html/movie.mp4",
  "https://www.w3schools.com/html/mov_bbb.mp4",
];

// 🧱 Reusable Row
const VideoRow = ({ videos, direction = "left", speed = "normal" }) => {
  const animationClass =
    direction === "left"
      ? speed === "slow"
        ? "marquee-left-slow"
        : "marquee-left"
      : "marquee-right";

  // 🔁 Repeat enough times to cover screen * 2
  const loopedVideos = [...videos, ...videos, ...videos];

  return (
    <div className="overflow-hidden w-full py-3 sm:py-4">
      <div className={`flex gap-4 sm:gap-11 w-max ${animationClass}`}>
        {loopedVideos.map((video, idx) => (
          <div
            key={idx}
            className="w-28 h-36 sm:w-40 sm:h-52 border-2 border-red-500 rounded-lg flex items-center justify-center shrink-0 overflow-hidden bg-black"
          >
            <video
              src={video}
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
        ))}
      </div>
    </div>
  );
};

// 📽️ Main Component
const VideoMarqueeGrid = () => {
  return (
    <div className="bg-white flex flex-col items-center justify-center p-4 sm:p-6 space-y-4">
      <style>{styles}</style>

      {/* Heading */}
      <div className="text-center pb-4 sm:pb-7 pt-4 sm:pt-6">
        <p className="text-2xl sm:text-4xl font-medium text-black leading-snug">
          See{" "}
          <span className="text-red-600 font-semibold">real-time</span>{" "}
          video call experience of our{" "}
          <span className="text-red-600 font-semibold">customers</span>{" "}
          <span className="inline-block animate-pulse ml-1">
            <span className="text-red-500 text-4xl sm:text-7xl">✨</span>
          </span>
        </p>
      </div>

      {/* Rows */}
      <VideoRow videos={videosRow1} direction="left" speed="normal" />
      <VideoRow videos={videosRow2} direction="right" speed="normal" />
      <VideoRow videos={videosRow3} direction="left" speed="slow" />
    </div>
  );
};

export default VideoMarqueeGrid;

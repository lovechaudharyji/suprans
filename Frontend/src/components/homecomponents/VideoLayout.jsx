
import React from "react";
import laptop from "../../assets/images/laptop.png";

export default function VideoLayout() {
  return (
    <>
      {/* Desktop & tablet with background image */}
      <div
        className="relative max-w-4xl mx-auto rounded-lg p-6 hidden md:block"
        style={{
          backgroundImage: `url(${laptop})`,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          height: "800px",
        }}
      >
        <VideoContent />
      </div>

      {/* Mobile - no fixed height */}
      <div className="relative max-w-4xl mx-auto rounded-lg p-6 md:hidden">
        <VideoContent isMobile />
      </div>
    </>
  );
}

function VideoContent({ isMobile = false }) {
  const videoIds = [
    "byQQNKVxhl0", // main video
    "vgYbA7TJtzY",
    "DKADDGDQirY",
    "03wyV-EFvjg",
  ];

  if (isMobile) {
    return (
      <div className="flex flex-col gap-6">
        {/* Top video */}
        <div className="aspect-video w-full rounded-lg overflow-hidden shadow-lg">
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${videoIds[0]}`}
            title="YouTube video"
            frameBorder="0"
            allowFullScreen
          ></iframe>
        </div>

        {/* 3 videos below */}
        <div className="flex flex-col sm:flex-row gap-4">
          {videoIds.slice(1).map((id) => (
            <div key={id} className="flex-1 aspect-video rounded-lg overflow-hidden shadow-md">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${id}`}
                title="YouTube video"
                frameBorder="0"
                allowFullScreen
              ></iframe>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Desktop layout
  return (
    <>
      <div className="absolute top-[12%] left-[10%] right-[10%]">
        <div className="mb-4 aspect-video w-full rounded-lg overflow-hidden shadow-lg">
          <iframe
            width="100%"
            height="70%"
            src={`https://www.youtube.com/embed/${videoIds[0]}`}
            title="YouTube video"
            frameBorder="0"
            allowFullScreen
          ></iframe>
        </div>
      </div>

      <div className="flex justify-between gap-4 absolute top-[48%] left-[10%] right-[10%]">
        {videoIds.slice(1).map((id) => (
          <div key={id} className="flex-1 aspect-video rounded-lg overflow-hidden shadow-md">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${id}`}
              title="YouTube video"
              frameBorder="0"
              allowFullScreen
            ></iframe>
          </div>
        ))}
      </div>
    </>
  );
}

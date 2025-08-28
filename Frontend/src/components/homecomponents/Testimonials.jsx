
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function Testimonials() {
  const testimonials = [
    {
      name: "K.M Sharma",
      text: "Before Suprans, our brand was just a logo and a product. Now it’s a full experience. From our name to packaging to the vibe on our website, everything feels us. The Suprans team didn’t just design — they understood our story.",
    },
    {
      name: "K.M Sharma",
      text: "Before Suprans, our brand was just a logo and a product. Now it’s a full experience. From our name to packaging to the vibe on our website, everything feels us. The Suprans team didn’t just design — they understood our story.",
    },
    {
      name: "K.M Sharma",
      text: "Before Suprans, our brand was just a logo and a product. Now it’s a full experience. From our name to packaging to the vibe on our website, everything feels us. The Suprans team didn’t just design — they understood our story.",
    },
    {
      name: "K.M Sharma",
      text: "Before Suprans, our brand was just a logo and a product. Now it’s a full experience. From our name to packaging to the vibe on our website, everything feels us. The Suprans team didn’t just design — they understood our story.",
    },
    {
      name: "K.M Sharma",
      text: "Before Suprans, our brand was just a logo and a product. Now it’s a full experience. From our name to packaging to the vibe on our website, everything feels us. The Suprans team didn’t just design — they understood our story.",
    },
    {
      name: "K.M Sharma",
      text: "Before Suprans, our brand was just a logo and a product. Now it’s a full experience. From our name to packaging to the vibe on our website, everything feels us. The Suprans team didn’t just design — they understood our story.",
    },
    {
      name: "K.M Sharma",
      text: "Before Suprans, our brand was just a logo and a product. Now it’s a full experience. From our name to packaging to the vibe on our website, everything feels us. The Suprans team didn’t just design — they understood our story.",
    },
    {
      name: "K.M Sharma",
      text: "Before Suprans, our brand was just a logo and a product. Now it’s a full experience. From our name to packaging to the vibe on our website, everything feels us. The Suprans team didn’t just design — they understood our story.",
    },
    {
      name: "K.M Sharma",
      text: "Before Suprans, our brand was just a logo and a product. Now it’s a full experience. From our name to packaging to the vibe on our website, everything feels us. The Suprans team didn’t just design — they understood our story.",
    },
    {
      name: "K.M Sharma",
      text: "Before Suprans, our brand was just a logo and a product. Now it’s a full experience. From our name to packaging to the vibe on our website, everything feels us. The Suprans team didn’t just design — they understood our story.",
    },
  ];

  return (
    <section className="bg-white py-16 text-center">
      <h2 className="text-3xl font-bold mb-2">
        Don’t believe us? <br />
        <span>
          See what our <span className="text-red-600">customers</span> wanna say
        </span>
      </h2>

      <div className="my-10 px-4">
        <Swiper
          spaceBetween={20}
          loop={true}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
          speed={8000}
          modules={[Autoplay]}
          className="w-full"
          breakpoints={{
            0: {
              slidesPerView: 1.2,
              spaceBetween: 12,
            },
            480: {
              slidesPerView: 2,
              spaceBetween: 16,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 5,
              spaceBetween: 30,
            },
          }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide
              key={index}
              className="bg-white border border-red-500 p-6 rounded-xl shadow-lg"
            >
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-red-600 rounded-full mr-3" />
                <h3 className="text-md font-semibold">{item.name}</h3>
              </div>
              <p className="text-sm text-gray-700 mb-4">{item.text}</p>
              <div className="flex justify-center text-yellow-500 text-xl">
                ⭐⭐⭐⭐⭐
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <p className="text-sm text-gray-800">
        Trusted by{" "}
        <span className="text-red-600 font-semibold">Over 10,000</span>{" "}
        Entrepreneurs around the Globe
      </p>
    </section>
  );
}

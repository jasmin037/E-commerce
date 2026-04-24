"use client";

import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";
import Image, { StaticImageData } from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import Link from "next/link";

export default function Slider({
  imageList,
  spaceBetween = 100,
  slidesPerView = 1,
}: {
  imageList: (string | StaticImageData)[];
  spaceBetween?: number;
  slidesPerView?: number;
}) {
  const slides = [
    {
      title: `Fresh Products Delivered to your Door`,
      desc: "Get 20% off your first order",
    },
    {
      title: `Premium Quality Guaranteed`,
      desc: "Fresh from farm to your table",
    },
    {
      title: "Fast & Free Delivery",
      desc: "Same day delivery available",
    },
  ];

  return (
    <Swiper
      modules={[Navigation, Pagination, Scrollbar, A11y]}
      spaceBetween={spaceBetween}
      slidesPerView={slidesPerView}
      navigation={{
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      }}
      pagination={{ clickable: true }}
      className="main-hero-slider rounded-2xl overflow-hidden"
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={index}>
          <div className="relative w-full h-[450px] sm:h-[500px] lg:h-[600px] overflow-hidden group">
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                fill
                src={
                  typeof imageList[index % imageList.length] === "string"
                    ? imageList[index % imageList.length]
                    : imageList[index % imageList.length]
                }
                alt={`Slide ${index}`}
                className="object-cover"
                priority={index === 0}
              />
            </div>

            {/* Lush Green Gradient Overlay */}
            <div className="absolute inset-0 bg-linear-to-r from-green-700/90 via-green-600/40 to-transparent flex flex-col justify-center px-6 sm:px-16 lg:px-24">
              <div className="max-w-2xl animate-fade-in-up mt-8 sm:mt-0">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-[1.2] sm:leading-[1.1] mb-3 sm:mb-4 tracking-tight">
                  {slide.title}
                </h2>
                <p className="text-base sm:text-lg md:text-xl text-white/90 font-medium mb-8 sm:mb-10 max-w-lg">
                  {slide.desc}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 sm:mb-0">
                  <Link href={"/shop"} className="w-full sm:w-fit">
                    <button className="w-full bg-white text-green-700 px-8 py-3.5 rounded-xl font-bold text-base sm:text-lg hover:bg-gray-100 transition-all transform hover:-translate-y-0.5 active:scale-95 shadow-lg shadow-black/10 cursor-pointer">
                      Shop Now
                    </button>
                  </Link>
                  <button className="w-full sm:w-fit bg-transparent border-2 border-white/80 text-white px-8 py-3 rounded-xl font-bold text-base sm:text-lg hover:bg-white/10 transition-all transform hover:-translate-y-0.5 active:scale-95 cursor-pointer">
                    View Deals
                  </button>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}

      {/* Custom Navigation Arrows (hidden on small screens) */}
      <div className="swiper-button-prev hidden! md:flex! text-white! bg-black/20! backdrop-blur-sm! w-12! h-12! rounded-full! after:text-xl hover:bg-black/40! transition-colors"></div>
      <div className="swiper-button-next hidden! md:flex! text-white! bg-black/20! backdrop-blur-sm! w-12! h-12! rounded-full! after:text-xl hover:bg-black/40! transition-colors"></div>
    </Swiper>
  );
}

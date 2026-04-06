"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/parallax";

type Slide = {
  id: number;
  image: string;
  title: string;
  subtitle: string;
};

const slides: Slide[] = [
  {
    id: 1,
    image: "/slider/1.jpg",
    title: "Summer Sports Fest 2025",
    subtitle:
      "Kick off your summer with thrilling competitions and community fun. Register now for football, cricket, and more!",
  },
  {
    id: 2,
    image: "/slider/2.jpg",
    title: "Marathon for a Cause",
    subtitle:
      "Join our charity marathon and make every step count. All ages and abilities welcome!",
  },
  {
    id: 3,
    image: "/slider/3.jpg",
    title: "Junior Athletics Championship",
    subtitle:
      "Empowering young athletes to shine. Track, field, and team events for ages 8-16.",
  },
  {
    id: 4,
    image: "/slider/4.jpg",
    title: "Women in Sports Gala",
    subtitle:
      "Celebrate women’s achievements in sports. Inspiring talks, workshops, and friendly matches.",
  },
  {
    id: 5,
    image: "/slider/5.jpg",
    title: "Community Games Weekend",
    subtitle:
      "Bring your friends and family for a weekend of fun, games, and prizes. Everyone’s invited!",
  },
];

export const Banner = () => {
  return (
    <div className="mt-16 max-w-7xl mx-auto rounded h-[450px] shadow-xl overflow-hidden relative">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        loop
        className="h-full hero-swiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-full group">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.01] brightness-95 group-hover:brightness-100"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 via-black/30 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-700 flex flex-col justify-center items-center text-center px-4">
                <h2 className="text-white drop-shadow-lg text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight">
                  {slide.title}
                </h2>

                <p className="text-white text-base md:text-xl mb-6 max-w-3xl">
                  {slide.subtitle}
                </p>

                <div className="flex flex-wrap justify-center gap-3 mt-2">
                  <Link
                    href="/create-event"
                    className="px-5 py-2 rounded bg-primary text-white font-medium hover:opacity-90 transition"
                  >
                    Get Started
                  </Link>

                  <Link
                    href="/about"
                    className="px-5 py-2 rounded border border-white text-white font-medium hover:bg-white hover:text-black transition"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
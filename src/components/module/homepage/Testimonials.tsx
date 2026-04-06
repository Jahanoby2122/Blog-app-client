"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { FaStar } from "react-icons/fa";
import { Fade, Slide } from "react-awesome-reveal";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

type Testimonial = {
  name: string;
  role: string;
  photo: string;
  quote: string;
  rating: number;
};

const testimonials: Testimonial[] = [
  {
    name: "Ayesha Rahman",
    role: "Marathon Runner",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    quote:
      "Athletic Hub made it so easy to find and join local sports events!",
    rating: 5,
  },
  {
    name: "Tanvir Hasan",
    role: "Football Player",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    quote:
      "I love the variety of events and the user-friendly interface.",
    rating: 4,
  },
  {
    name: "Priya Sarker",
    role: "Swimmer",
    photo: "https://randomuser.me/api/portraits/women/68.jpg",
    quote:
      "The best place to discover and book sports events in my city.",
    rating: 5,
  },
  {
    name: "Frank Klin",
    role: "Cyclist",
    photo: "https://i.pravatar.cc/100?img=11",
    quote:
      "I found my cycling group through Athletic Hub.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 text-center py-12">
      
      {/* Heading */}
      <Slide triggerOnce direction="left" delay={300} duration={1000}>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">
          What Our{" "}
          <span className="text-pink-600 dark:text-pink-400">
            Users Say
          </span>
        </h2>
      </Slide>

      <Slide triggerOnce direction="right" delay={300} duration={1000}>
        <p className="text-slate-600 dark:text-slate-300 mb-12 max-w-2xl mx-auto">
          Hear directly from our happy users who found the perfect event or
          community through Athletic Hub.
        </p>
      </Slide>

      {/* Slider */}
      <Fade triggerOnce direction="down">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          loop
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="h-64 bg-slate-100 dark:bg-slate-900 p-5 rounded-xl shadow-lg flex flex-col justify-between items-center transition-transform duration-300 hover:scale-105 border border-slate-200 dark:border-slate-700">

                {/* User Info */}
                <div className="flex flex-col items-center">
                  <Image
                    src={item.photo}
                    alt={item.name}
                    width={64}
                    height={64}
                    className="w-16 h-16 rounded-full border-4 border-pink-400 shadow-md mb-2 object-cover"
                  />

                  <h3 className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {item.name}
                  </h3>

                  <p className="text-pink-600 dark:text-pink-400 text-xs font-medium mb-1">
                    {item.role}
                  </p>

                  {/* Rating */}
                  <div className="flex justify-center mb-1">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <FaStar key={i} className="text-yellow-400 text-sm" />
                    ))}
                  </div>
                </div>

                {/* Quote */}
                <p className="italic text-slate-600 dark:text-slate-300 text-xs px-2 mt-2 line-clamp-4">
                  “{item.quote}”
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Fade>
    </section>
  );
};

export default Testimonials;
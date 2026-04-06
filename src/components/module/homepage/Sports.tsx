"use client";

import Marquee from "react-fast-marquee";
import Image from "next/image";

const sportImg = [
  "/sports/1.jpg",
  "/sports/2.jpg",
  "/sports/3.jpg",
  "/sports/4.jpg",
  "/sports/5.jpg",
  "/sports/6.jpg",
  "/sports/7.jpg",
  "/sports/8.jpg",
];

const Sports = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <Marquee
        gradient={true}
        gradientWidth={60}
        speed={40}
        pauseOnHover={true}
        className="py-4 overflow-y-hidden"
      >
        {sportImg.map((img, idx) => (
          <div
            key={idx}
            className="mx-2 flex items-center justify-center rounded"
          >
            <Image
              src={img}
              alt={`Sponsored team ${idx + 1}`}
              width={160}
              height={100}
              className="h-24 md:h-32 w-auto object-contain rounded shadow-md border border-gray-200 bg-white p-2"
            />
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default Sports;
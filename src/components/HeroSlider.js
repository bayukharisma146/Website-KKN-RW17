"use client";

import { useEffect, useState } from "react";

const images = [
  "/images/gallery/survey.jpeg",
  "/images/gallery/Ecoprint-2.jpg",
  "/images/gallery/Senam-1.jpg",
  "/images/gallery/eco.jpeg",
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-[420px] md:h-[600px] overflow-hidden">
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            current === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={img}
            alt={`Slide ${index + 1}`}
            className={`w-full h-full object-cover object-center transition-transform duration-[5000ms] ${
              current === index ? "scale-110" : "scale-100"
            }`}
          />
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/60" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <p className="uppercase tracking-[6px] text-white/80 text-sm mb-3">
          Selamat Datang
        </p>

        <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg">
          WEBSITE RW 17
        </h1>

        <h2 className="mt-2 text-xl md:text-3xl font-semibold text-emerald-300">
          BRONTOKUSUMAN
        </h2>
      </div>

      {/* Indicator */}
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-3">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-3 rounded-full transition-all duration-300 ${
              current === index
                ? "w-10 bg-white"
                : "w-3 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

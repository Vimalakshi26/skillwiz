"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    img: "/images/homepage/Carousel/Drivers%20License.jpg",
    alt: "Skill Assessment",
  },
  {
    img: "/images/homepage/Carousel/Pick%20-%20Laptop.jpg",
    alt: "Quiz Excellence",
  },
  {
    img: "/images/homepage/Carousel/Secure%20Center.jpg",
    alt: "Learning Journey",
  },
  {
    img: "/images/homepage/Carousel/Skill%20Library.jpg",
    alt: "Hiring Simplified",
  },
];

export default function Banner() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = () => setCurrent((c) => (c + 1) % slides.length);
  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section
      className="relative w-full pt-24 bg-white p-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Grid stacks all slides in the same cell; height follows the image */}
      <div className="relative grid w-full overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.alt}
            className={`relative [grid-area:1/1] transition-opacity duration-700 ${index === current ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
          >
            {/* Full image, no cropping */}
            <Image
              src={slide.img}
              alt={slide.alt}
              width={1920}
              height={800}
              priority={index === 0}
              sizes="100vw"
              className="w-full h-auto block"
            />

            {/* Text: top left, blue to yellow gradient */}
            <div className="absolute inset-0 flex items-start px-6 md:px-20 pt-6 md:pt-12 pointer-events-none">
              <h2 className="text-3xl md:text-6xl font-bold bg-gradient-to-r from-[#00418d] to-[#f6c648] bg-clip-text text-transparent max-w-xl">
                {slide.alt}
              </h2>
            </div>
          </div>
        ))}

        {/* Arrows */}
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 rounded-full bg-black/40 p-2 text-white hover:bg-black/60"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={next}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 rounded-full bg-black/40 p-2 text-white hover:bg-black/60"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Pagination dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${index === current ? "w-8 bg-white" : "w-2 bg-white/50"
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
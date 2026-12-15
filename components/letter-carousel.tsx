"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  letters: string[];
  title: string;
  description: string;
  backgroundImage: string;
}

const slides: CarouselSlide[] = [
  {
    letters: ["S", "K", "I", "L", "L"],
    title: "Skill Assessment",
    description:
      "Evaluate your knowledge with our comprehensive skill tests",
    backgroundImage:
      "/images/homepage/Carousel/Drivers License.jpg",
  },
  {
    letters: ["Q", "U", "I", "Z"],
    title: "Quiz Excellence",
    description:
      "Interactive quizzes designed by industry experts",
    backgroundImage:
      "/images/homepage/Carousel/Pick - Laptop.jpg",
  },
  {
    letters: ["L", "E", "A", "R", "N"],
    title: "Learning Journey",
    description:
      "Continuous improvement through personalized feedback",
    backgroundImage:
      "/images/homepage/Carousel/Secure Center.jpg",
  },
  {
    letters: ["H", "I", "R", "E"],
    title: "Hiring Simplified",
    description:
      "Connect verified skills with the right opportunities",
    backgroundImage:
      "/images/homepage/Carousel/Skill Library.jpg",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Automatic slide transition
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [isPaused, currentSlide]);

  // Next slide
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  // Previous slide
  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-4">

      <div
        className="relative overflow-hidden rounded-2xl shadow-xl bg-[#173d70]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            setIsPaused(false);
          }
        }}
      >

        {/* Carousel Slides */}
        <div className="relative w-full h-[390px] sm:h-[420px] md:h-[440px]">

          {slides.map((slide, index) => (
            <div
              key={slide.title}
              aria-hidden={index !== currentSlide}
              className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${
                index === currentSlide
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >

              {/* Background Image */}
              <div className="absolute inset-0">
                <Image
                  src={slide.backgroundImage}
                  alt={`${slide.title} background`}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 768px) 100vw, 1200px"
                  className="object-cover object-center"
                />

                {/* Light overlay to keep images visible */}
                <div className="absolute inset-0 bg-black/35" />
              </div>

              {/* Slide Content */}
              <div className="relative z-10 flex flex-col items-center justify-center h-full px-5 sm:px-10 text-center">

                {/* Animated Letters */}
                <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 mb-7">

                  {slide.letters.map((letter, letterIndex) => (
                    <div
                      key={`${slide.title}-${letterIndex}`}
                      className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 flex items-center justify-center bg-gradient-to-br from-[#00418d] to-[#0877d8] text-white text-2xl sm:text-3xl md:text-4xl font-bold rounded-xl shadow-lg border border-white/30 animate-[letterPop_0.5s_ease-out_both]"
                      style={{
                        animationDelay: `${letterIndex * 100}ms`,
                      }}
                    >
                      {letter}
                    </div>
                  ))}

                </div>

                {/* Title */}
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 drop-shadow-lg">
                  {slide.title}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base md:text-lg text-white font-medium max-w-2xl leading-relaxed drop-shadow-md">
                  {slide.description}
                </p>

              </div>
            </div>
          ))}

        </div>

        {/* Previous Button */}
        <button
          onClick={prevSlide}
          className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white text-[#00418d] p-2 sm:p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5 sm:w-7 sm:h-7" />
        </button>

        {/* Next Button */}
        <button
          onClick={nextSlide}
          className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white text-[#00418d] p-2 sm:p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5 sm:w-7 sm:h-7" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center items-center gap-3 z-20">

          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentSlide ? "true" : undefined}
              className={`h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "w-9 bg-yellow-400"
                  : "w-3 bg-white/80 hover:bg-white"
              }`}
            />
          ))}

        </div>

      </div>

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes letterPop {
          0% {
            opacity: 0;
            transform: translateY(25px) scale(0.8);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          :global(*) {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

    </div>
  );
}



"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const backgroundImages = [
    "https://i.pinimg.com/1200x/44/da/85/44da85ea884fe2b7706c8e17cbda4a28.jpg",
    "https://i.pinimg.com/736x/d9/97/c0/d997c0d81fdbac41e7f8a2727aa11b05.jpg",
    "https://i.pinimg.com/1200x/3c/34/21/3c34214a87def950c250aa977f5d47f7.jpg",
    "https://i.pinimg.com/1200x/ee/ba/dd/eebadd3157b1c42ef79c1c879c22af3b.jpg",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative bg-white h-[480px] pt-32 pb-16 overflow-hidden">
      {/* Background Image Slider */}
      <div className="absolute inset-0">
        {backgroundImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-60" : "opacity-0"
            }`}
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize: "contain",
              backgroundPosition: "center",
            }}
          />
        ))}
      </div>

      {/* Decorative Blur BG */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-emerald-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-rose-500 rounded-full blur-3xl"></div>
      </div>

      {/* CONTENT */}
      <div className="relative max-w-6xl mx-auto mt-10 px-4 text-center flex flex-col items-center justify-center">

        {/* ✨ Attractive Heading */}
        <h1 className="text-4xl md:text-5xl font-extrabold mb-10 leading-tight drop-shadow-lg">
          <span className="bg-gradient-to-r from-emerald-900 via-gray-800 to-emerald-900 bg-clip-text text-transparent">
            Find your
          </span>{" "}
          <span className="bg-gradient-to-r from-emerald-900 via-black to-emerald-900 bg-clip-text text-transparent animate-pulse">
            forever 💞
          </span>
        </h1>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-stretch gap-4 mb-12">
          
          {/* Bride */}
          <Link href="/register?type=bride" className="w-full sm:w-56">
            <button className="group relative w-full h-14 bg-gradient-to-r from-rose-500 to-rose-600 text-white px-6 rounded-xl hover:from-rose-600 hover:to-rose-700 transition-all duration-300 font-bold flex items-center justify-center shadow-xl hover:shadow-rose-500/50 hover:scale-105">
              
              <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <svg className="w-5 h-5 mr-2 relative z-10" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                  clipRule="evenodd"
                />
              </svg>

              <span className="relative z-10">Register as Bride</span>
            </button>
          </Link>

          {/* Groom */}
          <Link href="/register?type=groom" className="w-full sm:w-56">
            <button className="group relative w-full h-14 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white px-6 rounded-xl hover:from-emerald-700 hover:to-emerald-800 transition-all duration-300 font-bold flex items-center justify-center shadow-xl hover:shadow-emerald-500/50 hover:scale-105">
              
              <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <svg className="w-5 h-5 mr-2 relative z-10" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                  clipRule="evenodd"
                />
              </svg>

              <span className="relative z-10">Register as Groom</span>
            </button>
          </Link>
        </div>

        {/* Feature Pills */}
        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
          {[
            "Verified Profiles",
            "Privacy Protected",
            "Free Registration",
            "24/7 Support",
          ].map((item, i) => (
            <div
              key={i}
              className="bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-full text-emerald-900 text-sm font-medium hover:bg-emerald-100 transition-all duration-300 shadow-sm"
            >
              ✓ {item}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none">
          <path
            d="M0 80L60 70C120 60 240 40 360 30C480 20 600 20 720 25C840 30 960 40 1080 45C1200 50 1320 50 1380 50L1440 50V80H0Z"
            fill="#f0fdf4"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;

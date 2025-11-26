"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden pt-16 sm:pt-20 bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.25),_transparent_55%)]" />
        <div className="absolute inset-0 opacity-25 mix-blend-overlay bg-[radial-gradient(circle_at_bottom,_rgba(16,185,129,0.45),_transparent_50%)]" />
      </div>

      <div className="absolute inset-0 hidden sm:block">
        <div className="absolute inset-y-0 left-0 w-full lg:w-3/4 bg-gradient-to-r from-emerald-950/95 via-emerald-900/90 to-transparent" />
        <Image
          src="/kandy.jpg"
          alt="Kandy landscape"
          fill
          priority
          className="object-cover opacity-20"
        />
      </div>

      <div className="relative z-10 w-full">
        <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] items-center lg:gap-0">
          {/* Image - goes above on mobile */}
          <motion.div
            className="relative order-first lg:order-last w-full h-[320px] sm:h-[420px] lg:h-[90vh] min-h-[420px]"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: isLoaded ? 1 : 0, x: isLoaded ? 0 : 50 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Image
              src="/hero.png"
              alt="Green Breeze Villa"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover lg:object-cover lg:object-left"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/30 to-transparent" />
          </motion.div>

          {/* Content */}
          <div className="px-6 sm:px-10 lg:pl-20 xl:pl-32 py-12 lg:py-0 text-center lg:text-left">
            <motion.p
              className="uppercase tracking-[0.3em] text-emerald-200 text-xs sm:text-sm mb-6"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: isLoaded ? 1 : 0, x: isLoaded ? 0 : -40 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              Green Breeze Villa
            </motion.p>

            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-playfair font-bold text-white leading-tight mb-6"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: isLoaded ? 1 : 0, x: isLoaded ? 0 : -50 }}
              transition={{ duration: 0.8, delay: 0.25 }}
            >
              Luxury in Nature&apos;s Embrace
            </motion.h1>

            <motion.p
              className="text-base sm:text-lg md:text-xl font-playfair text-emerald-100 leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: isLoaded ? 1 : 0, x: isLoaded ? 0 : -50 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Escape to a sanctuary where contemporary design meets tropical serenity. Discover curated experiences, signature suites, and personalized hospitality crafted for discerning travelers.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: isLoaded ? 1 : 0, x: isLoaded ? 0 : -50 }}
              transition={{ duration: 0.8, delay: 0.55 }}
            >
              <motion.button
                className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-emerald-900 rounded-full font-playfair font-semibold text-base sm:text-lg hover:bg-emerald-50 transition-colors shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Suites
              </motion.button>
              <motion.button
                className="px-6 sm:px-8 py-3 sm:py-4 bg-transparent text-white rounded-full font-playfair font-semibold text-base sm:text-lg hover:bg-white/10 transition-colors border-2 border-white"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Reserve Now
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </motion.div>
    </section>
  );
}


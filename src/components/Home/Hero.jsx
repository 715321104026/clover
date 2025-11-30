// src/sections/Hero.jsx
import React from "react";
import { motion } from "framer-motion";
import { FiInfo, FiArrowRight } from "react-icons/fi";

export default function Hero() {
  return (
    <section className="relative w-full pt-40 pb-24 bg-gradient-to-br from-white to-[#f3ffdb] overflow-hidden">

      {/* LEFT Floating Illustration */}
      <motion.img
        src="https://framerusercontent.com/images/V5YJlEtdhadO7vujOvPN6WJ47I.png?width=2469&height=2288"
        alt="left-icon"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-0 w-[200px] md:w-[300px] opacity-95 pointer-events-none select-none"
      />

      {/* RIGHT Floating Illustration */}
      <motion.img
        src="https://framerusercontent.com/images/uXEz1rLWGpJlZ46ieqKbaxn0s.png?width=3034&height=2396"
        alt="right-icon"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, -20, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-0 top-32 w-[200px] md:w-[300px] opacity-95 pointer-events-none select-none"
      />

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-5 relative z-10">

        {/* Highlight Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto w-fit px-5 py-2 bg-[#f3ffdb] text-green-700 rounded-full text-sm font-medium"
        >
          55,000+ Trusted Businesses
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center text-4xl md:text-6xl font-bold text-black mt-6 leading-tight"
        >
          Put More Cash Back in Your <br /> Business Pocket.
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center max-w-2xl mx-auto mt-6 text-gray-600 text-lg"
        >
          Maximize savings with GreenClover, the AI-powered business card that
          optimizes every purchase, giving you unmatched value effortlessly.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex justify-center gap-4 mt-10"
        >
          {/* More Info Button */}
          <button className="px-6 py-3 border rounded-xl text-gray-800 hover:bg-gray-100 transition flex items-center gap-2">
            <FiInfo className="text-lg" />
            More Info
          </button>

          {/* Get Started Button */}
          <button className="px-6 py-3 rounded-xl bg-black text-white font-medium hover:bg-gray-900 transition flex items-center gap-2">
            <FiArrowRight className="text-lg" />
            Get Started
          </button>
        </motion.div>

        {/* Footer Notes */}
        <p className="text-center text-gray-500 mt-8 text-sm">
          *No long-term commitment, cancel anytime.*
        </p>
        <p className="text-center text-gray-500 text-sm">
          *Instant savings first, monthly updates on the 1st.*
        </p>

      </div>
    </section>
  );
}

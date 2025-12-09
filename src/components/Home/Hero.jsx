// src/sections/Hero.jsx
import React from "react";
import { motion } from "framer-motion";
import {  FiArrowRight } from "react-icons/fi";
import { GoQuestion } from "react-icons/go";
import { MdArrowOutward } from "react-icons/md";


export default function Hero() {
  return (
    <section className="relative w-full pt-28 md:pt-40 pb-20 bg-gradient-to-br from-white to-[#f3ffdb] overflow-hidden">

      {/* LEFT Floating Illustration */}
      <motion.img
        src="https://framerusercontent.com/images/V5YJlEtdhadO7vujOvPN6WJ47I.png?width=2469&height=2288"
        alt="left-icon"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-0 w-[140px] md:w-[260px] opacity-95 pointer-events-none select-none"
      />

      {/* RIGHT Floating Illustration */}
      <motion.img
        src="https://framerusercontent.com/images/uXEz1rLWGpJlZ46ieqKbaxn0s.png?width=3034&height=2396"
        alt="right-icon"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, -20, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-0 top-24 w-[140px] md:w-[260px] opacity-95 pointer-events-none select-none"
      />

      {/* NEW — Decorative Top-Right SVG */}
      <motion.img
        src="https://greenclover.framer.website/#svg12441347657"
        alt="decorative swirl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.9 }}
        transition={{ duration: 1 }}
        className="absolute right-5 top-5 w-28 md:w-40 opacity-60 pointer-events-none select-none"
      />

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-5 relative z-10">

        {/* Highlight Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto w-fit px-4 py-1.5 bg-[#efffd1] text-black rounded-full text-xs md:text-sm font-medium"
        >
          55,000+ trusted Businesses
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center text-3xl md:text-6xl font-bold text-black mt-5 leading-snug md:leading-tight"
        >
          Put More Cash Back in Your <br className="hidden md:block" /> 
          Business Pocket.
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center max-w-xl mx-auto mt-4 text-gray-600 text-base md:text-lg"
        >
          Maximize savings with GreenClover, the AI-powered business card that
          optimizes every purchase, giving you unmatched value effortlessly.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col md:flex-row justify-center gap-3 md:gap-4 mt-8"
        >
          {/* More Info Button */}
          <button className="px-6 py-3 border rounded-xl text-gray-800 hover:bg-gray-100 transition flex items-center justify-center gap-2 text-sm md:text-base">
            <GoQuestion className="text-lg" />
            More Info     
          </button>

          {/* Get Started Button */}
          <button className="px-6 py-3 rounded-xl bg-black text-white font-medium hover:bg-gray-900 transition flex items-center justify-center gap-2 text-sm md:text-base">
            <MdArrowOutward  className="text-lg" />
            Get Started
          </button>
        </motion.div>

        {/* Footer Notes */}
        <p className="text-center text-gray-500 mt-7 text-xs md:text-sm">
          *No long-term commitment, cancel anytime.*
        </p>
        <p className="text-center text-gray-500 text-xs md:text-sm">
          *Instant savings first, monthly updates on the 1st.*
        </p>

      </div>
    </section>
  );
}

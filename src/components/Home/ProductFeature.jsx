// src/sections/ProductFeature.jsx
import React from "react";
import { motion } from "framer-motion";
import { FiBox } from "react-icons/fi";
import { MdArrowOutward } from "react-icons/md";

export default function ProductFeature() {
  // Fade + blur animation
  const fadeBlur = {
    hidden: { opacity: 0, filter: "blur(8px)", y: 40 },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: { duration: 0.9, ease: "easeOut" },
    },
  };

  return (
    <section id="product" className="relative w-full py-24 bg-[#f3ffdb] overflow-hidden">

      {/* Decorative Swirl Icon */}
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 200 70"
        fill="none"
        stroke="#D7F4A1"
        strokeWidth="6"
        strokeLinecap="round"
        className="absolute top-10 left-1/3 w-40 md:w-56 opacity-70 pointer-events-none select-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8, y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M5 20 C40 5, 80 5, 100 25 C120 45, 160 45, 180 25" />
      </motion.svg>

      <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT SIDE */}
        <div>
          {/* Badge */}
          <motion.div
            variants={fadeBlur}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex items-center gap-2 text-green-700 font-semibold"
          >
            <FiBox className="text-green-600 text-xl" />
            <span>Product</span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            variants={fadeBlur}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mt-4 text-gray-900"
          >
            AI-Driven Savings
          </motion.h2>

          {/* Subtext */}
          <motion.p
            variants={fadeBlur}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-gray-600 text-lg max-w-lg leading-relaxed"
          >
            Save more on every purchase with AI-powered optimization that ensures
            you get the best possible value for your business, automatically.
          </motion.p>

          {/* CTA Button */}
          <motion.button
            variants={fadeBlur}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8 px-6 py-3 rounded-xl bg-black text-white font-medium 
                       hover:bg-gray-900 transition flex items-center gap-2"
          >
            <MdArrowOutward /> Get Started
          </motion.button>
        </div>

        {/* RIGHT SIDE – CHART CARD */}
        <motion.div
          variants={fadeBlur}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="bg-white p-6 md:p-10 rounded-3xl shadow-xl border border-gray-100"
        >
          {/* Mini title */}
          <p className="font-semibold text-gray-700 mb-4">Revenue</p>

          {/* Chart Image */}
          <img
            src="https://framerusercontent.com/images/H4JjQ4PE26wpXn9qoxGfvuMFbE.svg?scale-down-to=1024&width=1246&height=586"
            alt="chart"
            className="w-full rounded-xl"
          />

          {/* Legend */}
          <div className="flex items-center gap-6 mt-4 text-gray-700 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-green-300"></span> Sales
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-black"></span> Profit
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

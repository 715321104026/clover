// src/sections/RealTimeInsights.jsx
import React from "react";
import { motion } from "framer-motion";
import { FiBox } from "react-icons/fi";
import { MdArrowOutward } from "react-icons/md";

export default function RealTimeInsights() {
  // Fade + blur animation
  const fadeBlur = {
    hidden: { opacity: 0, filter: "blur(8px)", y: 40 },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="relative w-full py-28 bg-gradient-to-br from-[#f3ffdb] to-white overflow-hidden">

      {/* FLOATING SWIRL DECORATION */}
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 200 70"
        fill="none"
        stroke="#D7F7A7"
        strokeWidth="6"
        strokeLinecap="round"
        className="absolute top-8 right-20 w-40 md:w-56 opacity-60 pointer-events-none select-none"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M5 20 C40 5, 80 5, 100 25 C120 45, 160 45, 180 25" />
      </motion.svg>

      {/* GRID LAYOUT */}
      <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT SIDE – CHART CARD */}
        <motion.div
          variants={fadeBlur}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-white p-6 md:p-10 rounded-3xl shadow-xl border border-gray-100"
        >
          <p className="font-semibold text-gray-800 mb-4 text-lg">Sales Analytics</p>

          {/* Responsive chart image */}
          <div className="w-full aspect-[4/3] overflow-hidden rounded-2xl bg-gray-50 flex items-center justify-center">
            <img
              src="https://framerusercontent.com/images/dnleWT4OGUEIMp4DxoSvtLuUUbU.svg?width=1200"
              alt="sales analytics chart"
              className="w-full h-full object-contain"
            />
          </div>
        </motion.div>

        {/* RIGHT SIDE – TEXT + CTA */}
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
            className="text-4xl md:text-5xl font-bold mt-4 text-gray-900 leading-tight"
          >
            Real-Time Insights
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={fadeBlur}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-gray-600 text-lg max-w-xl leading-relaxed"
          >
            Track your spending with detailed analytics and real-time updates,
            giving you full transparency and control over every transaction.
          </motion.p>

          {/* CTA Button */}
          <motion.button
            variants={fadeBlur}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8 px-6 py-3 rounded-xl bg-black text-white font-medium 
                       hover:bg-gray-900 transition flex items-center gap-2 shadow-md"
          >
            <MdArrowOutward /> Get Started
          </motion.button>
        </div>

      </div>
    </section>
  );
}

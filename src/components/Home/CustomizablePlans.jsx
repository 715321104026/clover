// src/sections/CustomizablePlans.jsx
import React from "react";
import { motion } from "framer-motion";
import { FiBox } from "react-icons/fi";
import { MdArrowOutward } from "react-icons/md";

export default function CustomizablePlans() {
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
    <section className="relative w-full py-28 bg-gradient-to-br from-[#f3ffdb] to-[#f3ffdb] overflow-hidden">

      {/* Floating Swirl Decoration */}
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 200 70"
        fill="none"
        stroke="#D7F7A7"
        strokeWidth="6"
        strokeLinecap="round"
        className="absolute top-10 left-10 w-40 md:w-56 opacity-40 pointer-events-none select-none"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M5 20 C40 5, 80 5, 100 25 C120 45, 160 45, 180 25" />
      </motion.svg>

      {/* GRID Layout */}
      <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-16 items-center relative z-10">

        {/* Left Side Text */}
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
            Customizable Plans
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
            Choose flexible plans designed to grow with your business, offering 
            personalized options that adapt to meet your unique needs.
          </motion.p>

          {/* CTA Button */}
          <motion.button
            variants={fadeBlur}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8 px-6 py-3 rounded-xl bg-black text-white font-medium 
                       hover:bg-gray-900 transition flex items-center gap-2 shadow-lg"
          >
           <MdArrowOutward /> Get Started
          </motion.button>
        </div>

        {/* Right Side — Chart Card */}
        <motion.div
          variants={fadeBlur}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="bg-white p-6 md:p-10 rounded-3xl shadow-xl border border-gray-100"
        >
          <p className="font-semibold text-gray-800 mb-4 text-lg">Sales Details</p>

          {/* Responsive Chart Container */}
          <div className="w-full aspect-[4/3] overflow-hidden rounded-2xl bg-gray-50 flex items-center justify-center">
            <img
              src="https://framerusercontent.com/images/DuPJlG5NOfnDFCkFKZyPhsmpMY.svg?scale-down-to=1024&width=1246&height=552"
              alt="sales chart"
              className="w-full h-full object-contain"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

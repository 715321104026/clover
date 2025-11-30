// src/sections/GuaranteeCTA.jsx
import React from "react";
import { motion } from "framer-motion";
import { FiShield, FiCheckCircle, FiArrowRight, FiPhone } from "react-icons/fi";

export default function GuaranteeCTA() {
  const fadeBlur = {
    hidden: { opacity: 0, filter: "blur(6px)", y: 20 },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <section className="relative w-full pt-10 pb-24 bg-[#f3ffdb] overflow-hidden">

      {/* Swirl decoration */}
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 260 90"
        fill="none"
        stroke="#D7F7A7"
        strokeWidth="7"
        strokeLinecap="round"
        className="absolute left-10 top-24 w-36 md:w-48 opacity-70 pointer-events-none"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M10 40 C70 5, 110 5, 140 35 C180 75, 230 75, 250 35" />
      </motion.svg>

      {/* Guarantee Bar */}
      <motion.div
        variants={fadeBlur}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-center 
                   py-5 bg-[#f3ffdb] rounded-2xl shadow-sm border border-green-200"
      >
        <div className="flex justify-center items-center gap-2 text-gray-800 text-sm md:text-base">
          <FiShield className="text-xl text-black" /> 
          <span>100% Safe Purchase</span>
        </div>

        <div className="flex justify-center items-center gap-2 text-gray-800 text-sm md:text-base">
          <FiCheckCircle className="text-xl text-black" />
          <span>7-Day Money Back Guarantee</span>
        </div>

        <div className="flex justify-center items-center gap-2 text-gray-800 text-sm md:text-base">
          <FiArrowRight className="text-xl text-black" />
          <span>Delivery In &lt; 24h</span>
        </div>
      </motion.div>

      {/* CTA Card */}
      <motion.div
        variants={fadeBlur}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="max-w-3xl mx-auto mt-16 bg-white shadow-xl rounded-3xl p-10 text-center
                   border border-gray-200 backdrop-blur-md"
      >
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
          Not sure if we're a fit?
        </h2>

        <p className="text-gray-600 mt-3 text-base md:text-lg">
          Let's set up a 15-minute call to figure out if we can help you.
        </p>

        {/* UPDATED BUTTON → Opens Calendly */}
        <a
          href="https://calendly.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl 
                     flex items-center justify-center gap-2 mx-auto text-gray-800 
                     font-medium transition shadow-sm"
        >
          <FiPhone className="text-lg" /> Schedule A Call
        </a>
      </motion.div>

    </section>
  );
}

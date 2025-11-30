// src/sections/CTASection.jsx
import React from "react";
import { motion } from "framer-motion";

export default function CTASection() {
  const fadeUp = {
    hidden: { opacity: 0, y: 25, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="relative w-full py-28 bg-[#f4ffdc] overflow-hidden">

      {/* FLOATING SWIRL - TOP LEFT */}
      

      {/* FLOATING SWIRL - BOTTOM RIGHT */}
    

      {/* MAIN CONTENT */}
      <div className="max-w-4xl mx-auto text-center px-6 relative z-10">

        {/* HEADING (Clover text only, no icon) */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          className="text-green-700 font-semibold text-xl"
        >
          Clover
        </motion.div>

        {/* MAIN TITLE */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 leading-tight"
        >
          Start Saving More and Streamlining <br className="hidden md:block" />
          Your Business Today.
        </motion.h2>

        {/* SUBTEXT */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ delay: 0.2 }}
          className="text-gray-600 text-lg max-w-2xl mx-auto mt-6 leading-relaxed"
        >
          Experience the power of automated savings and optimized spending. 
          Get started now to boost your business efficiency and maximize returns.
        </motion.p>

        {/* CTA BUTTON — no icon */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ delay: 0.3 }}
          className="mt-10 flex justify-center"
        >
          <button
            className="px-7 py-3 bg-black text-white font-medium rounded-xl 
                       hover:bg-gray-900 transition shadow-md"
          >
            Get Started
          </button>
        </motion.div>

      </div>
    </section>
  );
}

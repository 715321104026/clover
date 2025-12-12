import React from "react";
import { motion } from "framer-motion";
import { FiTwitter } from "react-icons/fi";

export default function Improvements() {
  return (
    <section
      className="
        relative w-full min-h-screen flex items-center justify-center 
        bg-gradient-to-b from-white to-[#f4ffe9] overflow-hidden py-24
        px-6 md:px-8
      "
    >
      {/* Decorative Swirl */}
      <motion.img
        src="https://framerusercontent.com/images/PnUfqfZRl4jmUQhT1aZeuqNAmI.png?scale-down-to=512"
        alt=""
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.9 }}
        transition={{ duration: 1 }}
        className="
          absolute top-8 right-8 w-28 md:w-40 opacity-60 
          pointer-events-none select-none
        "
      />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-4xl text-center mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="
            text-3xl md:text-5xl font-semibold text-gray-900 
            leading-[1.25] tracking-tight
          "
        >
          Check out all the amazing <br className="hidden md:block" />
          improvements we’ve made for you.
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 5 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="
            max-w-2xl mt-6 mx-auto text-gray-600 
            text-base md:text-lg leading-relaxed
          "
        >
          Experience the power of automated savings and optimized spending.
          Get started now to boost your business efficiency and maximize returns.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25, duration: 0.55 }}
          className="mt-10"
        >
          <button
            className="
              px-8 py-3 rounded-xl shadow-sm
              bg-[#f8ffeb] hover:bg-[#f8ffeb] 
              transition-all duration-300
              flex items-center gap-2 mx-auto font-medium text-gray-800
            "
          >
            <FiTwitter className="text-xl" />
            Follow Us
          </button>
        </motion.div>
      </div>
    </section>
  );
}

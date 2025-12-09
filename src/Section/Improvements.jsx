import React from "react";
import { motion } from "framer-motion";
import { FiTwitter } from "react-icons/fi";

export default function Improvements() {
  return (
    <section className="relative w-full py-28 bg-gradient-to-b from-white to-[#f3ffe7] overflow-hidden">

      {/* Decorative swirl */}
      <motion.img
        src="https://framerusercontent.com/images/PnUfqfZRl4jmUQhT1aZeuqNAmI.png?scale-down-to=512"
        alt="swirl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.9 }}
        transition={{ duration: 1 }}
        className="absolute right-10 top-10 w-32 md:w-40 opacity-60 pointer-events-none select-none"
      />

      {/* MAIN CONTENT */}
      <div className="max-w-5xl mx-auto px-5 text-center relative z-10">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl font-bold text-gray-900 leading-snug"
        >
          Check out all the amazing <br className="hidden md:block" />
          improvements we’ve made for you.
        </motion.h2>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-gray-600 max-w-2xl mx-auto mt-6 text-base md:text-lg leading-relaxed"
        >
          Experience the power of automated savings and optimized spending.
          Get started now to boost your business efficiency and maximize returns.
        </motion.p>

        {/* Follow Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-10"
        >
          <button
            className="px-8 py-3 bg-[#e8f4d8] hover:bg-[#dff0c7] transition rounded-xl 
            text-gray-800 font-medium flex items-center justify-center gap-2 mx-auto shadow-sm"
          >
            <FiTwitter className="text-xl" />
            Follow Us
          </button>
        </motion.div>
      </div>
    </section>
  );
}

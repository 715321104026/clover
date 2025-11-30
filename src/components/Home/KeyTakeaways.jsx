// src/sections/KeyTakeaways.jsx
import React from "react";
import { motion } from "framer-motion";
import { FiStar, FiCalendar, FiTrendingUp } from "react-icons/fi";

export default function KeyTakeaways() {
  const fadeBlur = {
    hidden: { opacity: 0, filter: "blur(8px)", y: 30 },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  // 🔥 SCROLL ONLY UPWARDS
  const marqueeVariants = {
    animate: {
      y: ["0%", "-100%"],
      transition: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 12,
        ease: "linear",
      },
    },
  };

  const items = [
    {
      title: "Experience Fully Automated Business Savings",
      icon: <FiStar className="text-2xl text-black" />,
    },
    {
      title: "Efficient Expense Management Tools",
      icon: <FiCalendar className="text-2xl text-black" />,
    },
    {
      title: "Maximize Your Business Savings Potential",
      icon: <FiTrendingUp className="text-2xl text-black" />,
    },
  ];

  return (
    <section className="relative w-full py-24 bg[#f3ffdb] overflow-hidden">

      {/* Floating swirl */}
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 260 90"
        fill="none"
        stroke="#D7F7A7"
        strokeWidth="7"
        strokeLinecap="round"
        className="absolute right-10 top-20 w-44 md:w-56 opacity-60"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M10 40 C70 5, 110 5, 140 35 C180 75, 230 75, 250 35" />
      </motion.svg>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT */}
        <div>
          <motion.div
            variants={fadeBlur}
            initial="hidden"
            whileInView="visible"
            className="flex items-center gap-2 text-green-700 font-semibold"
          >
            <FiStar className="text-green-700 text-xl" />
            <span>KEY TAKEAWAYS</span>
          </motion.div>

          <motion.h2
            variants={fadeBlur}
            initial="hidden"
            whileInView="visible"
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mt-4 text-gray-900"
          >
            Maximize Your Savings with <br /> Smart Automation
          </motion.h2>

          <motion.p
            variants={fadeBlur}
            initial="hidden"
            whileInView="visible"
            transition={{ delay: 0.2 }}
            className="text-gray-600 mt-4 text-lg"
          >
            Save effortlessly with smart automation that maximizes rewards on every purchase.
          </motion.p>

          <motion.button
            variants={fadeBlur}
            initial="hidden"
            whileInView="visible"
            transition={{ delay: 0.3 }}
            className="mt-8 px-6 py-3 rounded-xl bg-black text-white hover:bg-gray-900 transition"
          >
            ↗ Get Started
          </motion.button>
        </div>

        {/* RIGHT – Scroll Velocity */}
        <div className="relative h-[300px] md:h-[380px] overflow-hidden">
          <motion.div
            variants={marqueeVariants}
            animate="animate"
            className="flex flex-col gap-6"
          >
            {[...items, ...items].map((item, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-xl p-6 rounded-2xl shadow-md border hover:shadow-xl transition flex justify-between items-center"
              >
                <p className="text-gray-800 font-medium text-lg">{item.title}</p>
                {item.icon}
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}

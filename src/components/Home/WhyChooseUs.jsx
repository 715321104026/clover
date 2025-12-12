// src/sections/WhyChooseUs.jsx
import React from "react";
import { motion } from "framer-motion";
import { FiStar, FiBarChart2, FiRefreshCw, FiTrendingUp } from "react-icons/fi";

export default function WhyChooseUs() {

  const items = [
    "Real-Time Reports",
    "Secure Transactions",
    "Dedicated Support",
    "Automatic Adjustments",
    "Instant Savings",
    "Flexible Payments",
    "Smart Spending",
    "Customizable Plans",
    "Fast Approvals",
    "AI-Powered Insights",
  ];

  return (
    <section className="relative w-full py-24 md:py-32 bg-[#f3ffdb] overflow-hidden">

      {/* Decorative swirl */}
      <motion.img
        src="https://framerusercontent.com/images/PnUfqfZRl4jmUQhT1aZeuqNAmI.png?scale-down-to=512"
        alt="swirl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ duration: 1 }}
        className="absolute right-4 md:right-10 top-10 md:top-24 w-28 md:w-52 opacity-40 pointer-events-none select-none"
      />

      <div className="max-w-7xl mx-auto px-5 md:px-8 relative z-10">

        {/* Badge */}
        <div className="flex items-center gap-2 text-green-700 font-semibold">
          <FiStar className="text-green-600 text-xl" />
          <span>THE CLOVER ADVANTAGES</span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold mt-4 text-gray-900 leading-snug">
          Why Choose Us ?
        </h2>

        {/* Subheading */}
        <p className="text-gray-600 max-w-2xl mt-4 text-base md:text-lg leading-relaxed">
          Leverage the power of AI to automatically optimize your purchases,
          ensuring you get the best value for your business with every transaction.
        </p>

        {/* Feature Cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">

          {/* Card Component */}
          {[
            {
              icon: <FiTrendingUp />,
              title: "AI-Optimized Savings – No Effort Required",
              desc: "Never miss an opportunity to save. Our AI adjusts dynamically to maximize your savings."
            },
            {
              icon: <FiBarChart2 />,
              title: "Real-Time Insights – Smarter Spending",
              desc: "Stay in control with detailed analytics and intelligent insights."
            },
            {
              icon: <FiRefreshCw />,
              title: "Flexible Plans – Tailored for You",
              desc: "Adaptive plans help ensure maximum value for your business."
            }
          ].map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 + index * 0.1 }}
              className="bg-white p-7 md:p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-black text-white text-xl">
                {card.icon}
              </div>

              <h3 className="text-xl md:text-2xl font-semibold mt-6">
                {card.title}
              </h3>

              <p className="text-gray-600 mt-3 leading-relaxed text-sm md:text-base">
                {card.desc}
              </p>
            </motion.div>
          ))}

        </div>

        {/* Two Row Marquee */}
        <section className="relative w-full py-16 mt-20 overflow-hidden">

          {/* Left blur fade */}
          <div className="absolute left-0 top-0 h-full w-20 md:w-32 bg-gradient-to-r from-[#f3ffdb] via-[#f3ffdb]/70 to-transparent backdrop-blur-[2px] pointer-events-none"></div>

          {/* Right blur fade */}
          <div className="absolute right-0 top-0 h-full w-20 md:w-32 bg-gradient-to-l from-[#f3ffdb] via-[#f3ffdb]/70 to-transparent backdrop-blur-[2px] pointer-events-none"></div>

          {/* Row 1 */}
          <div className="overflow-hidden mb-6">
            <motion.div
              animate={{ x: ["0%", "-100%"] }}
              transition={{
                repeat: Infinity,
                duration: 22,
                ease: "linear",
              }}
              className="flex gap-6 whitespace-nowrap"
            >
              {[...items, ...items].map((label, i) => (
                <div
                  key={`row1-${i}`}
                  className="px-5 py-3 bg-white text-gray-700 text-sm md:text-base font-medium rounded-3xl shadow-sm border border-gray-200 hover:shadow-md transition"
                >
                  {label}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Row 2 */}
          <div className="overflow-hidden">
            <motion.div
              animate={{ x: ["-100%", "0%"] }}
              transition={{
                repeat: Infinity,
                duration: 24,
                ease: "linear",
              }}
              className="flex gap-6 whitespace-nowrap"
            >
              {[...items, ...items].map((label, i) => (
                <div
                  key={`row2-${i}`}
                  className="px-5 py-3 bg-white text-gray-700 text-sm md:text-base font-medium rounded-3xl shadow-sm border border-gray-200 hover:shadow-md transition"
                >
                  {label}
                </div>
              ))}
            </motion.div>
          </div>

        </section>

      </div>
    </section>
  );
}

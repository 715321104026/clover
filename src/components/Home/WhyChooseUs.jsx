// src/sections/WhyChooseUs.jsx
import React from "react";
import { motion } from "framer-motion";
import { FiStar, FiBarChart2, FiRefreshCw, FiTrendingUp } from "react-icons/fi";

export default function WhyChooseUs() {

  // Marquee items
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
    <section className="relative w-full py-28 bg-[#fbfef3] overflow-hidden">

      {/* Decorative swirl */}
      <motion.img
        src="https://framerusercontent.com/images/PnUfqfZRl4jmUQhT1aZeuqNAmI.png?scale-down-to=512"
        alt="swirl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ duration: 1 }}
        className="absolute right-10 top-24 w-40 md:w-52 opacity-50 pointer-events-none select-none"
      />

      <div className="max-w-7xl mx-auto px-5 relative z-10">

        {/* Section Badge */}
        <div className="flex items-center gap-2 text-green-700 font-semibold">
          <FiStar className="text-green-600 text-xl" />
          <span>THE CLOVER ADVANTAGES</span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mt-4 text-gray-900">
          Why Choose Us ?
        </h2>

        {/* Subheading */}
        <p className="text-gray-600 max-w-2xl mt-4 text-lg leading-relaxed">
          Leverage the power of AI to automatically optimize your purchases,
          ensuring you get the best value for your business with every transaction.
        </p>

        {/* Feature Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-black text-white text-xl">
              <FiTrendingUp />
            </div>
            <h3 className="text-2xl font-semibold mt-6">
              AI-Optimized Savings – <br /> No Effort Required
            </h3>
            <p className="text-gray-600 mt-3 leading-relaxed">
              Never miss an opportunity to save. Our AI adjusts dynamically to maximize your savings.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-black text-white text-xl">
              <FiBarChart2 />
            </div>
            <h3 className="text-2xl font-semibold mt-6">
              Real-Time Insights – <br /> Smarter Spending
            </h3>
            <p className="text-gray-600 mt-3 leading-relaxed">
              Stay in control with detailed analytics and intelligent insights.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-black text-white text-xl">
              <FiRefreshCw />
            </div>
            <h3 className="text-2xl font-semibold mt-6">
              Flexible Plans – <br /> Tailored for You
            </h3>
            <p className="text-gray-600 mt-3 leading-relaxed">
              Adaptive plans help ensure maximum value for your business.
            </p>
          </motion.div>

        </div>

        {/* ================= TWO-ROW MARQUEE ================= */}
        <section className="relative w-full py-20 mt-20 overflow-hidden">

          {/* Left Fade */}
          <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-green-200 to-transparent pointer-events-none"></div>

          {/* Right Fade */}
          <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-green-200 to-transparent pointer-events-none"></div>

          {/* Row 1 – Move Left */}
          <div className="overflow-hidden mb-6">
            <motion.div
              animate={{ x: ["0%", "-100%"] }}
              transition={{
                repeat: Infinity,
                duration: 20,
                ease: "linear",
              }}
              className="flex gap-6 whitespace-nowrap"
            >
              {[...items, ...items].map((label, i) => (
                <div
                  key={"row1-" + i}
                  className="px-6 py-3 bg-white text-gray-700 font-medium rounded-3xl shadow-sm border border-gray-200 hover:shadow-md transition whitespace-nowrap"
                >
                  {label}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Row 2 – Move Right */}
          <div className="overflow-hidden">
            <motion.div
              animate={{ x: ["-100%", "0%"] }}
              transition={{
                repeat: Infinity,
                duration: 22,
                ease: "linear",
              }}
              className="flex gap-6 whitespace-nowrap"
            >
              {[...items, ...items].map((label, i) => (
                <div
                  key={"row2-" + i}
                  className="px-6 py-3 bg-white text-gray-700 font-medium rounded-3xl shadow-sm border border-gray-200 hover:shadow-md transition whitespace-nowrap"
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

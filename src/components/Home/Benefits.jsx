// src/sections/Benefits.jsx
import React from "react";
import { motion } from "framer-motion";
import {
  FiStar,
  FiActivity,
  FiRefreshCw,
  FiDollarSign,
  FiLock,
  FiHeadphones,
  FiSettings,
} from "react-icons/fi";

export default function Benefits() {
  // Smooth fade + slide animation for each card
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.6,
        ease: "easeOut",
      },
    }),
  };

  // Soft hover interaction
  const hoverAnim = {
    scale: 1.04,
    boxShadow:
      "0px 20px 40px rgba(0,0,0,0.08), 0px 10px 20px rgba(0,0,0,0.05)",
    transition: { duration: 0.3, ease: "easeOut" },
  };

  return (
    <section id="benefits" className="relative w-full py-28 bg-gradient-to-br from-green-[#f3ffdb] to-white overflow-hidden">

      {/* Floating Decorative Swirl */}
      <motion.img
        src="https://framerusercontent.com/images/PnUfqfZRl4jmUQhT1aZeuqNAmI.png"
        alt="swirl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8, y: [0, -12, 0] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-10 top-24 w-40 md:w-52 opacity-50 pointer-events-none select-none"
      />

      <div className="max-w-7xl mx-auto px-5 relative z-10">

        {/* Section Badge */}
        <div className="flex items-center gap-2 text-green-700 font-semibold">
          <FiStar className="text-green-700 text-xl" />
          <span>BENEFITS</span>
        </div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-4xl md:text-5xl font-bold mt-4 text-gray-900"
        >
          Why We Shine ?
        </motion.h2>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.6, ease: "easeOut" }}
          className="text-gray-600 max-w-2xl mt-4 text-lg leading-relaxed"
        >
          Leverage the power of AI to automatically optimize your purchases,
          ensuring you achieve maximum value with every transaction.
        </motion.p>

        {/* Cards Section */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

          {/* ----- ALL BENEFIT CARDS BELOW ----- */}

          {[
            {
              icon: <FiDollarSign className="text-3xl text-black" />,
              label: "Instant Savings",
              desc: "Get immediate savings on every purchase, powered by AI to optimize your transactions in real time.",
            },
            {
              icon: <FiActivity className="text-3xl text-black" />,
              label: "Real-Time Insights",
              desc: "Access detailed spending reports and intelligent insights to stay informed at every step.",
            },
            {
              icon: <FiRefreshCw className="text-3xl text-black" />,
              label: "Flexible Plans",
              desc: "Choose customizable plans that adapt to your business needs for total flexibility.",
            },
            {
              icon: <FiLock className="text-3xl text-black" />,
              label: "Secure Transactions",
              desc: "Every transaction is protected with enterprise-grade encryption to keep your data safe.",
            },
            {
              icon: <FiSettings className="text-3xl text-black" />,
              label: "Adaptive Features",
              desc: "Enjoy automatic adjustments based on spending behavior and real-time business needs.",
            },
            {
              icon: <FiHeadphones className="text-3xl text-black" />,
              label: "Dedicated Support",
              desc: "Get personalized assistance from our expert support team whenever you need it.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={hoverAnim}
              className="bg-[#f8ffeb] p-8 rounded-2xl shadow-sm border border-gray-100 transition cursor-pointer"
            >
              <div className="flex justify-between items-start">
                {item.icon}
                <div className="w-10 h-10 rounded-full bg-gray-100 flex justify-center items-center">
                  <FiActivity className="text-gray-700" />
                </div>
              </div>

              <h3 className="text-2xl font-semibold mt-6">{item.label}</h3>
              <p className="text-gray-600 mt-3 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

// src/sections/Approach.jsx
import React from "react";
import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";

export default function Approach() {
  // Shared fade + blur animation
  const fadeBlur = {
    hidden: { opacity: 0, filter: "blur(10px)", y: 40 },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: { duration: 0.9, ease: "easeOut" },
    },
  };

  // Stagger card animation
  const cardVariants = {
    hidden: { opacity: 0, filter: "blur(12px)", y: 50 },
    visible: (i) => ({
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        delay: i * 0.25,
        duration: 1,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section className="relative w-full py-28 bg-[#f3ffdb] overflow-hidden">

      {/* Floating Swirl Decoration */}
      <motion.img
        src="https://framerusercontent.com/images/PnUfqfZRl4jmUQhT1aZeuqNAmI.png"
        alt="swirl"
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 0.8, y: [0, -12, 0] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-10 top-20 w-40 md:w-56 opacity-50 pointer-events-none select-none"
      />

      <div className="max-w-7xl mx-auto px-5 relative z-10">

        {/* SECTION BADGE */}
        <motion.div
          variants={fadeBlur}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex items-center gap-2 text-green-700 font-semibold"
        >
          <FiStar className="text-green-700 text-xl" />
          <span>PROCESS</span>
        </motion.div>

        {/* HEADING */}
        <motion.h2
          variants={fadeBlur}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold mt-4 text-gray-900"
        >
          Our Approach
        </motion.h2>

        {/* SUBHEADING */}
        <motion.p
          variants={fadeBlur}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-700 max-w-3xl mt-4 text-lg leading-relaxed"
        >
          Our streamlined process ensures quick, efficient results, from setup to completion.
          Enjoy clear steps and full transparency at every stage.
        </motion.p>

        {/* ==== GRID OF CARDS ==== */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* CARD 01 */}
          <motion.div
            custom={0}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{
              scale: 1.03,
              y: -4,
              boxShadow: "0px 18px 35px rgba(0,0,0,0.12)",
              transition: { duration: 0.3 },
            }}
            className="bg-white/70 backdrop-blur-xl p-10 rounded-2xl shadow-sm border border-gray-200 transition"
          >
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 font-semibold">
              01
            </div>

            <h3 className="text-2xl font-semibold mt-6">Simplified Onboarding</h3>

            <ul className="mt-4 text-gray-600 space-y-3 leading-relaxed text-lg">
              <li>• Quick and easy setup for immediate use.</li>
              <li>• Step-by-step guidance for smooth integration.</li>
              <li>• No technical expertise required.</li>
            </ul>
          </motion.div>

          {/* CARD 02 */}
          <motion.div
            custom={1}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{
              scale: 1.03,
              y: -4,
              boxShadow: "0px 18px 35px rgba(0,0,0,0.12)",
              transition: { duration: 0.3 },
            }}
            className="bg-white/70 backdrop-blur-xl p-10 rounded-2xl shadow-sm border border-gray-200 transition"
          >
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 font-semibold">
              02
            </div>

            <h3 className="text-2xl font-semibold mt-6">AI-Powered Efficiency</h3>

            <ul className="mt-4 text-gray-600 space-y-3 leading-relaxed text-lg">
              <li>• Automatic savings on every transaction.</li>
              <li>• Real-time analytics to track spending.</li>
              <li>• Intelligent adjustments to maximize value.</li>
            </ul>
          </motion.div>

          {/* CARD 03 */}
          <motion.div
            custom={2}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{
              scale: 1.03,
              y: -4,
              boxShadow: "0px 18px 35px rgba(0,0,0,0.12)",
              transition: { duration: 0.3 },
            }}
            className="bg-white/70 backdrop-blur-xl p-10 rounded-2xl shadow-sm border border-gray-200 transition"
          >
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 font-semibold">
              03
            </div>

            <h3 className="text-2xl font-semibold mt-6">Transparent Communication</h3>

            <ul className="mt-4 text-gray-600 space-y-3 leading-relaxed text-lg">
              <li>• Regular progress updates.</li>
              <li>• Clear terms with no surprises.</li>
              <li>• Dedicated support at every stage.</li>
            </ul>
          </motion.div>

          {/* CARD 04 */}
          <motion.div
            custom={3}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{
              scale: 1.03,
              y: -4,
              boxShadow: "0px 18px 35px rgba(0,0,0,0.12)",
              transition: { duration: 0.3 },
            }}
            className="bg-white/70 backdrop-blur-xl p-10 rounded-2xl shadow-sm border border-gray-200 transition"
          >
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 font-semibold">
              04
            </div>

            <h3 className="text-2xl font-semibold mt-6">Flexible Solutions</h3>

            <ul className="mt-4 text-gray-600 space-y-3 leading-relaxed text-lg">
              <li>• Customizable plans for your needs.</li>
              <li>• Monthly adjustments for flexibility.</li>
              <li>• Upgrade or adjust anytime.</li>
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

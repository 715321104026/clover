// src/sections/Comparison.jsx
import React from "react";
import { motion } from "framer-motion";
import { FiGrid, FiCheck } from "react-icons/fi";

export default function Comparison() {
  const fadeBlur = {
    hidden: { opacity: 0, filter: "blur(6px)", y: 30 },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const tableData = [
    { feature: "AI-Powered Savings", clover: true, nectar: false, proeco: false },
    { feature: "Real-Time Insights", clover: true, nectar: false, proeco: false },
    { feature: "Customizable Plans", clover: true, nectar: false, proeco: false },
    { feature: "Customer Support", clover: true, nectar: false, proeco: false },
    { feature: "No Hidden Fees", clover: true, nectar: false, proeco: false },
    { feature: "AI Data Enhancement", clover: true, nectar: false, proeco: false },
    { feature: "Integrations", clover: true, nectar: false, proeco: false },
  ];

  return (
    <section className="relative w-full py-28 bg-[#f3ffdb] overflow-hidden">

      {/* Floating swirl right side */}
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 260 90"
        fill="none"
        stroke="#D9F7A9"
        strokeWidth="7"
        strokeLinecap="round"
        className="absolute right-10 top-16 w-40 md:w-56 opacity-70 pointer-events-none"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M10 40 C70 5, 110 5, 140 35 C180 75, 230 75, 250 35" />
      </motion.svg>

      <div className="max-w-7xl mx-auto px-5 relative z-10">

        {/* Badge */}
        <motion.div
          variants={fadeBlur}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex justify-center items-center gap-2 text-[#f3ffdb] font-semibold"
        >
          <FiGrid className="text-[#f3ffdb] text-xl" />
          <span>COMPARISON</span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          variants={fadeBlur}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-center text-4xl md:text-5xl font-bold mt-4 text-gray-900"
        >
          Our Value vs. Competitor Value
        </motion.h2>

        {/* Description */}
        <motion.p
          variants={fadeBlur}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-center max-w-3xl mx-auto mt-4 text-gray-600 text-lg"
        >
          Compare our SaaS to the competition and discover how we offer better value,
          more savings, and greater flexibility for your business.
        </motion.p>

        {/* TABLE */}
        <motion.div
          variants={fadeBlur}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-14 overflow-x-auto rounded-3xl border border-[#f3ffdb] shadow-sm bg-white/70 backdrop-blur-xl"
        >
          <table className="min-w-full text-left">
            <thead>
              <tr className="bg-green-100/60 text-gray-800">
                <th className="py-5 px-6 font-semibold text-sm md:text-base">FEATURES</th>

                <th className="py-5 px-6 font-semibold text-center bg-green-200 text-gray-900 text-sm md:text-base">
                  <div className="flex flex-col items-center">
                    <img src="https://framerusercontent.com/images/KBXmurAlNWp1ASYIJBZflcRzcyQ.svg" alt="clover" className="w-6 mb-1" />
                    Clover
                  </div>
                </th>

                <th className="py-5 px-6 font-semibold text-center text-sm md:text-base">
                  <div className="flex flex-col items-center">
                    <img src="https://cdn-icons-png.flaticon.com/512/5968/5968890.png" className="w-6 mb-1 opacity-60" />
                    Nectar
                  </div>
                </th>

                <th className="py-5 px-6 font-semibold text-center text-sm md:text-base">
                  <div className="flex flex-col items-center">
                    <img src="https://cdn-icons-png.flaticon.com/512/616/616408.png" className="w-6 mb-1 opacity-60" />
                    Proeco
                  </div>
                </th>
              </tr>
            </thead>

            <tbody>
              {tableData.map((row, i) => (
                <tr key={i} className="border-t border-green-100">
                  <td className="py-5 px-6 text-gray-800 text-sm md:text-base">
                    {row.feature}
                  </td>

                  {/* Clover Column */}
                  <td className="py-5 px-6 text-center">
                    {row.clover ? (
                      <FiCheck className="text-xl text-black mx-auto" />
                    ) : (
                      <span className="text-xl text-gray-500">—</span>
                    )}
                  </td>

                  {/* Nectar Column */}
                  <td className="py-5 px-6 text-center">
                    {row.nectar ? (
                      <FiCheck className="text-xl text-black mx-auto" />
                    ) : (
                      <span className="text-xl text-gray-500">—</span>
                    )}
                  </td>

                  {/* Proeco Column */}
                  <td className="py-5 px-6 text-center">
                    {row.proeco ? (
                      <FiCheck className="text-xl text-black mx-auto" />
                    ) : (
                      <span className="text-xl text-gray-500">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}

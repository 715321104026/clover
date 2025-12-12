// src/sections/Pricing.jsx
import React from "react";
import { motion } from "framer-motion";
import { FiTag, FiCheck, FiArrowRight } from "react-icons/fi";

export default function Pricing() {
  const fadeBlur = {
    hidden: { opacity: 0, filter: "blur(6px)", y: 30 },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const plans = [
    {
      title: "Starter Plan",
      price: "$99/month",
      features: [
        "Core AI-powered savings features",
        "Real-time spending insights",
        "Basic customer support via email",
        "Access to standard reporting tools",
        "Monthly plan adjustments",
        "No long-term commitments",
      ],
      highlight: false,
    },
    {
      title: "Pro Plan",
      price: "$199/month",
      highlight: true,
      features: [
        "Advanced AI optimization",
        "Detailed analytics",
        "Priority support via chat and email",
        "Flexible, customizable plan options",
        "Multi-user access for teams",
        "Monthly performance reviews",
      ],
    },
    {
      title: "Enterprise Plan",
      price: "$299/month",
      highlight: false,
      features: [
        "Tailored solutions for large-scale",
        "Dedicated account manager",
        "Full access to all premium features",
        "Enterprise-level security",
        "Customized analytics dashboards",
        "24/7 priority customer support",
      ],
    },
  ];

  return (
    <section id="pricing" className="relative w-full py-28 bg-[#f3ffdb] overflow-hidden">

      {/* Floating swirl decoration */}
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 260 90"
        fill="none"
        stroke="#D7F7A7"
        strokeWidth="7"
        strokeLinecap="round"
        className="absolute top-10 right-20 w-44 md:w-60 opacity-60 pointer-events-none"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M10 40 C70 5, 110 5, 140 35 C180 75, 230 75, 250 35" />
      </motion.svg>

      <div className="max-w-7xl mx-auto px-5 relative z-10 text-center">

        {/* Pricing Badge */}
        <motion.div
          variants={fadeBlur}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex justify-center items-center gap-2 text-green-700 font-semibold"
        >
          <FiTag className="text-green-600 text-xl" />
          <span>PRICING</span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          variants={fadeBlur}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold mt-4 text-gray-900"
        >
          Choose the Perfect Plan
        </motion.h2>

        {/* Subheading */}
        <motion.p
          variants={fadeBlur}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 max-w-2xl mx-auto mt-4 text-lg leading-relaxed"
        >
          We offer flexible pricing plans that align with where your business stands
          today and where it’s headed.
        </motion.p>

        {/* Pricing Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              variants={fadeBlur}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.2 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0px 12px 30px rgba(0,0,0,0.1)",
              }}
              className={`relative bg-white p-10 rounded-3xl border shadow-sm 
                transition cursor-pointer ${
                  plan.highlight
                    ? "border-green-400 shadow-lg bg-green-50"
                    : "border-gray-200"
                }`}
            >

              {/* MOST POPULAR Badge */}
              {plan.highlight && (
                <div className="absolute top-4 right-4 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}

              {/* Title */}
              <h3 className="text-xl font-semibold">{plan.title}</h3>
              <p className="text-3xl font-bold mt-4">{plan.price}</p>

              {/* Description */}
              <ul className="mt-6 space-y-3 text-gray-600 leading-relaxed">
                {plan.features.map((f, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <FiCheck className="text-green-600" /> {f}
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                className="w-full mt-8 px-6 py-3 rounded-xl bg-black text-white font-medium 
                           hover:bg-gray-900 transition flex items-center justify-center gap-2"
              >
                <FiArrowRight /> Get Started
              </button>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

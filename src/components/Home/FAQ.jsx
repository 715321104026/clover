// src/sections/FAQ.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiHelpCircle, FiPlus, FiMinus } from "react-icons/fi";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0); // First FAQ open by default

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const fadeBlur = {
    hidden: { opacity: 0, filter: "blur(8px)", y: 20 },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const faqs = [
    {
      question: "How does the platform ensure data accuracy?",
      answer:
        "Our system uses advanced AI verification and triple-checks every data point to guarantee accuracy, ensuring reliable and verified information.",
    },
    {
      question: "Can I integrate this platform with other tools?",
      answer:
        "Yes, our platform supports integrations with major business tools and APIs for seamless workflows.",
    },
    {
      question: "How long does it take to get started?",
      answer:
        "Setup typically takes less than 10 minutes. Our guided onboarding helps you get up to speed quickly.",
    },
    {
      question: "What kind of support do you offer?",
      answer:
        "We offer 24/7 chat and email support, along with guided onboarding for new users.",
    },
    {
      question: "Is my data secure?",
      answer:
        "Absolutely. We use enterprise-grade encryption and follow strict security protocols to keep your data safe.",
    },
  ];

  return (
    <section className="relative w-full py-28 bg-[#f3ffdb] overflow-hidden">

      {/* Floating swirl decoration */}
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 260 90"
        fill="none"
        stroke="#D7F7A7"
        strokeWidth="7"
        strokeLinecap="round"
        className="absolute right-10 top-20 w-40 md:w-56 opacity-70 pointer-events-none"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M10 40 C70 5, 110 5, 140 35 C180 75, 230 75, 250 35" />
      </motion.svg>

      {/* Header */}
      <div className="max-w-4xl mx-auto px-5 relative z-10 text-center">
        <motion.div
          variants={fadeBlur}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex items-center justify-center gap-2 text-green-700 font-semibold"
        >
          <FiHelpCircle className="text-green-600 text-xl" />
          FAQ'S
        </motion.div>

        <motion.h2
          variants={fadeBlur}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mt-4 text-gray-900"
        >
          Got a quick question?
        </motion.h2>

        <motion.p
          variants={fadeBlur}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-4 text-gray-600 text-lg"
        >
          We're here to help you make the right decision. Explore our frequently asked
          questions and find answers below.
        </motion.p>
      </div>

      {/* FAQ List */}
      <div className="max-w-4xl mx-auto mt-16 px-5 relative z-10 space-y-4">

        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            variants={fadeBlur}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-sm border border-green-100 p-6 md:p-8"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full text-left flex justify-between items-center"
            >
              <span className="text-gray-900 font-medium text-lg md:text-xl">
                {faq.question}
              </span>

              {openIndex === index ? (
                <FiMinus className="text-xl text-gray-900" />
              ) : (
                <FiPlus className="text-xl text-gray-900" />
              )}
            </button>

            {openIndex === index && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                transition={{ duration: 0.4 }}
                className="mt-4 text-gray-600 leading-relaxed"
              >
                {faq.answer}
              </motion.p>
            )}
          </motion.div>
        ))}

      </div>
    </section>
  );
}

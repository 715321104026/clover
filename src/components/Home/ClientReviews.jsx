// src/sections/ClientReviews.jsx
import React from "react";
import { motion } from "framer-motion";
import { FiUsers } from "react-icons/fi";

export default function ClientReviews() {
  const fadeBlur = {
    hidden: { opacity: 0, filter: "blur(6px)", y: 20 },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  // ⭐ LOGO LIST (matches your reference)
  const logos = [
    {
      name: "Recycle",
      img: "https://cdn-icons-png.flaticon.com/512/44/44386.png",
    },
    {
      name: "Protected",
      img: "https://cdn-icons-png.flaticon.com/512/942/942196.png",
    },
    {
      name: "Techlify",
      img: "https://cdn-icons-png.flaticon.com/512/9068/9068995.png",
    },
    {
      name: "Nectar",
      img: "https://cdn-icons-png.flaticon.com/512/5968/5968890.png",
    },
    {
      name: "Proeco",
      img: "https://cdn-icons-png.flaticon.com/512/427/427735.png",
    },
    {
      name: "Arcane",
      img: "https://cdn-icons-png.flaticon.com/512/1828/1828859.png",
    },
  ];

  const marqueeVariants = {
    animate: {
      x: ["0%", "-100%"],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 22, // <-- smooth slow scroll
          ease: "linear",
        },
      },
    },
  };

  // ⭐ REVIEWS LIST
  const reviews = [
    {
      stars: 5,
      text: `"A fantastic tool! It saved us time and money beyond expectations."`,
      name: "Brendan",
      role: "owner of Goog",
      img: "https://i.pravatar.cc/100?img=11",
    },
    {
      stars: 5,
      text: `"Simply exceptional! Fast, efficient, and perfect for our process optimization."`,
      name: "jacychan",
      role: "owner of Breit",
      img: "https://i.pravatar.cc/100?img=32",
    },
    {
      stars: 5,
      text: `"Great experience! The insights provided are incredibly helpful."`,
      name: "gaat",
      role: "owner of Pidio",
      img: "https://i.pravatar.cc/100?img=19",
    },
    {
      stars: 5,
      text: `"An absolute must-have! Improved our operations greatly."`,
      name: "Wilson",
      role: "owner of Tolk",
      img: "https://i.pravatar.cc/100?img=64",
    },
    {
      stars: 5,
      text: `"Amazing platform! Boosted productivity effortlessly."`,
      name: "anna",
      role: "owner of Hanko",
      img: "https://i.pravatar.cc/100?img=48",
    },
    {
      stars: 5,
      text: `"Saved us time and resources while improving efficiency."`,
      name: "maya",
      role: "owner of Janlo",
      img: "https://i.pravatar.cc/100?img=52",
    },
    {
      stars: 5,
      text: `"A true game-changer! Seamless workflow and strong features."`,
      name: "janney",
      role: "owner of Goyu",
      img: "https://i.pravatar.cc/100?img=58",
    },
    {
      stars: 5,
      text: `"Optimized our processes and delivered exceptional value."`,
      name: "shallot",
      role: "owner of Tanko",
      img: "https://i.pravatar.cc/100?img=33",
    },
  ];

  return (
    <section id="reviews" className="relative w-full py-28 bg-[#f3ffdb] overflow-hidden">

      {/* Floating Swirl Decoration */}
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 260 90"
        fill="none"
        stroke="#D7F7A7"
        strokeWidth="7"
        strokeLinecap="round"
        className="absolute right-10 top-20 w-40 md:w-56 opacity-60 pointer-events-none"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M10 40 C70 5, 110 5, 140 35 C180 75, 230 75, 250 35" />
      </motion.svg>

      {/* Header */}
      <div className="max-w-6xl mx-auto px-5 text-center relative z-10">
        <motion.div
          variants={fadeBlur}
          initial="hidden"
          whileInView="visible"
          className="flex justify-center gap-2 text-green-700 font-semibold"
        >
          <FiUsers className="text-green-700 text-xl" />
          <span>REVIEWS</span>
        </motion.div>

        <motion.h2
          variants={fadeBlur}
          initial="hidden"
          whileInView="visible"
          className="text-4xl md:text-5xl font-bold mt-4 text-gray-900"
        >
          Our Valued Clients
        </motion.h2>

        <motion.p
          variants={fadeBlur}
          initial="hidden"
          whileInView="visible"
          className="text-gray-600 max-w-2xl mx-auto mt-4 text-lg"
        >
          Real client experiences showing how GreenClover helps businesses grow.
        </motion.p>
      </div>

      {/* Reviews Grid */}
      <div className="max-w-7xl mx-auto mt-16 px-5 grid md:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10">
        {reviews.map((r, i) => (
          <motion.div
            key={i}
            variants={fadeBlur}
            initial="hidden"
            whileInView="visible"
            className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 hover:shadow-xl transition"
          >
            <div className="flex gap-1 text-yellow-500 text-xl mb-4">
              {"★".repeat(r.stars)}
            </div>

            <p className="text-gray-700 italic leading-relaxed">{r.text}</p>

            <div className="flex items-center gap-4 mt-6">
              <img
                src={r.img}
                alt={r.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-gray-900">{r.name}</p>
                <p className="text-gray-500 text-sm">{r.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ⭐ SCROLLING CLIENT LOGO SECTION (correct placement BELOW reviews) */}
      <div className="w-full py-14 mt-20 bg-white/60 backdrop-blur-lg overflow-hidden rounded-xl">
        <h3 className="text-center text-sm tracking-widest text-gray-500 mb-6">
          CLIENTS USING GREENCLOVER
        </h3>

        <div className="relative w-full overflow-hidden">
          <motion.div
            className="flex gap-24 items-center whitespace-nowrap"
            variants={marqueeVariants}
            animate="animate"
          >
            {[...logos, ...logos].map((logo, i) => (
              <div
                key={i}
                className="flex items-center gap-3 opacity-70 hover:opacity-100 transition"
              >
                <img
                  src={logo.img}
                  alt={logo.name}
                  className="w-8 h-8 object-contain invert-[40%]"
                />
                <span className="text-gray-600 text-lg">{logo.name}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

    </section>
  );
}

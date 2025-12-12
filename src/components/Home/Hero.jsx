// src/sections/Hero.jsx
import React from "react";
import { motion } from "framer-motion";
import { GoQuestion } from "react-icons/go";
import { MdArrowOutward } from "react-icons/md";

// 🌟 GLOBAL Magnetic Follow Icon Component
function MagneticIcon({ src, className, floatY = 10 }) {
  const [position, setPosition] = React.useState({ x: 0, y: 0 });
  const [isFollowing, setIsFollowing] = React.useState(false);

  // GLOBAL MOUSE FOLLOW
  React.useEffect(() => {
    function handleMove(e) {
      if (!isFollowing) return;

      const moveX = (e.clientX - window.innerWidth / 2) * 0.15;
      const moveY = (e.clientY - window.innerHeight / 2) * 0.15;

      setPosition({ x: moveX, y: moveY });
    }

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [isFollowing]);

  // GLOBAL TOUCH FOLLOW (Mobile)
  React.useEffect(() => {
    function handleTouch(e) {
      if (!isFollowing) return;

      const t = e.touches[0];
      const moveX = (t.clientX - window.innerWidth / 2) * 0.15;
      const moveY = (t.clientY - window.innerHeight / 2) * 0.15;

      setPosition({ x: moveX, y: moveY });
    }

    window.addEventListener("touchmove", handleTouch);
    return () => window.removeEventListener("touchmove", handleTouch);
  }, [isFollowing]);

  // START Following
  const startFollow = () => setIsFollowing(true);

  // STOP Following
  const stopFollow = () => {
    setIsFollowing(false);
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.img
      src={src}
      onMouseEnter={startFollow}
      onTouchStart={startFollow}
      onClick={stopFollow}
      style={{ x: position.x, y: position.y }}
      initial={{ opacity: 1 }}
      animate={{ y: [0, -floatY, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      whileHover={{ scale: 1.18 }}
      className={className}
    />
  );
}

export default function Hero() {
  return (
    <section className="relative w-full pt-24 md:pt-40 pb-16 bg-gradient-to-br from-white to-[#f7ffe9] overflow-hidden">

      {/* LEFT Floating Magnetic Icon */}
      <MagneticIcon
        src="https://framerusercontent.com/images/V5YJlEtdhadO7vujOvPN6WJ47I.png"
        floatY={10}
        className="absolute bottom-0 left-0 w-[120px] md:w-[260px] pointer-events-auto select-none z-[5]"
      />

      {/* RIGHT Floating Magnetic Icon */}
      <MagneticIcon
        src="https://framerusercontent.com/images/uXEz1rLWGpJlZ46ieqKbaxn0s.png"
        floatY={15}
        className="absolute right-0 top-24 w-[130px] md:w-[260px] pointer-events-auto select-none z-[5]"
      />

      {/* CONTENT WRAPPER */}
      <div className="max-w-xl mx-auto px-5 relative z-[1]">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto w-fit px-4 py-1.5 bg-[#eaffc7] text-black/80 rounded-full text-[11px] font-medium"
        >
          55,000+ trusted Businesses
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center text-[26px] leading-[34px] md:text-6xl md:leading-tight font-semibold text-black mt-4"
        >
          Put More Cash <br className="hidden md:block" />
          Back in Your <br className="md:hidden" />
          Business Pocket.
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center max-w-sm mx-auto mt-3 text-gray-600 text-[14px] leading-[22px]"
        >
          Maximize savings with GreenClover, the AI-powered business card
          that optimizes every purchase, giving you unmatched value effortlessly.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="flex justify-center gap-3 md:gap-4 mt-6"
        >
          {/* More Info */}
          <button className="px-5 py-3 border rounded-xl text-gray-800 hover:bg-gray-100 transition flex items-center justify-center gap-2 text-sm">
            <GoQuestion className="text-lg" />
            More Info
          </button>

          {/* Get Started */}
          <button className="px-5 py-3 rounded-xl bg-black text-white font-medium hover:bg-gray-900 transition flex items-center justify-center gap-2 text-sm">
            <MdArrowOutward className="text-lg" />
            Get Started
          </button>
        </motion.div>

        {/* Notes */}
        <p className="text-center text-gray-500 mt-6 text-[11px]">
          *No long-term commitment, cancel anytime.*
        </p>

        <p className="text-center text-gray-500 text-[11px] mt-1">
          *Instant savings first, monthly updates on the 1st.*
        </p>
      </div>
    </section>
  );
}

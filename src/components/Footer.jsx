// src/sections/Footer.jsx
import React from "react";
import { FiInstagram, FiLinkedin, FiTwitter, FiYoutube } from "react-icons/fi";
import { FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full bg-white pt-14 pb-6 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6">

        {/* TOP SECTION */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-10">

          {/* LOGO + NAV LINKS */}
          <div>
            {/* Logo */}
            <div className="flex items-center gap-2">
              <img
                src="https://framerusercontent.com/images/KBXmurAlNWp1ASYIJBZflcRzcyQ.svg?width=287&height=94"
                className="w-40"
                alt="Clover"
              />
              <span className="text-xl font-semibold text-gray-900"></span>
            </div>

            {/* NAV LINKS */}
            <nav className="flex gap-8 mt-6 text-gray-600 font-medium text-sm">
              <a href="#product" className="hover:text-black transition">Product</a>
              <a href="#benefits" className="hover:text-black transition">Benefits</a>
              <a href="#reviews" className="hover:text-black transition">Reviews</a>
              <a href="#pricing" className="hover:text-black transition">Pricing</a>
            </nav>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex items-center gap-6 text-gray-700 text-xl">
            <FiInstagram className="hover:text-black transition cursor-pointer" />
            <FaTiktok className="hover:text-black transition cursor-pointer" />
            <FiLinkedin className="hover:text-black transition cursor-pointer" />
            <FiYoutube className="hover:text-black transition cursor-pointer" />
            <FiTwitter className="hover:text-black transition cursor-pointer" />
          </div>
        </div>

        {/* Divider */}
        <div className="w-full border-b border-gray-200 mt-10 mb-6"></div>

        {/* BOTTOM SECTION */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between text-sm text-gray-600 gap-4">

          <p>© 2024 Clover Template</p>

          <div className="flex items-center gap-6">
            <p>
              Made by{" "}
              <a href="#" className="text-blue-600 hover:underline">
                Framebase
              </a>
            </p>
            <p>
              Built with ❤️
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}

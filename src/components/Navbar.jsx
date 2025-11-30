// src/components/Navbar.jsx
import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";

const navItems = [
  { id: 1, label: "Product", path: "/product" },
  { id: 2, label: "Reviews", path: "/reviews" },
  { id: 3, label: "Benefits", path: "/benefits" },
  { id: 4, label: "Pricing", path: "/pricing" },
  { id: 5, label: "Changelog", path: "/changelog" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full fixed top-4 left-0 z-50 flex justify-center px-4">
      <div
        className="w-full max-w-7xl flex items-center justify-between 
        bg-white/70 backdrop-blur-xl shadow-lg border border-gray-200
        rounded-2xl px-6 py-4 transition-all"
      >
        {/* Logo → Redirects to Home */}
        <Link
          to="/"
          className="flex items-center gap-2 cursor-pointer text-xl font-semibold"
          onClick={() => setOpen(false)}
        >
          <img
            src="https://framerusercontent.com/images/KBXmurAlNWp1ASYIJBZflcRzcyQ.svg?width=287&height=94"
            className="w-[110px] md:w-[140px]"
            alt="Clover Logo"
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-gray-700">
          {navItems.map((nav) => (
            <Link
              key={nav.id}
              to={nav.path}
              className="hover:text-black transition font-medium"
            >
              {nav.label}
            </Link>
          ))}

          <Link
            to="/get"
            className="px-5 py-2 rounded-xl bg-black text-white hover:bg-gray-900 transition"
          >
            Get Clover →
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="absolute top-[100px] w-full max-w-7xl bg-white shadow-xl border border-gray-200 rounded-2xl md:hidden p-5">
          {navItems.map((nav) => (
            <Link
              key={nav.id}
              to={nav.path}
              className="block py-2 text-gray-700 font-medium"
              onClick={() => setOpen(false)}
            >
              {nav.label}
            </Link>
          ))}

          <Link
            to="/get"
            className="block mt-3 text-center px-5 py-2 rounded-xl bg-black text-white"
            onClick={() => setOpen(false)}
          >
            Get Clover →
          </Link>
        </div>
      )}
    </nav>
  );
}

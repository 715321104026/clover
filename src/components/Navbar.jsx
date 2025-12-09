// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiX } from "react-icons/fi";
import { MdArrowOutward } from "react-icons/md";

function TwoLineMenu() {
  return (
    <div className="flex flex-col gap-[6px]">
      <span className="w-7 h-[2px] bg-black rounded"></span>
      <span className="w-5 h-[2px] bg-black rounded"></span>
    </div>
  );
}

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
    <nav className="w-full fixed top-4 left-0 z-[999] flex justify-center px-4">

      {/* NAVBAR BOX */}
      <div
        className="
          w-full max-w-7xl
          bg-white/70 backdrop-blur-xl shadow-lg border border-gray-200
          rounded-2xl px-6 py-4 transition-all
          grid grid-cols-3 items-center
        "
      >
        {/* LEFT — LOGO */}
        <Link
          to="/"
          className="flex items-center gap-2 cursor-pointer text-xl font-semibold"
          onClick={() => setOpen(false)}
        >
          <img
            src="https://framerusercontent.com/images/KBXmurAlNWp1ASYIJBZflcRzcyQ.svg"
            className="w-[110px] md:w-[140px]"
            alt="Clover Logo"
          />
        </Link>

        {/* CENTER — NAV ITEMS */}
        <div className="hidden md:flex justify-center gap-10 text-gray-700 font-medium">
          {navItems.map((nav) => (
            <Link
              key={nav.id}
              to={nav.path}
              className="hover:text-black transition"
            >
              {nav.label}
            </Link>
          ))}
        </div>

        {/* RIGHT — CTA BUTTON */}
        <div className="hidden md:flex justify-end">
          <Link
            to="/get"
            className="px-6 py-2 rounded-xl bg-black text-white hover:bg-gray-900 transition flex items-center gap-2"
          >
            <MdArrowOutward className="text-lg" />
            Get Clover
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl justify-self-end"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <TwoLineMenu />}
        </button>
      </div>

      {/* MOBILE DROPDOWN */}
      {open && (
        <div
          className="
            absolute top-[100px] w-full max-w-7xl
            bg-white/40 backdrop-blur-lg border border-white/50 shadow-xl
            rounded-2xl md:hidden p-6 transition-all
            flex flex-col items-center text-center gap-3
          "
        >
          {navItems.map((nav) => (
            <Link
              key={nav.id}
              to={nav.path}
              className="py-3 text-gray-800 text-lg font-medium w-full text-center"
              onClick={() => setOpen(false)}
            >
              {nav.label}
            </Link>
          ))}

          <Link
            to="/get"
            className="mt-4 px-5 py-3 rounded-xl bg-black text-white font-medium w-full text-center"
            onClick={() => setOpen(false)}
          >
            Get Clover
          </Link>
        </div>
      )}
    </nav>
  );
}

"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full backdrop-blur-md bg-white/70 shadow-sm z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Brand */}
        <h1 className="text-2xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          BrandName
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 text-gray-600 font-medium">
          <li><a href="#hero" className="hover:text-blue-600 transition">Бүтээгдэхүүн</a></li>
          <li><a href="#instructions" className="hover:text-blue-600 transition">Заавар</a></li>
          <li><a href="#video" className="hover:text-blue-600 transition">Видео</a></li>
          <li><a href="#contact" className="hover:text-blue-600 transition">Холбоо барих</a></li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl text-gray-700"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-white shadow-lg px-6 py-4 border-t">
          <ul className="flex flex-col gap-4 text-gray-700 font-medium">
            <li><a href="#hero" onClick={() => setOpen(false)}>Бүтээгдэхүүн</a></li>
            <li><a href="#instructions" onClick={() => setOpen(false)}>Заавар</a></li>
            <li><a href="#video" onClick={() => setOpen(false)}>Видео</a></li>
            <li><a href="#contact" onClick={() => setOpen(false)}>Холбоо барих</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
}

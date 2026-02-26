'use client';

import React, { useState } from 'react';
import { FiSearch, FiUser, FiShoppingBag, FiMenu, FiX } from 'react-icons/fi';

const navLinks = ['HOME', 'SHOP', 'OUR TECH', 'HOW TO', 'ABOUT US', 'CONTACT US'];

export default function AppNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="w-full h-[68px] flex items-center justify-between px-[32px] md:px-[48px]">

        {/* ── Brand (left) ── */}
        <a href="#" className="flex flex-col leading-none shrink-0 gap-[2px] no-underline">
          <span className="font-black text-black text-[30px] tracking-[0.02em] leading-none">
            OLTAO
          </span>
          <span className="text-[11px] text-gray-400 tracking-[0.2em] font-light leading-none">
            Nothing Ordinary
          </span>
        </a>

        {/* ── Nav Links (center) — hidden on mobile ── */}
        <nav className="hidden md:flex items-center gap-[28px] lg:gap-[36px] absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-[13px] font-medium text-gray-600 hover:text-black tracking-[0.08em] transition-colors duration-150 whitespace-nowrap"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* ── Icons (right) ── */}
        <div className="flex items-center gap-[4px] shrink-0">
          <button
            suppressHydrationWarning
            aria-label="Search"
            className="w-[36px] h-[36px] flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-600 hover:text-black"
          >
            <FiSearch className="w-[18px] h-[18px]" />
          </button>
          <button
            suppressHydrationWarning
            aria-label="Account"
            className="w-[36px] h-[36px] flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-600 hover:text-black"
          >
            <FiUser className="w-[18px] h-[18px]" />
          </button>
          <button
            suppressHydrationWarning
            aria-label="Cart"
            className="w-[36px] h-[36px] flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-600 hover:text-black"
          >
            <FiShoppingBag className="w-[18px] h-[18px]" />
          </button>

          {/* Mobile hamburger */}
          <button
            suppressHydrationWarning
            aria-label="Menu"
            className="md:hidden w-[36px] h-[36px] flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-600 ml-[4px]"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen
              ? <FiX className="w-[20px] h-[20px]" />
              : <FiMenu className="w-[20px] h-[20px]" />
            }
          </button>
        </div>
      </div>

      {/* ── Mobile Dropdown ── */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-[32px] py-[16px] flex flex-col gap-[16px] shadow-md">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-[13px] font-medium text-gray-600 hover:text-black tracking-[0.08em] transition-colors py-[4px]"
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

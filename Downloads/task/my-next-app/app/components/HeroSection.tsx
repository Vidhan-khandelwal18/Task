'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  FaFacebook,
  FaPinterest,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { FiInstagram } from 'react-icons/fi';
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi2';

const slides = [
  {
    id: 0,
    bg: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=90',
    headline1: 'OLTAO : WHERE LUXURY DESIGN',
    headline2: 'MEETS INTELLIGENT AIRFLOW',
  },
  {
    id: 1,
    bg: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=1920&q=90',
    headline1: 'REDEFINE YOUR LIVING SPACE',
    headline2: 'WITH ELEGANT CEILING FANS',
  },
  {
    id: 2,
    bg: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=1920&q=90',
    headline1: 'PREMIUM CRAFTSMANSHIP',
    headline2: 'FOR EXTRAORDINARY HOMES',
  },
];

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback(
    (idx: number) => {
      if (animating) return;
      setAnimating(true);
      setActive(idx);
      setTimeout(() => setAnimating(false), 600);
    },
    [animating]
  );

  const prev = () => goTo((active - 1 + slides.length) % slides.length);
  const next = () => goTo((active + 1) % slides.length);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((a) => (a + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-screen min-h-[580px] overflow-hidden select-none">

      {/* ── Slides ── */}
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ease-in-out ${i === active ? 'opacity-100 z-0' : 'opacity-0 -z-10'
            }`}
          style={{ backgroundImage: `url('${slide.bg}')` }}
        />
      ))}

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/20 via-transparent to-black/50" />

      {/* ── Social Sidebar (left) ── */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col items-center gap-0 bg-white/85 backdrop-blur-md rounded-full py-3 px-[9px] shadow-md">
        <a href="#" aria-label="Facebook" className="flex items-center justify-center w-[30px] h-[30px] rounded-full text-gray-700 hover:bg-black/10 transition-colors">
          <FaFacebook size={13} />
        </a>
        <a href="#" aria-label="X / Twitter" className="flex items-center justify-center w-[30px] h-[30px] rounded-full text-gray-700 hover:bg-black/10 transition-colors">
          <FaXTwitter size={12} />
        </a>
        <a href="#" aria-label="Instagram" className="flex items-center justify-center w-[30px] h-[30px] rounded-full text-gray-700 hover:bg-black/10 transition-colors">
          <FiInstagram size={13} />
        </a>
        <a href="#" aria-label="Pinterest" className="flex items-center justify-center w-[30px] h-[30px] rounded-full text-gray-700 hover:bg-black/10 transition-colors">
          <FaPinterest size={13} />
        </a>
        {/* Divider + phone */}
        <div className="w-px h-6 bg-gray-300/70 my-1.5" />
        <span
          className="text-gray-500 font-medium"
          style={{
            fontSize: '8px',
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
            letterSpacing: '0.1em',
          }}
        >
          +917 326 099
        </span>
      </div>

      {/* ── Center Logo ── */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 pointer-events-none">
        <h1
          className="text-white font-bold leading-none text-center tracking-normal"
          style={{
            fontSize: 'clamp(68px, 12vw, 155px)',
            fontFamily: "'Cormorant Garamond', 'Georgia', serif",
            textShadow: '0 2px 32px rgba(0,0,0,0.22)',
          }}
        >
          OLTAO
        </h1>
        <div className="flex items-center gap-3">
          <span className="block h-px bg-white/65" style={{ width: 'clamp(28px, 3vw, 44px)' }} />
          <p
            className="text-white/90 font-light text-center tracking-[0.2em]"
            style={{
              fontSize: 'clamp(12px, 1.6vw, 20px)',
              fontFamily: "'Montserrat', 'Arial', sans-serif",
            }}
          >
            Nothing Ordinary
          </p>
          <span className="block h-px bg-white/65" style={{ width: 'clamp(28px, 3vw, 44px)' }} />
        </div>
      </div>

      {/* ── Row 1: Headline (left) + SHOP FAN button (right) — above arrows ── */}
      <div className="absolute bottom-16 left-0 right-0 z-30 flex items-end justify-between px-[100px]">

        {/* Headline bottom-left */}
        <div className="flex flex-col gap-1">
          <p
            className="text-white font-bold leading-tight"
            style={{
              fontSize: 'clamp(18px, 2.6vw, 30px)',
              fontFamily: "'Cormorant Garamond', 'Georgia', serif",
              letterSpacing: '0.06em',
              textShadow: '0 1px 12px rgba(0,0,0,0.4)',
            }}
          >
            {slides[active].headline1}
          </p>
          <p
            className="text-white font-bold leading-tight"
            style={{
              fontSize: 'clamp(18px, 2.6vw, 30px)',
              fontFamily: "'Cormorant Garamond', 'Georgia', serif",
              letterSpacing: '0.06em',
              textShadow: '0 1px 12px rgba(0,0,0,0.4)',
            }}
          >
            {slides[active].headline2}
          </p>
        </div>

        {/* SHOP FAN button bottom-right */}
        <button
          suppressHydrationWarning
          className="bg-white/90 text-black font-semibold rounded-full shadow-lg hover:bg-white hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200 whitespace-nowrap"
          style={{
            fontSize: 'clamp(11px, 1vw, 14px)',
            letterSpacing: '0.22em',
            fontFamily: "'Montserrat', sans-serif",
            padding: 'clamp(12px, 1.2vw, 18px) clamp(36px, 5vw, 80px)',
          }}
        >
          SHOP FAN
        </button>
      </div>

      {/* ── Row 2: Left arrow | Dots | Right arrow — very bottom ── */}

      {/* Left Arrow */}
      <button
        suppressHydrationWarning
        onClick={prev}
        aria-label="Previous slide"
        className="absolute bottom-4 left-6 md:left-10 z-40 text-white/70 hover:text-white transition-colors duration-200 bg-transparent border-none cursor-pointer p-1"
      >
        <HiArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      {/* Carousel Dots — center bottom */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            suppressHydrationWarning
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`rounded-full border-none cursor-pointer p-0 transition-all duration-300 ${i === active
              ? 'bg-white w-2.5 h-2.5'
              : 'bg-white/45 w-2 h-2 hover:bg-white/70'
              }`}
          />
        ))}
      </div>

      {/* Right Arrow */}
      <button
        suppressHydrationWarning
        onClick={next}
        aria-label="Next slide"
        className="absolute bottom-4 right-6 md:right-10 z-40 text-white/70 hover:text-white transition-colors duration-200 bg-transparent border-none cursor-pointer p-1"
      >
        <HiArrowRight className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1} />
      </button>

    </section>
  );
}

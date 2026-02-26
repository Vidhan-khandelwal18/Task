'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi2';

const products = [
  {
    id: 0,
    label: 'SIGNATURE SERIES',
    title: 'Kingbird Retractable Chandelier Fan',
    subtitle: 'A Perfect Fusion Of Chandelier Luxury And Smart Cooling.',
    roomImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=85',
    roomAlt: 'Luxury Dark Bedroom with Chandelier Fan',
    productImage: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=85',
    productAlt: 'Kingbird Retractable Chandelier Fan',
  },
  {
    id: 1,
    label: 'ELITE COLLECTION',
    title: 'Crystal Bloom Ceiling Fan',
    subtitle: 'Where Timeless Elegance Meets Silent Performance.',
    roomImage: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=85',
    roomAlt: 'Elegant Hotel Suite Interior',
    productImage: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&q=85',
    productAlt: 'Crystal Bloom Ceiling Fan',
  },
  {
    id: 2,
    label: 'LUXURY LINE',
    title: 'Aurora Retractable Fan Light',
    subtitle: 'Engineered For Silence, Designed For Magnificence.',
    roomImage: 'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=900&q=85',
    roomAlt: 'Modern Luxury Living Room',
    productImage: 'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=800&q=85',
    productAlt: 'Aurora Retractable Fan',
  },
];

export default function ProductShowcase() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a - 1 + products.length) % products.length);
  const next = () => setActive((a) => (a + 1) % products.length);

  const product = products[active];

  return (
    <section className="w-full bg-[#f0ece5] min-h-[600px]">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px] lg:min-h-[680px]">

        {/* ── Left: Full-height room image ── */}
        <div className="relative w-full h-[420px] lg:h-full overflow-hidden">
          <Image
            key={product.id}
            src={product.roomImage}
            alt={product.roomAlt}
            fill
            className="object-cover object-center transition-opacity duration-500"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>

        {/* ── Right: Top (text) + Bottom (product image) ── */}
        <div className="flex flex-col">

          {/* ── Top: Text content ── */}
          <div className="flex flex-col justify-center items-center text-center flex-1 px-[40px] md:px-[56px] lg:px-[64px] py-[48px] lg:py-[56px]">

            {/* Label */}
            <p className="text-[11px] font-semibold tracking-[0.3em] text-[#784747] mb-[16px] uppercase">
              {product.label}
            </p>

            {/* Heading */}
            <h2 className="text-[28px] md:text-[34px] lg:text-[40px] font-light text-[#784747] leading-snug mb-[14px]" style={{ fontFamily: "'Cormorant Garamond', 'Georgia', serif" }}>
              {product.title}
            </h2>

            {/* Subtitle */}
            <p className="text-[14px] text-[#784747] font-light mb-[32px] leading-relaxed">
              {product.subtitle}
            </p>

            {/* Carousel arrows */}
            <div className="flex items-center gap-[12px]">
              <button
                suppressHydrationWarning
                onClick={prev}
                aria-label="Previous product"
                className="w-[40px] h-[40px] rounded-full border border-gray-400 flex items-center justify-center text-gray-600 hover:border-gray-800 hover:text-gray-900 hover:bg-white transition-all duration-200"
              >
                <HiArrowLeft className="w-[16px] h-[16px]" />
              </button>
              <button
                suppressHydrationWarning
                onClick={next}
                aria-label="Next product"
                className="w-[40px] h-[40px] rounded-full border border-gray-400 flex items-center justify-center text-gray-600 hover:border-gray-800 hover:text-gray-900 hover:bg-white transition-all duration-200"
              >
                <HiArrowRight className="w-[16px] h-[16px]" />
              </button>
            </div>
          </div>

          {/* ── Bottom: Product image ── */}
          <div className="relative w-full h-[320px] lg:h-[340px] overflow-hidden flex-shrink-0">
            <Image
              key={`prod-${product.id}`}
              src={product.productImage}
              alt={product.productAlt}
              fill
              className="object-cover object-center transition-opacity duration-500"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

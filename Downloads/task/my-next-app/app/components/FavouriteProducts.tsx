'use client';

import React from 'react';
import Image from 'next/image';

export default function FavouriteProducts() {
  return (
    <>
      {/* ── Favourite Products Section ── */}
      <section className="w-full  px-8 md:px-16 py-14 box-border">

        {/* ── Centered Container ── */}
        <div className="max-w-6xl mx-auto">

          {/* ── Title ── */}
          <h2 className="font-serif text-[42px] font-normal text-[#784747] mb-9 leading-tight tracking-tight">
            Our Favorite Products
          </h2>

          {/* ── Body: Left column + Right image ── */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 items-start">

            {/* ── LEFT COLUMN ── */}
            <div className="flex flex-col gap-6">
              {/* Quote text */}
              <p className="text-sm text-[#4a3a2a] leading-relaxed italic">
                &ldquo;The graceful glow of this chandelier fan transforms our space, while its silent airflow keeps every corner perfectly comfortable.&rdquo;
              </p>

              {/* Small product image */}
              <div className="relative w-full aspect-square rounded-md overflow-hidden shadow-md">
                <Image
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=85"
                  alt="Crystal chandelier ceiling fan product"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 80vw, 320px"
                />
              </div>
            </div>

            {/* ── RIGHT: Large room image (square) ── */}
            <div className="relative w-full aspect-square rounded-md overflow-hidden shadow-md">
              <Image
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1400&q=85"
                alt="Luxury bedroom with crystal chandelier ceiling fan"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 800px"
                priority
              />
            </div>

          </div>
        </div>
      </section>


    </>
  );
}

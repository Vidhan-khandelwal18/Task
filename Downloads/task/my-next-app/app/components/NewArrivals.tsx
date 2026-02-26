'use client';

import React from 'react';
import Image from 'next/image';

const arrivals = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=700&q=85',
    alt: 'Dark ornate chandelier ceiling fan',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=700&q=85',
    alt: 'White retractable blade ceiling fan',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=700&q=85',
    alt: 'Modern arc studio floor fan',
  },
];

export default function NewArrivals() {
  return (
    <section className="w-full bg-[#f5f0ea] px-6 sm:px-12 md:px-16 py-14 box-border">

      {/* ── Header ── */}
      <div className="max-w-xl mb-8">
        <h2 className="font-serif text-[38px] sm:text-[28px] md:text-[38px] font-normal text-[#6b2f2f] mb-3 leading-tight tracking-tight">
          New Arrivals
        </h2>
        <p className="text-[13px] text-[#5a4040] leading-[1.75] font-normal">
          Explore our new collection, inspired by the seamless blend of personal and professional spaces in
          modern life. Our versatile and stylish fans adapts to any setting, providing both elegance and
          functionality for your home.
        </p>
      </div>

      {/* ── Image Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {arrivals.map((item, index) => (
          <div
            key={item.id}
            className={`relative rounded-md overflow-hidden shadow-sm
              [aspect-ratio:4/3.2]
              ${index === arrivals.length - 1 ? 'sm:col-span-2 sm:[aspect-ratio:16/7] md:col-span-1 md:[aspect-ratio:4/3.2]' : ''}
            `}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>
        ))}
      </div>

    </section>
  );
}

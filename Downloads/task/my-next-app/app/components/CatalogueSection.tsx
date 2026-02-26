'use client';

import React from 'react';
import Image from 'next/image';

export default function CatalogueSection() {
    return (
        <section className="relative w-full aspect-[16/4.5] md:aspect-[21/5] overflow-hidden bg-black">
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src="/images/catalogue.png"
                    alt="Product Catalogue"
                    fill
                    className="object-cover object-center translate-x-[-10%]"
                    priority
                />
            </div>

            {/* Content Overlay */}
            <div className="absolute inset-0 flex items-center justify-end px-12 md:px-24">
                <div className="flex flex-col items-start md:items-center max-w-lg text-white">
                    <p className="text-[14px] md:text-[16px] font-medium opacity-80 mb-2 tracking-wide">
                        New collection 2025-2026
                    </p>

                    <h2
                        className="text-[48px] md:text-[80px] lg:text-[100px] font-normal leading-none mb-10 tracking-wider uppercase"
                        style={{ fontFamily: "var(--font-cormorant-garamond), serif" }}
                    >
                        CATALOGUE
                    </h2>

                    <button suppressHydrationWarning className="bg-[#111] text-white border border-white/20 px-10 py-3 rounded-[4px] text-[12px] md:text-[14px] font-semibold tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-300 uppercase shadow-lg">
                        SEE NOW
                    </button>
                </div>
            </div>

            {/* Subtle Gradient for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-black/30 pointer-events-none" />
        </section>
    );
}

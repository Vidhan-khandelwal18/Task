'use client';

import React from 'react';
import Image from 'next/image';

const bladelessProducts = [
    {
        id: 'winona-flush-mount',
        name: 'Winona Bladeless Flush Mount Cassette Fan with Designer LED',
        image: '/winona-fan.png',
        alt: 'Winona Bladeless Flush Mount Cassette Fan with Designer LED',
    },
    {
        id: 'twilight-bladeless',
        name: 'Twilight Bladeless Fan with LED',
        image: '/twilight-fan.png',
        alt: 'Twilight Bladeless Fan with LED',
    },
    {
        id: 'chomp-smart-wall',
        name: 'Chomp Bladeless Smart Wall Fan',
        image: '/chomp-fan.png',
        alt: 'Chomp Bladeless Smart Wall Fan',
    },
];

const brandLogos = [
    { name: 'TRENT', subtitle: 'LIMITED' },
    { name: 'Westside', subtitle: '' },
    { name: 'Zudio', subtitle: '' },
    { name: 'Reliance', subtitle: '' },
];

/* Decorative wavy smoke SVG for each product card */
function WaveSVG() {
    return (
        <svg
            className="absolute inset-0 w-full h-full opacity-[0.15] pointer-events-none"
            viewBox="0 0 300 280"
            preserveAspectRatio="none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M0 140 C40 100, 80 180, 120 130 S200 80, 240 140 S280 200, 300 140"
                stroke="#a08060"
                strokeWidth="1.2"
                fill="none"
            />
            <path
                d="M0 160 C50 120, 90 200, 140 150 S210 100, 260 160 S290 210, 300 160"
                stroke="#a08060"
                strokeWidth="0.8"
                fill="none"
            />
            <path
                d="M0 120 C30 90, 70 150, 110 110 S180 70, 220 120 S270 170, 300 120"
                stroke="#a08060"
                strokeWidth="0.6"
                fill="none"
            />
        </svg>
    );
}

export default function BladelessSeries() {
    return (
        <section>
            <div className="w-full p-10">

                {/* ── Hero Banner: Bedroom image at left-top corner ── */}
                <div className="relative min-h-[400px] md:min-h-[480px] lg:min-h-[560px]  min-w-[400px] md:min-w-[480px] lg:min-w-[560px]">
                    <div className="absolute left-0 top-0 w-[78%] md:w-[76%] lg:w-[50%] h-full overflow-hidden">
                        <Image
                            src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1400&q=85"
                            alt="Luxury bedroom with ceiling fan"
                            fill
                            className="object-cover object-center"
                            sizes="(max-width: 1024px) 78vw, 75vw"
                            priority
                        />

                    </div>
                </div>

                {/* ── Section Title ── */}
                <div className="px-8 md:px-16 pt-12 pb-6 max-w-7xl mx-auto">
                    <h2
                        className="text-[32px] md:text-[40px] lg:text-[48px] font-light italic text-[#784747] tracking-tight leading-tight"
                        style={{ fontFamily: "'Cormorant Garamond', 'Georgia', serif" }}
                    >
                        Bladeless Series
                    </h2>
                </div>

                {/* ── Product Cards Grid ── */}
                <div className="px-8 md:px-16 pb-14 max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {bladelessProducts.map((product) => (
                            <div
                                key={product.id}
                                className="group relative bg-[#f9f5ef] rounded-2xl overflow-hidden border border-[#e8e0d4] hover:border-[#c4b8a8] hover:shadow-xl transition-all duration-500 cursor-pointer"
                            >
                                {/* Decorative wave background */}
                                <WaveSVG />

                                {/* Product image container */}
                                <div className="relative w-full aspect-[4/3] flex items-center justify-center p-8">
                                    <div className="relative w-[70%] h-full">
                                        <Image
                                            src={product.image}
                                            alt={product.alt}
                                            fill
                                            className="object-contain drop-shadow-lg group-hover:scale-105 transition-transform duration-500"
                                            sizes="(max-width: 640px) 80vw, (max-width: 1024px) 40vw, 28vw"
                                        />
                                    </div>
                                </div>

                                {/* Product name */}
                                <div className="px-5 pb-5 pt-1">
                                    <p
                                        className="text-[12px] md:text-[13px] text-[#6a5a4a] leading-snug text-center italic tracking-wide"
                                        style={{ fontFamily: "'Cormorant Garamond', 'Georgia', serif" }}
                                    >
                                        {product.name}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>


            </div>
            {/* ── Brand Logos Footer (Black BG) ── */}
            <div className="w-full bg-[#1a1a1a] py-5 px-8">
                <div className="max-w-5xl mx-auto flex items-center justify-center gap-10 md:gap-16 lg:gap-24 flex-wrap">
                    {brandLogos.map((brand) => (
                        <div key={brand.name} className="flex flex-col items-center">
                            <span
                                className="text-[#e8e0d4] text-[15px] md:text-[17px] tracking-[0.15em] font-light uppercase"
                                style={{ fontFamily: "'Cormorant Garamond', 'Georgia', serif" }}
                            >
                                {brand.name}
                            </span>
                            {brand.subtitle && (
                                <span className="text-[#a09080] text-[8px] tracking-[0.3em] uppercase mt-[-2px]">
                                    {brand.subtitle}
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

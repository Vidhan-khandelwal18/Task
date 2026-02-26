'use client';

import React from 'react';
import Image from 'next/image';

const seriesLinks = [
    'Retractable Crystal Series',
    'Dual-Tone Fixed Blade Series',
    'Blossom-Fold Modern Series',
    'Luminous Curve LED Series',
];

export default function ShopNowSection() {
    return (
        <section className="w-full">
            {/* ── Top Split: Hero Image + Get The Look Sidebar ── */}
            <div className="flex flex-col lg:flex-row w-full  px-8 py-12">
                {/* Left: Dark room image with overlay text */}
                <div className="relative w-full lg:w-[45%] min-h-[420px] md:min-h-[500px] lg:min-h-[540px] overflow-hidden">
                    <Image
                        src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1400&q=85"
                        alt="Luxury room with retractable crystal ceiling fan"
                        fill
                        className="object-cover object-center"
                        sizes="(max-width: 1024px) 100vw, 45vw"
                        priority
                    />
                    {/* Gradient overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-black/10" />

                    {/* Overlay text content */}
                    <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 lg:p-14">
                        <h2
                            className="text-white text-[26px] md:text-[32px] lg:text-[38px] font-bold uppercase tracking-[0.06em] leading-[1.15]"
                            style={{ fontFamily: "'Cormorant Garamond', 'Georgia', serif" }}
                        >
                            Retractable Crystal
                            <br />
                            Series
                        </h2>
                        <div className="mt-6">
                            <button suppressHydrationWarning className="bg-[#6b5e50] text-white text-[11px] md:text-[12px] uppercase tracking-[0.18em] font-medium px-8 py-3 rounded-full hover:bg-[#5a4d40] transition-colors duration-300 cursor-pointer">
                                Shop Now
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right: Get The Look sidebar */}
                <div className="w-full lg:w-[55%]  flex flex-col justify-center px-8 md:px-14 lg:px-20 py-12 lg:py-0">
                    <p
                        className="text-[#784747] text-[13px] md:text-[14px] tracking-[0.1em] font-semibold"
                    >
                        Get The Look
                    </p>

                    <div className="flex flex-col">
                        {seriesLinks.map((series) => (
                            <a
                                key={series}
                                href="#"
                                className="group block border-b border-[#c4b8a8] py-5 transition-colors duration-300 hover:border-[#784747]"
                            >
                                <span
                                    className="text-[#3a2a1a] text-[20px] md:text-[24px] lg:text-[26px] italic tracking-wide group-hover:text-[#784747] transition-colors duration-300"
                                    style={{ fontFamily: "'Cormorant Garamond', 'Georgia', serif" }}
                                >
                                    {series}
                                </span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Bottom Banner: Luxury Airflow ── */}
            <div className="relative w-full min-h-[360px] md:min-h-[420px] lg:min-h-[600px] overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=90"
                    alt="Modern black ceiling fan in bright luxury living room"
                    fill
                    className="object-cover object-top"
                    sizes="100vw"
                />

                {/* Banner text content — centered at bottom */}
                <div className="absolute inset-0 flex flex-col items-center justify-end text-center px-6 pb-12 md:pb-16">
                    <div className="bg-white/20 backdrop-blur-xs border border-white/10 rounded-[40px] px-8 py-10 md:px-16 md:py-14 max-w-[95%] md:max-w-[900px]">
                        <h2
                            className="text-white text-[28px] md:text-[36px] lg:text-[44px] font-light italic tracking-wide leading-[1.2]"
                            style={{ fontFamily: "'Cormorant Garamond', 'Georgia', serif" }}
                        >
                            Luxury Airflow for Everyday Living.
                        </h2>
                        <div className="mt-8">
                            <button suppressHydrationWarning className="bg-black text-white text-[11px] md:text-[12px] uppercase tracking-[0.2em] font-medium px-12 py-4 rounded-full hover:bg-[#333] transition-all duration-300 cursor-pointer">
                                Shop now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

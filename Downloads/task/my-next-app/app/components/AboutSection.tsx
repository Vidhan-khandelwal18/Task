'use client';

import React from 'react';
import Image from 'next/image';
import { FaPlay } from 'react-icons/fa';

export default function AboutSection() {
    return (
        <section className="w-full py-[60px] px-[32px] md:px-[64px] lg:px-[100px] pt-10">
            <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-[48px] lg:gap-[72px] items-center">

                {/* ── Left: Image card — only top-LEFT corner extra curved ── */}
                <div
                    className="relative w-full aspect-[4/3] overflow-hidden group cursor-pointer shrink-0"
                    style={{ borderRadius: '100px 20px 20px 20px' }}
                >
                    <Image
                        src="https://images.unsplash.com/photo-1601918774946-25832a4be0d6?w=900&q=85"
                        alt="OLTAO Luxury Ceiling Fan"
                        fill
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                    />

                    {/* Subtle dark overlay */}
                    <div className="absolute inset-0 bg-black/15 group-hover:bg-black/25 transition-colors duration-300" />

                    {/* Play button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-[56px] h-[56px] rounded-full bg-white/95 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                            <FaPlay className="w-[14px] h-[14px] text-[#2c1a1a] ml-[3px]" />
                        </div>
                    </div>
                </div>

                {/* ── Right: Text content ── */}
                <div className="flex flex-col gap-[18px]">

                    {/* Label */}
                    <p className="text-[10px] font-medium tracking-[0.30em] text-[#784747] uppercase">
                        ABOUT US
                    </p>

                    {/* Heading */}
                    <h2
                        className="text-[30px] md:text-[36px] lg:text-[42px] leading-[1.22] font-bold text-[#784747]"
                        style={{ fontFamily: "'Cormorant Garamond', 'Georgia', serif" }}
                    >
                        We Design The Best Running, Best-Looking Ceiling Luxury Fans Around. And Around And Around.
                    </h2>

                    {/* CTA Button */}
                    <div className="mt-[10px]">
                        <button suppressHydrationWarning className="bg-[#5c2d2d] hover:bg-[#4a2424] text-white text-[10px] font-semibold tracking-[0.25em] uppercase px-[72px] py-[15px] rounded-full transition-all duration-200 hover:-translate-y-[1px] hover:shadow-lg whitespace-nowrap">
                            MORE ABOUT US
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
}

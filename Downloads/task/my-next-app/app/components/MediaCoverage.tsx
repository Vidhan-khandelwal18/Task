'use client';

import React from 'react';
import Image from 'next/image';

const mediaLogos = [
    { name: 'Mid Day', src: '/images/midday.png' },
    { name: 'ABP News', src: '/images/ABP_News_logo.svg' },
    { name: 'Forbes', src: '/images/forbes_wordmark_logo_icon_169157.webp' },
    { name: 'Zee News', src: '/images/zee-news_thumb.png' },
    { name: 'DNA India', src: '/images/DNA_Newspaper_Logo.svg.png' },
    { name: 'Dailyhunt', src: '/images/dailyhunt.png' },

];


export default function MediaCoverage() {
    return (
        <section className=' py-10'>
            <div className="w-full bg-[#ffffff] py-6 px-6 border-t border-[#f0ece8]">
                <div className="max-w-7xl mx-auto flex flex-col items-center">
                    <h2
                        className="text-[#1a1a1a] text-[34px] md:text-[44px] font-bold mb-4 tracking-tight text-center"
                        style={{ fontFamily: "var(--font-geist-sans), sans-serif" }}
                    >
                        Oltao Media Coverage
                    </h2>

                    <div className="flex flex-wrap justify-center items-center gap-x-12 md:gap-x-16 ">
                        {/* Row of Logos as shown in the image */}
                        <LogoItem name="Mid Day" src="/images/midday.png" />
                        <LogoItem name="ABP News" src="/images/ABP_News_logo.svg" />
                        <LogoItem name="Forbes" src="/images/forbes_wordmark_logo_icon_169157.webp" />
                        <LogoItem name="Zee News" src="/images/zee-news_thumb.png" />
                        <LogoItem name="DNA India" src="/images/DNA_Newspaper_Logo.svg.png" />
                        <LogoItem name="Dailyhunt" src="/images/dailyhunt.png" />

                    </div>
                </div>
            </div>
        </section>
    );
}

function LogoItem({ name, src }: { name: string; src: string }) {
    return (
        <div className="relative h-7 md:h-9 flex items-center justify-center transition-all duration-500 cursor-default">
            <img
                src={src}
                alt={name}
                className="h-full w-auto object-contain max-w-[110px] md:max-w-[140px]"
                onError={(e) => {
                    // Simple text/fallback styling
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                        const fallback = document.createElement('span');
                        fallback.innerText = name;
                        fallback.className = 'text-[#784747] font-bold text-[14px] md:text-[17px] tracking-tight uppercase opacity-70';
                        parent.appendChild(fallback);
                    }
                }}
            />
        </div>
    );
}

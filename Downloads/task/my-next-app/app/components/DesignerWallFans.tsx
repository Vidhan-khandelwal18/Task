'use client';

import React from 'react';
import Image from 'next/image';

const fans = [
    {
        id: 1,
        name: 'Nova 16 inches Caged Designer Ceiling & Wall Fan With Memory Feature',
        price: 'Rs. 15,299.10',
        image: '/images/fan1.png',
    },
    {
        id: 2,
        name: 'Nova 16 inches Caged Designer Ceiling & Wall Fan With Memory Feature',
        price: 'Rs. 15,299.10',
        image: '/images/fan2.png',
    },
    {
        id: 3,
        name: 'Nova 16 inches Caged Designer Ceiling & Wall Fan With Memory Feature',
        price: 'Rs. 15,299.10',
        image: '/images/fan3.png',
    },
    {
        id: 4,
        name: 'Nova 16 inches Caged Designer Ceiling & Wall Fan With Memory Feature',
        price: 'Rs. 15,299.10',
        image: '/images/fan1.png',
    },
];

export default function DesignerWallFans() {
    return (
        <section className="flex flex-col md:flex-row w-full  min-h-[600px] border-t border-[#f0ece8]">
            {/* Left Header Section */}
            <div className="w-full md:w-[40%] flex flex-col justify-center items-center text-center px-12 py-20 md:py-0 ">
                <h2
                    className="text-[#784747] text-[48px] md:text-[64px] font-normal leading-[1.1] mb-8"
                    style={{ fontFamily: "var(--font-cormorant-garamond), serif" }}
                >
                    Designer Wall Fans
                </h2>
                <p
                    className="text-[#8b7a6a] text-[16px] md:text-[18px] max-w-[320px] leading-relaxed tracking-wide"
                >
                    Crafted To Elevate Walls With Style And Airflow
                </p>
            </div>

            {/* Right Scrollable Cards Section */}
            <div className="w-full md:w-[60%] bg-white border-l border-[#e5e0d8] overflow-hidden mt-10">
                <div className="flex overflow-x-auto scrollbar-hide h-full">
                    {fans.map((fan) => (
                        <div
                            key={fan.id}
                            className="min-w-full sm:min-w-[50%] border-r border-[#e5e0d8] flex flex-col items-center p-12 bg-white"
                        >
                            {/* Product Image */}
                            <div className="relative w-full aspect-square mb-12 group">
                                <Image
                                    src={fan.image}
                                    alt={fan.name}
                                    fill
                                    className="object-contain transition-transform duration-700 group-hover:scale-110"
                                    sizes="(max-width: 768px) 100vw, 30vw"
                                />
                            </div>

                            {/* Product Info */}
                            <div className="flex flex-col items-center text-center w-full">
                                <h3 className="text-[#3a2a1a] text-[15px] md:text-[16px] leading-[1.6] mb-4 max-w-[260px] font-medium opacity-90"
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                    {fan.name}
                                </h3>

                                <p className="text-[#1a1a1a] text-[17px] font-bold mb-8">
                                    {fan.price}
                                </p>

                                <button suppressHydrationWarning className="bg-black text-white text-[11px] md:text-[12px] uppercase tracking-[0.25em] px-12 py-4 rounded-full hover:bg-[#333] transition-all duration-300 font-semibold shadow-sm hover:shadow-md">
                                    BUY NOW
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

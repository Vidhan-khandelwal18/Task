'use client';

import React from 'react';
import Image from 'next/image';
import { FaInstagram, FaStar } from 'react-icons/fa';

const feedItems = [
    {
        id: 1,
        image: '/images/feed1.png',
        title: 'Flamingo 52 inches Antique Designer Ceiling Fan With Real Wooden Blade',
        stars: 4,
        ratingCount: '(1765)',
        price: '₹17,999',
    },
    {
        id: 2,
        image: '/images/feed2.png',
        title: 'Flamingo 52 inches Antique Designer Ceiling Fan With Real Wooden Blade',
        stars: 4,
        ratingCount: '(1765)',
        price: '₹17,999',
    },
    {
        id: 3,
        image: '/images/feed3.png',
        title: 'Flamingo 52 inches Antique Designer Ceiling Fan With Real Wooden Blade',
        stars: 4,
        ratingCount: '(1765)',
        price: '₹17,999',
    },
    {
        id: 4,
        image: '/images/feed4.png',
        title: 'Flamingo 52 inches Antique Designer Ceiling Fan With Real Wooden Blade',
        stars: 4,
        ratingCount: '(1765)',
        price: '₹17,999',
    },
];

export default function ExploarCollection() {
    return (
        <section className="w-full py-20 px-6 box-border">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div>
                        <div className="relative inline-block">
                            <h2
                                className="text-[#784747] text-[48px] md:text-[64px] font-normal leading-[1.1] "
                                style={{ fontFamily: "var(--font-cormorant-garamond), serif" }}
                            >
                                Explore Our Collection On YouTube
                            </h2>

                        </div>
                    </div>


                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {feedItems.map((item) => (
                        <div key={item.id} className="group relative aspect-[4/5] rounded-[24px] overflow-hidden shadow-lg cursor-pointer">
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                                <p className="text-white text-[13px] leading-[1.6] mb-3 font-light opacity-90 line-clamp-2 italic"
                                    style={{ fontFamily: "var(--font-cormorant-garamond), serif" }}>
                                    {item.title}
                                </p>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1.5">
                                        <div className="flex text-[#ffb800] text-[10px]">
                                            <FaStar /><FaStar /><FaStar /><FaStar />
                                            <FaStar className="opacity-40" />
                                        </div>
                                        <span className="text-white/70 text-[10px] ml-1">{item.ratingCount}</span>
                                    </div>
                                    <p className="text-white text-[18px] font-bold">
                                        {item.price}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

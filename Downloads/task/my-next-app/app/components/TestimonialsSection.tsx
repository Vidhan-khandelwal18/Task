'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const testimonials = [
    {
        id: 1,
        name: 'Michael Carter',
        role: 'Design Quarterly',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
        quote: "Oltao's Scandinavian Furniture Collection combines minimalism with comfort, redefining contemporary living.",
        position: { left: '40%', top: '5%' },
        delay: 0,
    },
    {
        id: 2,
        name: 'Emily Johnson',
        role: 'Home & Style Magazine',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
        quote: "With Oltao, Quality Craftsmanship Meets Sleek Design, Making Every Piece A Perfect Fit For Modern Interiors.",
        position: { left: '15%', top: '25%' },
        delay: 0.2,
    },
    {
        id: 3,
        name: 'Laura Mitchell',
        role: 'Modern Living Review',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
        quote: "Oltao Brings A Fresh Perspective To Scandinavian Design, Blending Innovative Aesthetics With Superior Quality.",
        position: { left: '50%', top: '45%' },
        delay: 0.4,
    },
    {
        id: 4,
        name: 'David Lewis',
        role: 'The Interior Journal',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
        quote: "Oltao's Furniture Collection Stands Out For Its Elegant Simplicity And Functional Design, Ideal For Any Stylish Home.",
        position: { left: '20%', top: '65%' },
        delay: 0.6,
    },
    {
        id: 5,
        name: 'Sarah Evans',
        role: 'The Decor Chronicle',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
        quote: "Each Piece From Oltao Exemplifies Refined Elegance And Practicality, Setting A New Standard In The Furniture Industry.",
        position: { left: '45%', top: '82%' },
        delay: 0.8,
    },
];

export default function TestimonialsSection() {
    return (
        <section className="relative w-full py-20 md:py-32 overflow-hidden min-h-[800px] md:min-h-[900px]">
            <div className="max-w-7xl mx-auto px-6 h-full relative">

                {/* Header Text - Split like the image */}
                <div className="relative z-10 select-none pointer-events-none">
                    <h2
                        className="text-[#784747]/70 text-[50px] md:text-[80px] lg:text-[100px] font-light leading-none tracking-tight uppercase"
                        style={{ fontFamily: "var(--font-cormorant-garamond), serif" }}
                    >
                        What People
                    </h2>
                    <div className="h-[200px] md:h-[400px]"></div> {/* Spacer */}
                    <h2
                        className="text-[#784747]/70 text-[50px] md:text-[80px] lg:text-[100px] text-right font-light leading-none tracking-tight uppercase"
                        style={{ fontFamily: "var(--font-cormorant-garamond), serif" }}
                    >
                        Are Saying
                    </h2>
                </div>

                {/* Floating Cards Container */}
                <div className="absolute inset-0 w-full h-full pointer-events-none md:pointer-events-auto">
                    {testimonials.map((item) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: item.delay }}
                            viewport={{ once: true }}
                            animate={{
                                y: [0, -15, 0],
                                x: [0, 5, 0]
                            }}
                            // @ts-ignore
                            transition={{
                                duration: 2 + item.id,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: item.delay
                            }}
                            className="absolute bg-white p-6 md:p-8 rounded-[12px] shadow-[0_10px_40px_rgba(0,0,0,0.05)] w-[280px] md:w-[380px] pointer-events-auto"
                            style={{
                                left: item.position.left,
                                top: item.position.top,
                                zIndex: 10 + item.id
                            }}
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="flex flex-col">
                                    <h4 className="text-[#3a2a1a] text-[15px] font-bold">{item.name}</h4>
                                    <p className="text-[#8b7a6a] text-[11px] md:text-[12px] uppercase tracking-wider">{item.role}</p>
                                </div>
                            </div>
                            <p
                                className="text-[#4a3a2a] text-[14px] md:text-[16px] leading-[1.6] italic font-medium opacity-90"
                                style={{ fontFamily: "var(--font-cormorant-garamond), serif" }}
                            >
                                &quot;{item.quote}&quot;
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Injected style for mobile layout fix */}
            <style jsx global>{`
                @media (max-width: 768px) {
                    .absolute.bg-white {
                        position: relative !important;
                        left: 0 !important;
                        top: 0 !important;
                        margin: 2rem auto !important;
                        width: 90% !important;
                        z-index: 50 !important;
                        pointer-events: auto !important;
                    }
                    .h-\\[200px\\] {
                        display: none;
                    }
                }
            `}</style>
        </section>
    );
}

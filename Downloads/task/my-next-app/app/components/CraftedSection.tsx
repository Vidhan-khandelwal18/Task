'use client';

import Image from 'next/image';

export default function CraftedSection() {
    return (
        <section className="w-full py-24 md:py-40 bg-[#f5f0e8]">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">

                {/* Mobile & Tablet Layout - Simple Stack */}
                <div className="lg:hidden flex flex-col gap-16">
                    {/* Section 1: Crafted In India */}
                    <div className="flex flex-col gap-6">
                        <h2 className="text-[#784747] text-[36px] md:text-[48px] leading-tight font-light italic tracking-tight text-center"
                            style={{ fontFamily: "var(--font-cormorant-garamond), serif" }}>
                            Crafted In India.
                        </h2>
                        <div className="relative aspect-[4/3] p-4">
                            <div className="absolute inset-0 pointer-events-none z-10">
                                <svg className="w-full h-full text-[#784747] opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none">
                                    <path
                                        d="M2,2 Q50,0 98,2 Q100,50 98,98 Q50,100 2,98 Q0,50 2,2 Z"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="0.2"
                                        strokeDasharray="2,1"
                                        className="sketch-path"
                                    />
                                    <path
                                        d="M3.5,3.5 L96.5,3.8 L96.2,96.5 L3.8,96.2 Z"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="0.1"
                                        opacity="0.3"
                                    />
                                </svg>
                            </div>
                            <div className="w-full h-full relative overflow-hidden rounded-sm shadow-xl">
                                <Image
                                    src="/images/crafted_india.png"
                                    alt="Crafted In India"
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Packed With Responsibility */}
                    <div className="flex flex-col gap-6">
                        <h2 className="text-[#784747] text-[36px] md:text-[48px] leading-tight font-light italic tracking-tight text-center"
                            style={{ fontFamily: "var(--font-cormorant-garamond), serif" }}>
                            Packed With Responsibility.
                        </h2>
                        <div className="relative aspect-[4/3] p-4">
                            <div className="absolute inset-0 pointer-events-none z-10">
                                <svg className="w-full h-full text-[#784747] opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none">
                                    <path
                                        d="M2.5,2.5 Q50,1 97.5,2.5 Q99,50 97.5,97.5 Q50,99 2.5,97.5 Q1,50 2.5,2.5 Z"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="0.2"
                                        strokeDasharray="1.5,1"
                                        className="sketch-path"
                                    />
                                    <path
                                        d="M4.2,4.2 L95.8,4.5 L95.2,95.5 L4.8,95.2 Z"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="0.1"
                                        opacity="0.3"
                                    />
                                </svg>
                            </div>
                            <div className="w-full h-full relative overflow-hidden rounded-sm shadow-xl">
                                <Image
                                    src="/images/packed_responsibility.png"
                                    alt="Packed With Responsibility"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Desktop Layout - Overlapping (Large screens only) */}
                <div className="hidden lg:block relative min-h-[800px] xl:min-h-[850px]">

                    {/* Top Left: Crafted In India Image */}
                    <div className="absolute top-0 left-0 w-[50%] z-10">
                        <div className="relative aspect-[4/3] p-4">
                            {/* Sketchy / Torn Border SVG */}
                            <div className="absolute inset-0 pointer-events-none z-10">
                                <svg className="w-full h-full text-[#784747] opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none">
                                    <path
                                        d="M2,2 Q50,0 98,2 Q100,50 98,98 Q50,100 2,98 Q0,50 2,2 Z"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="0.2"
                                        strokeDasharray="2,1"
                                        className="sketch-path"
                                    />
                                    <path
                                        d="M3.5,3.5 L96.5,3.8 L96.2,96.5 L3.8,96.2 Z"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="0.1"
                                        opacity="0.3"
                                    />
                                </svg>
                            </div>
                            {/* Main Image */}
                            <div className="w-full h-full relative overflow-hidden rounded-sm shadow-xl">
                                <Image
                                    src="/images/crafted_india.png"
                                    alt="Crafted In India"
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        </div>
                    </div>

                    {/* Top Right: Crafted In India Text */}
                    <div className="absolute top-[15%] right-[12%] w-auto z-20">
                        <h2 className="text-[#784747] text-[56px] lg:text-[64px] leading-tight font-light italic tracking-tight"
                            style={{ fontFamily: "var(--font-cormorant-garamond), serif" }}>
                            Crafted In India.
                        </h2>
                    </div>

                    {/* Bottom Left: Packed With Responsibility Text - Overlapping bottom image */}
                    <div className="absolute top-[65%] left-[5%] w-auto z-20">
                        <h2 className="text-[#784747] text-[50px] lg:text-[58px] leading-tight font-light italic tracking-tight"
                            style={{ fontFamily: "var(--font-cormorant-garamond), serif" }}>
                            Packed With Responsibility.
                        </h2>
                    </div>

                    {/* Bottom Right: Packed With Responsibility Image - Overlapping with top box */}
                    <div className="absolute top-[42%] right-0 w-[48%] z-15">
                        <div className="relative aspect-[4/3] p-4">
                            {/* Sketchy / Torn Border SVG */}
                            <div className="absolute inset-0 pointer-events-none z-10">
                                <svg className="w-full h-full text-[#784747] opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none">
                                    <path
                                        d="M2.5,2.5 Q50,1 97.5,2.5 Q99,50 97.5,97.5 Q50,99 2.5,97.5 Q1,50 2.5,2.5 Z"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="0.2"
                                        strokeDasharray="1.5,1"
                                        className="sketch-path"
                                    />
                                    <path
                                        d="M4.2,4.2 L95.8,4.5 L95.2,95.5 L4.8,95.2 Z"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="0.1"
                                        opacity="0.3"
                                    />
                                </svg>
                            </div>
                            {/* Main Image */}
                            <div className="w-full h-full relative overflow-hidden rounded-sm shadow-xl">
                                <Image
                                    src="/images/packed_responsibility.png"
                                    alt="Packed With Responsibility"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <style jsx>{`
                .sketch-path {
                    filter: url(#roughness);
                }
            `}</style>

            {/* SVG filter for the rough edge effect */}
            <svg style={{ position: 'absolute', width: 0, height: 0 }}>
                <filter id="roughness">
                    <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="3" result="noise" />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" />
                </filter>
            </svg>
        </section>
    );
}

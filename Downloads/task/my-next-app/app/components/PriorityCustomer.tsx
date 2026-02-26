'use client';

import React from 'react';
import Image from 'next/image';

const leftFeatures = [
    {
        id: 'priority-dispatch',
        title: 'Priority Dispatch',
        desc: 'Your Order Gets Shipped Faster Than Any Other Platform.',
    },
    {
        id: 'extended-warranty',
        title: 'Extended Warranty',
        desc: 'Extra Coverage Beyond Standard Warranty Terms.',
    },
];

const rightFeatures = [
    {
        id: 'transit-exchange',
        title: '100% Transit Exchange',
        desc: 'Full Protection Until Your Product Reaches You.',
    },
    {
        id: 'dedicated-support',
        title: 'Dedicated Team Support',
        desc: 'Get Direct Access To Our Expert Customer Care Specialists.',
    },
];

export default function PriorityCustomer() {
    return (
        <section className="w-full bg-[#0a0a0a] py-10 px-6 md:px-12">
            {/* Title */}
            <h2
                className="text-center text-[#f0ece4] font-light tracking-wide mb-16
                   text-3xl md:text-4xl lg:text-5xl"
                style={{ fontFamily: "'Cormorant Garamond', 'Georgia', serif" }}
            >
                OLTAO Priority Customer
            </h2>

            {/* Three-column layout */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-10 lg:gap-12">

                {/* LEFT COLUMN */}
                <div className="flex flex-col gap-14">
                    {leftFeatures.map((f) => (
                        <FeatureCard key={f.id} title={f.title} desc={f.desc} />
                    ))}
                </div>

                {/* CENTER IMAGE */}
                <div className="flex justify-center items-center order-first lg:order-none">
                    <div className="relative w-[240px] h-[240px] md:w-[280px] md:h-[280px] lg:w-[300px] lg:h-[300px]">
                        <Image
                            src="/priority-card.png"
                            alt="OLTAO Priority Membership Card"
                            fill
                            className="object-contain rounded-full p-2"
                            sizes="300px"
                        />
                    </div>
                </div>

                {/* RIGHT COLUMN */}
                <div className="flex flex-col gap-14">
                    {rightFeatures.map((f) => (
                        <FeatureCard key={f.id} title={f.title} desc={f.desc} />
                    ))}
                </div>

            </div>
        </section>
    );
}

function FeatureCard({ title, desc }: { title: string; desc: string }) {
    return (
        <p
            className="text-white leading-relaxed text-sm md:text-base max-w-[360px]"
            style={{ fontFamily: "'Cormorant Garamond', 'Georgia', serif" }}
        >
            <span className="font-semibold">{title}–</span>{' '}
            {desc}
        </p>
    );
}

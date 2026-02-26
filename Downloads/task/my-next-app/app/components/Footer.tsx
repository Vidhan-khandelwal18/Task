'use client';

import React from 'react';
import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaPinterestP, FaLinkedinIn, FaYoutube, FaArrowRight } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className="bg-black text-white py-20 px-6 md:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto">
                {/* Top Section: Newsletter and Links */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">

                    {/* Newsletter Column */}
                    <div className="lg:col-span-4 max-w-sm">
                        <h3 className="text-[20px] md:text-[24px] font-medium leading-tight mb-8">
                            Join the OLTAO Circle – Be the first to know about new launches, exclusive offers, and design inspiration.
                        </h3>
                        <div className="relative">
                            <input
                                suppressHydrationWarning
                                type="email"
                                placeholder="Email"
                                className="w-full bg-white text-black py-4 px-6 rounded-full focus:outline-none placeholder:text-gray-400"
                            />
                            <button suppressHydrationWarning className="absolute right-2 top-1/2 -translate-y-1/2 bg-black text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors">
                                <FaArrowRight size={14} />
                            </button>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="lg:col-span-2">
                        <h4 className="text-[18px] font-normal mb-8 uppercase tracking-wider" style={{ fontFamily: "var(--font-cormorant-garamond), serif" }}>Quick Links</h4>
                        <ul className="space-y-4 text-[14px] text-gray-400 uppercase tracking-widest font-light">
                            <li><Link href="#" className="hover:text-white transition-colors">Accessories</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">About Warranty</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Why Oltao</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Contact Us</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Remote Manual</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div className="lg:col-span-2">
                        <h4 className="text-[18px] font-normal mb-8 uppercase tracking-wider" style={{ fontFamily: "var(--font-cormorant-garamond), serif" }}>Legal</h4>
                        <ul className="space-y-4 text-[14px] text-gray-400 uppercase tracking-widest font-light">
                            <li><Link href="#" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Replacement Policy</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Shipping Policy</Link></li>
                        </ul>
                    </div>

                    {/* Collections */}
                    <div className="lg:col-span-2">
                        <h4 className="text-[18px] font-normal mb-8 uppercase tracking-wider" style={{ fontFamily: "var(--font-cormorant-garamond), serif" }}>Collections</h4>
                        <ul className="space-y-4 text-[14px] text-gray-400 uppercase tracking-widest font-light">
                            <li><Link href="#" className="hover:text-white transition-colors">Chandelier Fans</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Luxury Fans</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Designer Wall Fans</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Hugger Fans</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Designer Ceiling Fans</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Bladeless Fan</Link></li>
                        </ul>
                    </div>

                    {/* Accessories */}
                    <div className="lg:col-span-2">
                        <h4 className="text-[18px] font-normal mb-8 uppercase tracking-wider" style={{ fontFamily: "var(--font-cormorant-garamond), serif" }}>Accessories</h4>
                        <ul className="space-y-4 text-[14px] text-gray-400 uppercase tracking-widest font-light">
                            <li><Link href="#" className="hover:text-white transition-colors">Crystal</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Canopy</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Remote Controller Kit</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Downrods</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Middle Section: Scrolling Text and Socials */}
                <div className="border-t border-white/10 pt-12 pb-12 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="overflow-hidden w-full md:w-auto">
                        <p className="text-[18px] md:text-[24px] uppercase tracking-[0.2em] whitespace-nowrap inline-block animate-marquee" style={{ fontFamily: "var(--font-cormorant-garamond), serif" }}>
                            GET IN TOUCH – GET IN TOUCH – GET IN TOUCH – GET IN TOUCH – GET IN TOUCH – GET IN
                        </p>
                    </div>

                    <div className="flex gap-4">
                        <SocialIcon icon={<FaFacebookF size={14} />} />
                        <SocialIcon icon={<FaInstagram size={14} />} />
                        <SocialIcon icon={<FaPinterestP size={14} />} />
                        <SocialIcon icon={<FaLinkedinIn size={14} />} />
                        <SocialIcon icon={<FaYoutube size={14} />} />
                    </div>
                </div>

                {/* Logo Section */}
                <div className="flex flex-col items-center py-20 border-t border-white/10">
                    <h2 className="text-[60px] md:text-[100px] lg:text-[120px] font-bold tracking-tighter leading-none mb-4">
                        OLTAO
                    </h2>
                    <p className="text-[18px] md:text-[24px] tracking-[0.3em] font-light opacity-80" style={{ fontFamily: "var(--font-cormorant-garamond), serif" }}>
                        Nothing Ordinary
                    </p>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-gray-500 tracking-widest uppercase">
                    <div className="flex gap-6">
                        <div className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors">
                            <span>English</span>
                            <span className="text-[8px]">▼</span>
                        </div>
                        <div className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors">
                            <span className="w-4 h-3 bg-white/10 flex items-center justify-center overflow-hidden">🇮🇳</span>
                            <span>INR</span>
                            <span className="text-[8px]">▼</span>
                        </div>
                    </div>
                    <p>OLTAO® is a registered trademark of Nine Oasis Impex Pvt. Ltd., registered in 2019. All rights reserved.</p>
                </div>
            </div>

            <style jsx>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-20%); }
                }
                .animate-marquee {
                    animation: marquee 10s linear infinite;
                }
            `}</style>
        </footer>
    );
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
    return (
        <Link href="#" className="w-10 h-10 bg-white text-black flex items-center justify-center transition-transform hover:scale-110">
            {icon}
        </Link>
    );
}

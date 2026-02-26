'use client';

import React from 'react';
import Image from 'next/image';

export default function RemoteSection() {
  return (
    <section className="w-full  py-[80px] md:py-[100px] lg:py-[120px] px-[32px] md:px-[64px]">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-[60px] lg:gap-[80px] items-center">

        {/* Left: Text Content */}
        <div className="flex flex-col justify-center lg:justify-end">
          <h2
            className="text-[36px] md:text-[44px] lg:text-[52px] leading-[1.2] font-light  lg:ms-34 text-[#784747]"
            style={{ fontFamily: "'Cormorant Garamond', 'Georgia', serif" }}
          >
            FORGOT THE REMOTE
            <br />
            OLTAO'S, SMART
            <br />
            MEMORY KEEPS YOUR
            <br />
            LAST SETTING SAVED.
          </h2>
        </div>

        {/* Right: Remote Image */}
        <div className="flex justify-center lg:justify-start">
          <div className="relative w-full max-w-[400px] aspect-[3/4]">
            <Image
              src="/remode.png"
              alt="OLTAO Smart Remote Control"
              fill
              className="object-contain drop-shadow-2xl"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

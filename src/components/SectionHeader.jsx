import React from 'react';

export default function SectionHeader({ title, subtitle }) {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-5 md:gap-10 mb-12 md:mb-16">
      <h2 className="inline-block self-start bg-[#B9FF66] px-2.5 py-1 rounded-[7px] text-3xl md:text-[40px] font-medium leading-tight tracking-tight">
        {title}
      </h2>
      <p className="text-base md:text-[18px] leading-snug max-w-[580px] text-black">
        {subtitle}
      </p>
    </div>
  );
}
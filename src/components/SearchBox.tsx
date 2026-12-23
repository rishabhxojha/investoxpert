"use client"; 

import Image from "./Image";
import { useState } from "react";

const tabs = ["Buy", "Rent", "AI"];

export default function SearchBox() {
  const [activeTab, setActiveTab] = useState("Buy");

  return (
    <div className="mt-10 md:mt-16 lg:mt-[106px]">
      {/* Tabs */}
      <div className="flex w-fit max-w-full rounded-t-xl bg-black/60">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`flex cursor-pointer items-center justify-center gap-3 rounded-t-xl px-6 py-3 text-base sm:px-8 sm:text-lg md:h-14 md:w-32 md:px-0 md:text-xl lg:h-[68px] lg:w-[165px] lg:text-[24px] ${
              activeTab === tab ? "bg-white/50 font-medium text-white" : "text-white"
            }`}
          >
            {tab}
            {tab === "AI" && <Image src="/images/ai.svg" alt="" width={26} height={31} className="h-6 w-auto shrink-0" />}
          </button>
        ))}
      </div>

      {/* Search fields */}
      <div className="flex flex-col gap-6 rounded-b-xl rounded-tr-xl bg-white p-5 text-black sm:p-6 md:flex-row md:items-center md:px-8 lg:h-[160px] lg:px-[60px] lg:py-0">
        <label className="flex flex-col text-[18px] text-[#32353b]/70 md:w-48 md:shrink-0 md:border-r md:border-[#e0def7] md:pr-6 lg:w-[242px] lg:pr-8 lg:text-[22px]">
          Type
          <select className="mt-1 text-xl font-medium text-[#32353b] lg:text-[24px]">
            <option>Resendential</option>
            <option>Commercial</option>
          </select>
        </label>

        <label className="flex min-w-0 flex-1 flex-col text-[18px] text-[#32353b]/70 lg:text-[22px]">
          Where
          <span className="mt-1 flex items-center gap-3">
            <Image src="/images/Search.svg" alt="" width={20} height={20} className="h-5 w-5 shrink-0" />
            <input
              type="text"
              placeholder="Search by location, project, builder, PIN code, or ask AI..."
              className="min-w-0 flex-1 border-b border-neutral-200 py-1 text-[12px] text-black outline-none focus:border-brand"
            />
            <Image src="/images/ai-dark.svg" alt="" width={18} height={22} className="h-5 w-auto shrink-0 opacity-50" />
          </span>
        </label>

        <button type="button" className="bg-brand cursor-pointer rounded-lg px-6 py-4 font-medium text-white md:shrink-0 lg:h-[76px] lg:w-[264px] lg:px-8 lg:text-[20px]">
          Browse Properties
        </button>
      </div>
    </div>
  );
}
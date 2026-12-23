"use client"; 

import Image from "./Image";
import { useState } from "react";


const stories = [
  
  { name: "Rahul & Nisha Malhotra", city: "Noida", image: "Mask-group.svg", needsPlay: true, quote: "Buying a home seemed difficult at first, but the InvestoXpert team made everything easy to understand. They guided us at every step and helped us make the right decision without any pressure." },
  { name: "Vikram Mehta", city: "Mumbai", image: "Mask-group-1.svg", needsPlay: false, quote: "" },
  { name: "Rahul Sharma", city: "Gurugram", image: "Mask-group-2.svg", needsPlay: false, quote: "" },
  { name: "Rajeev Mehta", city: "Pune", image: "Mask-group-3.svg", needsPlay: false, quote: "" },
];

export default function Testimonials() {
  const [active, setActive] = useState(0); 
  const story = stories[active];

  return (
    <section className="bg-[#0b1310] text-white">
      <div className="mx-auto grid max-w-[1152px] items-center gap-9 px-4 py-16 md:grid-cols-[1fr_240px] lg:grid-cols-[230px_1fr_282px] lg:py-24">
        {/* Left: heading */}
        <div className="md:col-span-2 lg:col-span-1">
          <p className="text-sm uppercase lg:text-[17.9px]">Video Testimonials</p>
          <h2 className="mt-2 text-3xl leading-snug lg:text-[31.9px] lg:leading-[45px]">Their Stories Say It Best</h2>
          <p className="mt-4 text-xs leading-relaxed lg:text-[14px] lg:leading-[21px]">
            Hear from the families and investors who trusted us with one of life&rsquo;s most important decisions.
          </p>
          <a href="#" className="mt-6 inline-flex items-center gap-3 text-xs lg:text-[15.9px]">
            <Image src="/images/Play-button-container.svg" alt="" width={42} height={42} className="h-[41px] w-[41px] shrink-0" />
            Watch All Stories
          </a>
        </div>

        {/* Center: selected story */}
        <div>
          <div className="overflow-hidden rounded-lg border border-white/30">
            <div className="relative aspect-[21/10]">
              <Image src={`/images/${story.image}`} alt={story.name} fill unoptimized sizes="(min-width: 1024px) 530px, 100vw" className="object-cover" />
              {story.needsPlay && (
                <Image src="/images/Play-button-container.svg" alt="" width={70} height={70} className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 sm:h-14 sm:w-14 lg:h-[70px] lg:w-[70px]" />
              )}
            </div>
            <div className="min-h-28 p-5 text-xs leading-relaxed">
              {story.quote && <p>&ldquo;{story.quote}&rdquo;</p>}
              <p className="mt-2 font-semibold">— {story.name}</p>
              <p className="italic text-white/70">Homebuyers, {story.city}</p>
            </div>
          </div>

    
          <div className="mt-3 flex justify-center gap-2">
            {stories.map((item, index) => (
              <button
                key={item.name}
                type="button"
                aria-label={`Show story of ${item.name}`}
                onClick={() => setActive(index)}
                className={`h-2 w-2 cursor-pointer rounded-full ${index === active ? "bg-brand" : "bg-white"}`}
              />
            ))}
          </div>
        </div>

      
        <ul className="space-y-4">
          {stories.map((item, index) =>
            index === active ? null : (
              <li key={item.name}>
                <button type="button" onClick={() => setActive(index)} className="flex w-full cursor-pointer items-center gap-3 rounded border border-white/20 text-left">
                  <span className="relative h-24 w-24 shrink-0 lg:h-[98px] lg:w-[99px]">
                    <Image src={`/images/${item.image}`} alt="" fill unoptimized sizes="99px" className="rounded-l object-cover" />
                    {item.needsPlay && (
                      <Image src="/images/Play-button-container.svg" alt="" width={32} height={32} className="absolute right-0 bottom-1 h-8 w-8" />
                    )}
                  </span>
                  <span className="text-[10.6px]">
                    <span className="block text-[14px] font-semibold">{item.name}</span>
                    InvestoXpert in <span className="text-brand">{item.city}</span>
                  </span>
                </button>
              </li>
            )
          )}
        </ul>
      </div>
    </section>
  );
}
"use client"; // arrow par click hota hai, isliye Client Component

import Image from "./Image";
import { useState } from "react";

const events = [
  { name: "MAPPIC 2025", city: "Delhi", people: "150+", image: "event-1.jpg" },
  { name: "InvestoXpert Property Expo", city: "Noida", people: "350+", image: "event-2.jpg" },
  { name: "Maha Property Day 2024", city: "Noida", people: "500+", image: "event-3.jpg" },
  { name: "Maha Property Day", city: "Noida", people: "500+", image: "event-4.jpg" },
];

export default function PastEvents() {
  const [start, setStart] = useState(0); 

  
  const ordered = [...events.slice(start), ...events.slice(0, start)];

  return (
    <section className="relative mx-auto flex max-w-[1152px] flex-col gap-8 px-4 py-16 lg:flex-row lg:items-center">
      <div className="lg:w-60 lg:shrink-0">
        <p className="text-xs uppercase text-brand lg:text-[14px]">Past Events</p>
        <h2 className="mt-2 text-xl font-medium lg:text-[19.6px] lg:leading-[29px]">Meet, Learn &amp; Grow Together</h2>
        <p className="mt-3 text-xs leading-relaxed text-neutral-500 lg:text-[11.2px] lg:leading-[17px]">
          We bring homebuyers, investors, and experts together through events that help you learn, connect, and make better
          property decisions.
        </p>
        <a href="#" className="mt-4 inline-flex items-center gap-2 rounded bg-brand px-4 py-2 text-[11.5px] text-white">
          View All Events <Image src="/images/Vector.svg" alt="" width={11} height={9} className="h-[7px] w-[9px] shrink-0 brightness-0 invert" />
        </a>
      </div>

      <div className="flex flex-1 gap-1.5 overflow-x-auto lg:grid lg:grid-cols-[1.9fr_1fr_1fr_1fr]">
        {ordered.map((event) => (
          <article key={event.name} className="relative h-48 w-64 shrink-0 overflow-hidden rounded-lg text-white lg:w-auto">
            <Image src={`/images/${event.image}`} alt={event.name} fill sizes="(min-width: 1024px) 320px, 256px" className="object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black to-transparent p-2 pt-8 text-[8.2px]">
              <h3 className="font-semibold uppercase">{event.name}</h3>
              <p>{event.city}</p>
              <p className="flex items-center gap-1">
                <Image src="/images/stat-2.svg" alt="" width={10} height={10} className="h-2.5 w-2.5 shrink-0" />
                {event.people} Attendees
              </p>
            </div>
          </article>
        ))}
      </div>

     
      <button
        type="button"
        aria-label="Next event"
        onClick={() => setStart((start + 1) % events.length)}
        className="h-[42px] w-[42px] cursor-pointer self-end xl:absolute xl:-right-10 xl:top-1/2 xl:-translate-y-1/2"
      >
        <Image src="/images/circle-arrow-right-1.svg" alt="" width={42} height={42} />
      </button>
    </section>
  );
}
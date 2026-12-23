"use client"; 

import { useState } from "react";

const filters = ["Newest", "Highest ROI", "Luxury", "Ready To Move", "Under construction"];

export default function ProjectFilters() {
  const [active, setActive] = useState("Newest");

  return (
    <div className="flex flex-wrap gap-3">
      {filters.map((filter) => (
        <button
          key={filter}
          type="button"
          onClick={() => setActive(filter)}
            className={`cursor-pointer rounded border px-3 py-1.5 text-[9.1px] font-medium ${
            active === filter ? "border-brand bg-brand text-white" : "border-neutral-200"
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
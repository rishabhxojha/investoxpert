import Image from "./Image";
import ProjectFilters from "./ProjectFilters";

const projects = [
  { image: "project-1.jpg", tag: "Luxury", name: "Samsara Vilasa 2.0", location: "Sector 63, Gurgaon", price: "4.97 Cr*", type: "3,4 BHK", date: "Dec 2027", score: "9.2" },
  { image: "project-2.jpg", tag: "New Launch", name: "Ace The Nest Noida", location: "Sector 22A, Greater Noida", price: "55 Lakhs*", type: "1 BHK residences", date: "Dec 2026", score: "9.5" },
  { image: "project-3.jpg", tag: "Premium", name: "M3M Capital Gurgaon", location: "Sector 113, Gurugram", price: "2.93 Cr*", type: "2,4 BHK residences", date: "Dec 2026", score: "9.8" },
  { image: "project-4.jpg", tag: "High ROI", name: "Emaar Urban Oasis", location: "Sector 71, Gurgaon", price: "4 Cr*", type: "3,4 BHK residences", date: "Dec 2027", score: "9.5" },
];

export default function FeaturedProjects() {
  return (
    <section className="mx-auto max-w-[1152px] px-4 py-16 lg:pt-[100px]">
      {/* Heading aur filters */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm text-brand lg:text-[15.4px]">Feature Projects</p>
          <h2 className="text-2xl font-semibold lg:text-[24.4px]">
            Featured Project in Gurgaon{" "}
            <Image src="/images/Vector.svg" alt="" width={11} height={9} className="inline h-[11px] w-[9px] shrink-0 rotate-90" />
          </h2>
          <p className="text-xs text-neutral-400 lg:text-[11.5px]">Curated opportunities matching your search.</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <ProjectFilters />
          <a href="#" className="inline-flex items-center gap-2 text-xs text-brand lg:text-[12.2px]">
            View All Projects <Image src="/images/Vector.svg" alt="" width={11} height={9} className="h-[9px] w-[11px] shrink-0" />
          </a>
        </div>
      </div>

    
      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[25px]">
        {projects.map((project, index) => (
          <article key={project.name} className="overflow-hidden rounded-xl bg-white shadow-lg">
            <div className="relative h-40 lg:h-[126px]">
              <Image src={`/images/${project.image}`} alt={project.name} fill sizes="(min-width: 1024px) 260px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              <span className="absolute left-4 top-2 rounded bg-white px-3 py-1 text-[10px] lg:text-[9.1px]">{project.tag}</span>
              <span className="absolute bottom-0 left-4 inline-flex h-[23px] w-[47px] items-center justify-center rounded-t bg-white">
                <Image src={`/images/builder-${index + 1}.png`} alt="" width={32} height={13} className="h-[13px] w-8 object-contain" />
              </span>
            </div>

            <div className="p-4">
              <h3 className="text-[16px] font-medium">{project.name}</h3>
              <p className="mt-1 text-[12px] text-neutral-400">{project.location}</p>
              <p className="mt-2 text-[16px] font-semibold">
                ₹ {project.price} <span className="text-[12px] font-normal text-neutral-400">Onwards</span>
              </p>
              <p className="text-[10px] text-neutral-400">{project.type}</p>

              <div className="mt-2 flex items-center justify-between gap-2 text-[10px] text-neutral-400">
                <span>Procession: {project.date}</span>
                <span className="rounded-full border border-green-600 px-2 text-[6px] text-green-700">
                  Increment Score : {project.score}/10
                </span>
              </div>

              <a href="#" className={`mt-3 flex items-center justify-between rounded px-3 py-2 text-[10.2px] text-white hover:bg-brand lg:h-8 ${index === 0 ? "bg-brand" : "bg-neutral-400"}`}>
                View Details <Image src="/images/Vector.svg" alt="" width={11} height={9} className="h-[9px] w-[11px] shrink-0 brightness-0 invert" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
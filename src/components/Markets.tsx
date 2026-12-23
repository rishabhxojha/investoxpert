import Image from "./Image";

const cities = [
  { name: "Gurgaon", price: "16,500", image: "city-1.jpg" },
  { name: "Noida", price: "6,250", image: "city-2.jpg" },
  { name: "Pune", price: "9,200", image: "city-3.jpg" },
  { name: "Mumbai", price: "27,000", image: "city-4.jpg" },
  { name: "Bangalore", price: "11,000", image: "city-5.jpg" },
];

export default function Markets() {
  return (
    <section className="mx-auto max-w-[1152px] px-4 py-16">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm text-brand lg:text-[16px]">Explore Market</p>
          <h2 className="mt-1 text-xl font-medium lg:text-[20px]">Fastest Growing Real Estate Markets in India</h2>
        </div>
        <p className="max-w-md text-sm text-neutral-400 lg:text-[16px] lg:leading-6">
          Explore high potential cities driving India&rsquo;s real estate growth and investment returns.
        </p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-2.5">
        {cities.map((city) => (
          <article key={city.name} className="overflow-hidden rounded-lg bg-white shadow-lg">
            <div className="relative h-32 lg:h-[124px]">
              <Image src={`/images/${city.image}`} alt={city.name} fill sizes="(min-width: 1024px) 220px, (min-width: 640px) 33vw, 100vw" className="object-cover" />
            </div>
            <div className="p-4">
              <h3 className="text-[16px] font-medium">{city.name}</h3>
              <p className="mt-2 text-[12px] text-neutral-400">
                Avg Price <b className="font-medium text-neutral-800">₹ {city.price}/</b> sq. ft.
              </p>
              <a href="#" className="mt-3 flex items-center justify-between rounded border border-neutral-200 px-3 py-1.5 text-[12px] text-neutral-500">
                Explore {city.name} <Image src="/images/Vector.svg" alt="" width={11} height={9} className="h-[9px] w-[11px] shrink-0 brightness-0 opacity-40" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
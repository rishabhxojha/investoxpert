import Image from "./Image";

const features = [
  {
    icon: "why-1.svg",
    title: "Verified Network",
    text: "We only partner with trusted, Grade A developers, so you can choose from reliable residential and commercial projects.",
  },
  {
    icon: "why-2.svg",
    title: "Strategic Advisory",
    text: "We give personalized guidance for your goals so that you can identify opportunities that align with your investment plans.",
  },
  {
    icon: "why-3.svg",
    title: "Research-Led Insights",
    text: "Our recommendations are backed by market research, data analysis, and local expertise to support smarter investment guidance",
  },
  {
    icon: "why-4.svg",
    title: "End-to-End Assistance",
    text: "From property selection to post-sales support, we stay with you throughout your investment journey.",
  },
];

export default function WhyUs() {
  return (
    <section className="bg-[#f4f2f0]">
      
      <div className="mx-auto flex max-w-[1152px] flex-col gap-8 px-4 py-16 lg:flex-row lg:items-center lg:gap-32 lg:py-24">
        <div className="lg:w-56 lg:shrink-0">
          <p className="text-xs uppercase text-brand lg:text-[11.7px]">Why InvestoXpert</p>
          <h2 className="mt-2 text-xl font-medium lg:text-[20.8px] lg:leading-[31px]">Why Thousands Trust InvestoXpert</h2>
          <p className="mt-3 text-[12px] leading-[18px] text-neutral-500">
            Backed by market expertise, trusted partnerships, and a client-first approach, we help investors make informed real
            estate decisions with confidence.
          </p>
          <a href="#" className="mt-3 inline-flex items-center gap-2 text-[10.5px] font-medium">
            Know more about us <Image src="/images/Vector.svg" alt="" width={11} height={9} className="h-[9px] w-[11px] shrink-0" />
          </a>
        </div>

     
        <ul className="grid flex-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <li key={feature.title} className="rounded-lg bg-white p-4 shadow-md">
              <Image src={`/images/${feature.icon}`} alt="" width={49} height={49} className="h-12 w-12 shrink-0" />
              <h3 className="mt-4 text-xs font-semibold lg:text-[12.5px]">{feature.title}</h3>
              <p className="mt-2 text-[12px] leading-[18px] text-neutral-500">{feature.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
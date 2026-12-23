import Image from "./Image";

const values = [
  { icon: "value-1.svg", title: "Integrity", text: "We believe every relationship begins with trust. That’s why transparency guides every recommendation we make." },
  { icon: "value-2.svg", title: "Accountability", text: "We take responsibility for outcomes, approaching every challenge with initiative, and a solutions-first mindset." },
  { icon: "value-3.svg", title: "Client Commitment", text: "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind." },
  { icon: "value-4.svg", title: "Excellence", text: "We continuously raise our standards and strive for exceptional execution in everything we do." },
];

export default function Values() {
  return (
    <section className="mx-auto max-w-[1152px] px-4 py-12">
   
      <div className="flex flex-col gap-6 md:flex-row md:justify-between">
        <div className="md:w-2/5">
          <h2 className="text-3xl font-medium md:text-[43.8px] md:leading-tight">What We Stand For</h2>
          <div className="mt-4 h-0.5 w-12 bg-neutral-400" />
          <p className="mt-4 text-sm text-neutral-500 md:text-[16.6px] md:leading-[26px]">Guiding every interaction, every relationship, every outcome.</p>
        </div>

        <div className="relative aspect-[617/470] md:w-[55%]">
          <Image src="/images/team.jpg" alt="InvestoXpert team" fill sizes="(min-width: 768px) 620px, 100vw" className="object-cover" />
        </div>
      </div>

     
      <ul className="relative mt-4 grid gap-y-8 rounded-xl bg-[#fdfcfa] py-6 shadow-lg sm:grid-cols-2 md:-mt-16 md:mr-4 lg:grid-cols-4">
        {values.map((value) => (
          <li key={value.title} className="flex flex-col items-center border-neutral-200 px-6 text-center lg:border-r lg:last:border-r-0">
            <Image src={`/images/${value.icon}`} alt="" width={53} height={53} className="h-12 w-12 shrink-0 lg:h-[53px] lg:w-[53px]" />
            <h3 className="mt-4 text-[16px] font-medium uppercase">{value.title}</h3>
            <p className="mt-4 text-[12px] leading-[19px] text-neutral-600">{value.text}</p>
            <div className="mt-auto pt-4">
              <div className="h-0.5 w-10 bg-neutral-400" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
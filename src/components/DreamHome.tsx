import Image from "./Image";


const steps = [
  { title: "Select Property", subtitle: "Find Your Perfect Match", text: "Browse verified properties and choose the one that fits your needs and budget." },
  { title: "Meet Our Expert", subtitle: "Guidance Every Step Of The Way", text: "Get expert advice to help you make the right decision with confidence." },
  { title: "Visit Property", subtitle: "See It For Yourself", text: "Schedule a visit and experience the property firsthand before making your choice." },
  { title: "Loan Assistance", subtitle: "Easy Financing Options", text: "We help you find the right home loan with guidance throughout the process." },
  { title: "Book Your Home", subtitle: "Make It Yours", text: "Complete the paperwork with our support and book your new home." },
  { title: "Customer Support", subtitle: "We’re Here for You", text: "Even after your purchase, we’re here to help with any questions or assistance you need." },
];

export default function DreamHome() {
  return (
    <section className="mx-auto max-w-[1152px] px-4 py-16">
     
      <div className="relative flex flex-col-reverse overflow-hidden bg-[#00060d] text-white md:block md:min-h-[320px] lg:h-[353px]">
        <div className="relative z-10 p-6 sm:p-8 md:w-full md:px-8 md:py-12 lg:px-[50px] lg:py-[67px]">
          <p className="inline-block border-b border-brand pb-1 text-xs uppercase text-brand md:text-[16px]">Our Investment Journey</p>
          <h2 className="mt-6 text-3xl font-medium leading-snug md:max-w-[60%] lg:max-w-[470px] lg:text-[40px] lg:leading-[60px]">Buy Your Dream Home with Confidence</h2>
          <p className="mt-6 max-w-sm text-xs leading-relaxed md:max-w-[55%] md:text-[14px] md:leading-6 lg:max-w-[384px]">
            Finding the right home doesn&rsquo;t have to be complicated. Our team guides you from property search to home ownership.
          </p>
        </div>
        <div className="relative min-h-56 md:absolute md:inset-y-0 md:right-0 md:min-h-0 md:w-1/2 lg:w-[580px]">
          <Image src="/images/journey-banner.jpg" alt="" fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover object-right" />
          <div className="absolute inset-y-0 left-0 hidden w-24 bg-linear-to-r from-[#00060d] to-transparent md:block" />
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-md text-center">
        <p className="mx-auto w-fit border-b border-brand pb-3 text-sm uppercase md:text-[16px]">Our commitment. Your growth.</p>
        <p className="mt-3 text-[12px] text-neutral-600">
          Our experts guide you through every stage with clear advice, honest support, and complete transparency.
        </p>
      </div>

      {/* Timeline */}
      <ol className="relative mx-auto mt-10 max-w-5xl space-y-10 md:space-y-0">
    
        <div aria-hidden className="absolute inset-y-0 left-1/2 hidden w-px bg-black md:block" />

        {steps.map((step, index) => {
          const textOnLeft = index % 2 === 1; 

          return (
            <li key={step.title} className="relative grid items-center gap-4 py-2 md:grid-cols-2 md:gap-12 lg:gap-28">
              <span aria-hidden className="absolute left-1/2 top-1/2 hidden h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black md:block" />

              {/* Text aur icon */}
              <div className={`flex items-center justify-between gap-4 ${textOnLeft ? "" : "flex-row-reverse md:order-2"}`}>
                <Image src={`/images/step-${index + 1}.svg`} alt="" width={120} height={120} className="h-16 w-16 shrink-0 lg:h-[120px] lg:w-[120px]" />

                <div className="flex flex-1 gap-4">
                  <span className="text-2xl lg:text-[35px] lg:leading-[35px]">0{index + 1}</span>
                  <div>
                    <h3 className="text-lg lg:text-[21px]">{step.title}</h3>
                    <span aria-hidden="true" className="mt-2 block h-px w-6 bg-black" />
                    <p className="mt-2 text-[12px] font-medium">{step.subtitle}</p>
                    <p className="mt-2 text-[10.9px] text-neutral-600">{step.text}</p>
                  </div>
                </div>
              </div>

              {/* Photo */}
              <div className="relative aspect-[2/1]">
                <Image src={`/images/journey-${index + 1}.jpg`} alt={step.title} fill sizes="(min-width: 768px) 460px, 100vw" className="rounded-lg object-cover" />
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
import Image from "./Image";
import SearchBox from "./SearchBox";

export default function Hero() {
  return (
    
    <section className="relative isolate overflow-hidden bg-neutral-900 text-white lg:min-h-[71.111vw] lg:w-full">
   
      <Image src="/images/Hero.jpg" alt="" fill preload sizes="100vw" className="-z-10 object-cover object-top" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-black from-20% via-black/70 via-45% to-transparent to-75%" />

      <div className="mx-auto max-w-[1440px] px-4 pt-7 pb-8 sm:px-8 lg:px-[100px] lg:pb-[106px]">
        {/* Navbar */}
        <header className="flex items-center justify-between gap-4">
          <Image src="/images/logo.png" alt="InvestoXpert" width={150} height={60} className="h-10 w-auto sm:h-12 lg:h-[58px]" />
          <a href="#contact" className="shrink-0 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black sm:px-6 sm:py-3 lg:flex lg:h-[72px] lg:w-[154px] lg:items-center lg:justify-center lg:p-0 lg:text-[16px]">
            Contact Us
          </a>
        </header>

        <div className="lg:mx-[60px]">
          {/* Heading */}
          <div className="mt-10 max-w-md sm:max-w-xl md:mt-16 lg:mt-[118px] lg:max-w-[560px]">
            <p className="text-base uppercase sm:text-lg md:text-[22px] md:leading-7 lg:text-[29px] lg:leading-[30px] lg:whitespace-nowrap">
              Trusted by <b>10,000+</b> Property Buyers
            </p>
            <h1 className="mt-2 text-5xl font-bold leading-none sm:text-6xl md:text-7xl lg:text-[100px]">India&rsquo;s</h1>
            <p className="text-xl font-semibold sm:text-2xl lg:mt-1 lg:text-[32px] lg:leading-[32px]">
              <span className="text-brand">#1</span> Real Estate Partner
            </p>
            <p className="mt-4 leading-relaxed md:mt-6 md:max-w-[490px] md:text-[18px] md:leading-7 lg:mt-8 lg:text-[20px] lg:leading-[32px]">
              We don&rsquo;t just help you find a property. From identifying high-potential opportunities to
              supporting you beyond the purchase, InvestoXpert brings the expertise needed to help you invest
              with confidence all across India.
            </p>
          </div>

          <SearchBox />
        </div>
      </div>
    </section>
  );
}
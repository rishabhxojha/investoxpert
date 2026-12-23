import Image from "./Image";

export default function Consultation() {
  return (
    <section className="relative isolate overflow-hidden bg-neutral-900 text-white lg:aspect-[1440/465]">
      <Image src="/images/consult-bg.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover" />

      <div className="mx-auto flex min-h-[320px] max-w-[1440px] items-center px-4 py-12 sm:px-8 md:min-h-[380px] md:px-12 lg:absolute lg:inset-0 lg:min-h-0 lg:px-[255px] lg:py-0">
        <div className="max-w-[560px]">
          <p className="text-xl uppercase md:text-2xl lg:text-[27px] lg:leading-7">Your Journey Start Here</p>
          <h2 className="mt-3 text-3xl font-medium lg:mt-5 lg:text-[40px] lg:leading-[48px] lg:whitespace-nowrap">Schedule a Free Consultation</h2>
          <p className="mt-4 text-xs leading-relaxed text-white/80 md:mt-6 md:text-[12px] md:leading-5">
            A home is more than just a place, it&rsquo;s where your story begins. We&rsquo;re here to listen, guide, and make your
            dream home a reality, step by step.
          </p>
          <a href="#contact" className="mt-8 inline-flex h-[25px] items-center rounded bg-brand px-3 text-[10px] text-white md:mt-10 lg:mt-12">
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}

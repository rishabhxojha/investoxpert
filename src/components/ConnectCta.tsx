import Image from "./Image";

export default function ConnectCta() {
  return (
    <section id="contact" className="overflow-hidden bg-[#ebebeb]">
     
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-4 py-16 sm:px-8 md:flex-row md:pr-0 lg:pl-[160px] lg:py-24">
        <div className="md:flex-1">
          <h2 className="text-3xl leading-snug lg:text-[56px] lg:leading-[80px]">
            Your Dream Home Is Just
            <br />
            One Connection Away
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-relaxed lg:max-w-[742px] lg:text-[20px] lg:leading-[38px]">
            A personalized experience, expert guidance, and the right opportunities, all connected to help you invest with
            confidence.
          </p>
          <a href="#" className="mt-6 inline-flex items-center gap-4 rounded-md bg-brand px-4 py-3 text-sm text-white lg:h-14 lg:text-[18.6px]">
            Connect With Us Now <Image src="/images/Vector.svg" alt="" width={11} height={9} className="h-[9px] w-[11px] shrink-0 brightness-0 invert" />
          </a>
        </div>

        <Image
          src="/images/family.png"
          alt="Happy family looking at their new home"
          width={551}
          height={383}
          className="h-auto w-full max-w-sm md:w-[38%] md:max-w-none"
        />
      </div>
    </section>
  );
}

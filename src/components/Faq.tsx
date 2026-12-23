import Image from "./Image";

const faqs = [
  { question: "How does InvestXpert help me choose the right property?", answer: "Our advisors understand your needs and budget, then help you compare suitable options." },
  { question: "Do you charge any fees for consultation?", answer: "Please contact our advisors for details about consultation charges." },
  { question: "Can I get expert guidance for NRI investments?", answer: "Please share your requirements with our team so they can guide you." },
  { question: "How do I schedule a site visit or consultation?", answer: "Use the Contact Us button or call us to choose a convenient time." },
  { question: "What documents are required to book a property?", answer: "Documents depend on the project. Our team will share the list with you." },
];

export default function Faq() {
  return (
    <section className="py-12">
   
      <div className="flex flex-col md:flex-row">
        <div className="flex-1 px-4 py-8 md:pl-10 xl:pl-[120px]">
          <p className="text-xs uppercase text-brand lg:text-[14px]">— Frequently Asked Questions</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight lg:text-[48px] lg:leading-[60px]">
            Every Great Investment Starts With <span className="text-brand">A Conversation</span>
          </h2>
          <p className="mt-4 max-w-lg text-xs leading-relaxed text-neutral-600 lg:max-w-[633px] lg:text-[16px] lg:leading-[30px]">
            Whether you&rsquo;re buying your first home or expanding your portfolio, connect with our advisors to discover
            opportunities aligned with your goals.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-[12px] uppercase text-white">
            <a href="#contact" className="flex max-w-full items-center gap-2 rounded bg-brand px-4 py-3 sm:px-5 lg:h-[50px]">
              <Image src="/images/calendar.svg" alt="" width={13} height={13} className="h-[13px] w-[13px] shrink-0" />
              Schedule a free consultation <Image src="/images/Vector.svg" alt="" width={11} height={9} className="h-[9px] w-[11px] shrink-0 brightness-0 invert" />
            </a>
            <a href="#" className="flex max-w-full items-center gap-2 rounded bg-neutral-500 px-4 py-3 sm:px-5 lg:h-[50px]">
              <Image src="/images/phone.svg" alt="" width={16} height={16} className="h-4 w-4 shrink-0 brightness-0 invert" />
              Talk to an investment advisor
            </a>
          </div>
        </div>

        <div className="relative min-h-64 md:w-[44%]">
          <Image src="/images/faq.jpg" alt="Advisors talking with clients" fill sizes="(min-width: 768px) 44vw, 100vw" className="object-cover" />
        </div>
      </div>

   
      <div className="mx-auto max-w-[1232px] px-4">
        <div className="flex flex-col gap-6 bg-neutral-50 p-5 md:flex-row md:items-center">
          <div className="flex items-center gap-4 md:w-1/3 md:border-r md:border-neutral-200 md:pr-4">
            <Image src="/images/question-mark.svg" alt="" width={102} height={101} className="h-20 w-20 shrink-0 lg:h-[101px] lg:w-[102px]" />
            <div>
              <h3 className="font-medium lg:text-[18.9px]">Still have questions?</h3>
              <p className="mt-2 text-[12px] text-neutral-600">Explore answers to some of the most common queries from investors like you.</p>
              <a href="#" className="mt-3 inline-flex items-center gap-2 text-[12.8px] uppercase text-brand">
                View all FAQs <Image src="/images/Vector.svg" alt="" width={11} height={9} className="h-[9px] w-[11px] shrink-0" />
              </a>
            </div>
          </div>

         
          <div className="flex-1">
            {faqs.map((faq) => (
              <details key={faq.question} className="group border-b border-neutral-200 py-2 text-xs lg:text-[16px]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  {faq.question}
                  <Image src="/images/Group.svg" alt="" width={8} height={8} className="h-2 w-2 shrink-0 group-open:rotate-45" />
                </summary>
                <p className="mt-2 text-neutral-500">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
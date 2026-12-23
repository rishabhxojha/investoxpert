import ArticleCard from "./ArticleCard";

const awards = [
  {
    image: "award-1.jpg",
    tag: "Award",
    title: "Excellent Iconic Real Estate Consultancy",
    text: "Awarded at ET Now Business Conclave & Awards",
    source: "Economic Times",
  },
  {
    image: "award-2.jpg",
    tag: "Award",
    title: "Excellence in Real Estate Consultancy (2025)",
    text: "Awarded in ET Leadership Excellence Awards (North)",
    source: "Media Coverage",
  },
  {
    image: "award-3.jpg",
    tag: "Award",
    title: "Emerging Proptech Brand of the Year",
    text: "Awarded at ET Young Industry Leaders Awards 2025",
    source: "Economic Times",
  },
  {
    image: "award-4.jpg",
    tag: "Media Coverage",
    title: "Excellence in Real Estate Advisory Services (2024)",
    text: "Awarded in Times Realty & Infrastructure Conclave",
    source: "Times Realty",
    logo: "src-award-4.png",
  },
];

export default function Awards() {
  return (
   
    <section className="bg-[#eef4f7]">
      <div className="mx-auto max-w-[1152px] px-4 py-16 lg:py-20">
        <p className="text-sm uppercase text-brand lg:text-[15.6px]">Award &amp; Recognition</p>
        <h2 className="mt-2 text-2xl font-medium lg:text-[25.7px]">A Decade of Trust. A Legacy of Excellence.</h2>
        <p className="mt-2 max-w-md text-xs text-neutral-500 lg:max-w-[440px] lg:text-[11.4px] lg:leading-[17px]">
          Our achievements are a reflection of the trust of our clients, the strength of our partnerships, and our commitment to raising industry standards.
        </p>

        <div className="mt-6 grid gap-9 lg:grid-cols-2">
          {awards.map((award) => (
            <ArticleCard key={award.title} {...award} />
          ))}
        </div>

        <a href="#" className="mt-9 block rounded-md bg-brand py-2 text-center text-[11.5px] text-white">
          Click here&nbsp; To View All
        </a>
      </div>
    </section>
  );
}
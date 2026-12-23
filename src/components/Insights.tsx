import Image from "./Image";
import ArticleCard from "./ArticleCard";


const insights = [
  {
    image: "insight-1.jpg",
    title: "Regional Plan 2041: A New Era for NCR",
    text: "Featured by United News of India...",
    source: "UNI",
    logo: "media-publcation.svg",
    logoWidth: 31,
    logoHeight: 11,
  },
  {
    image: "insight-2.jpg",
    title: "What Really Determines Real Estate Returns Today",
    text: "Why infrastructure-led growth is becoming the biggest driver of long-term real estate wealth creation.",
    source: "Outlook",
    logo: "media_publcation-1.svg",
    logoWidth: 54,
    logoHeight: 8,
  },
  {
    image: "insight-3.jpg",
    title: "Jewar Airport Inaugurated | Property Prices Along Yamuna Expressway Surge Up To 500%",
    text: "Analyzing how the Jewar Airport corridor has transformed Yamuna Expressway into one of NCR’s fastest-growing investment destinations.",
    source: "News18",
    logo: "media_publcation-2.svg",
    logoWidth: 36,
    logoHeight: 12,
  },
  {
    image: "insight-4.jpg",
    title: "North Chennai’s New Momentum",
    text: "Exploring the transformation of North Chennai from an industrial hub to an emerging residential destination.",
    source: "TimesProperty",
    logo: "media_publcation-3.svg",
    logoWidth: 107,
    logoHeight: 11,
  },
];


const arrowStyle = "absolute top-1/2 hidden h-[42px] w-[42px] -translate-y-1/2 cursor-pointer xl:block";

export default function Insights() {
  return (
    <section className="mx-auto max-w-[1152px] px-4 py-16 lg:py-24">
      <p className="text-sm uppercase text-brand lg:text-[17.4px]">Market Intelligence</p>
      <h2 className="mt-2 text-2xl font-medium lg:text-[21.8px]">Insights That Move Markets</h2>
      <p className="mt-2 max-w-md text-xs text-neutral-400 lg:max-w-[460px] lg:text-[11.4px] lg:leading-[17px]">
        Stay ahead with expert perspectives, industry developments, and market analysis shaping the future of real estate.
      </p>

      <div className="relative mt-6">
       
        <div className="grid gap-9 lg:grid-cols-2">
          {insights.map((item) => (
            <ArticleCard key={item.title} tag="Market Insights" {...item} />
          ))}
        </div>

     
        <button type="button" aria-label="Previous" className={`${arrowStyle} -left-14`}>
          <Image src="/images/circle-arrow-right-2.svg" alt="" width={42} height={42} />
        </button>
        <button type="button" aria-label="Next" className={`${arrowStyle} -right-14`}>
          <Image src="/images/circle-arrow-right-1.svg" alt="" width={42} height={42} />
        </button>
      </div>
    </section>
  );
}
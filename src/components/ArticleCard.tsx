import Image from "./Image";


type ArticleCardProps = {
  image: string;
  tag: string;
  title: string;
  text: string;
  source: string;
  logo?: string; 
  logoWidth?: number;
  logoHeight?: number;
};

export default function ArticleCard({ image, tag, title, text, source, logo, logoWidth, logoHeight }: ArticleCardProps) {
  return (
    <article className="flex flex-col gap-4 rounded-lg border border-neutral-100 bg-white p-2 shadow-md sm:flex-row">
      <div className="relative aspect-[254/186] shrink-0 self-start max-sm:w-full sm:w-[46%]">
        <Image src={`/images/${image}`} alt={title} fill sizes="(min-width: 640px) 50vw, 100vw" className="rounded object-cover" />
      </div>

      <div className="flex flex-1 flex-col items-start py-2 pr-2">
        <span className="rounded bg-brand px-3 py-1 text-[10px] text-white">{tag}</span>
        <h3 className="mt-3 text-sm font-medium lg:text-[14.8px]">{title}</h3>
        <p className="mt-3 text-[10px] leading-[15px] text-neutral-500">{text}</p>

        
        <div className="mt-auto flex w-full items-center justify-between pt-3 text-[9.7px]">
          <a href="#" className="text-neutral-500">Read more...</a>
          {logo ? (
            logoWidth && logoHeight ? (
              <Image src={`/images/${logo}`} alt={source} width={logoWidth} height={logoHeight} unoptimized className="shrink-0 object-contain" />
            ) : (
              <Image src={`/images/${logo}`} alt={source} width={44} height={16} className="h-4 w-auto max-w-24 object-contain" />
            )
          ) : (
            <span className="text-[11.1px] font-semibold">{source}</span>
          )}
        </div>
      </div>
    </article>
  );
}
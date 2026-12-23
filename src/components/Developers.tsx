import Image from "./Image";


const developers = [
  { name: "Palm Olympia", file: "dev-1.png" },
  { name: "M3M", file: "dev-2.png" },
  { name: "Lodha", file: "dev-3.png" },
  { name: "DLF", file: "dev-4.png" },
  { name: "Sobha", file: "dev-5.png" },
  { name: "Omaxe", file: "dev-6.png" },
  { name: "Emaar", file: "dev-7.png" },
];

export default function Developers() {
  return (
    <section className="bg-neutral-50">
    
      <div className="mx-auto flex max-w-[1152px] flex-col items-center gap-6 px-4 py-6 lg:h-[120px] lg:flex-row lg:py-0">
        <h2 className="border-neutral-400 text-[12px] uppercase lg:w-32 lg:border-r lg:py-2">
          Our trusted developers
        </h2>

        <ul className="flex flex-1 flex-wrap items-center justify-center gap-8 lg:justify-between lg:gap-4">
          {developers.map((developer) => (
            <li key={developer.name}>
              <Image
                src={`/images/${developer.file}`}
                alt={developer.name}
                width={90}
                height={36}
                className="h-9 w-20 object-contain"
              />
            </li>
          ))}
        </ul>

        <span className="rounded-md border border-neutral-800 px-4 py-2 text-[12px] lg:flex lg:h-[42px] lg:w-[101px] lg:items-center lg:justify-center lg:p-0">&amp; 50+ More</span>
      </div>
    </section>
  );
}
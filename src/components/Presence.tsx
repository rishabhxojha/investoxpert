import Image from "./Image";


const hours = "Mon - Fri: 9:30 AM - 6:30 PM";
const phone = "+91 98800 83870";
const email = "info@investoxpert.com";


const offices = [
  { city: "Noida HQ", type: "Head Office", address: "3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida, Uttar Pradesh 201305" },
  { city: "Gurgaon", type: "Experience Centre", address: "912-915, 9th Floor, JMD Megapolis, Sohna Road, Sector 48, Gurugram, Haryana 122018" },
  { city: "Dubai", type: "Experience Centre", address: "2107, Conrad Business Towers, Next to World Trade Center Metro Station, Sheikh Zayed Road, Dubai, UAE" },
  { city: "Mumbai (Thane West)", type: "Experience Centre", address: "B-804, 8th Floor, B-Wing, Lodha Supremus, Kolshet Road, Thane (West), Mumbai, Maharashtra 400607" },
  { city: "Pune", type: "Head Office", address: "Floor 8, Office 810 & 811, Nyati Emporious, Baner, Pune, Maharashtra 411045" },
  { city: "Bangalore", type: "Head Office", address: "307, Joy Life, 1st & 2nd Floor, 3rd Block, HRBR Layout, Bengaluru, Karnataka 560043" },
  { city: "Hyderabad", type: "Head Office", address: "Manjeera Trinity Corporate, #206, JNTU-HITECH City Road, KPHB 3rd Phase, Kukatpally, Telangana 500072" },
  { city: "Kolkata", type: "Head Office", address: "Mani Casadona, Unit No. 5WS2E, 5th Floor, Plot No. IIF/04, Action Area II-F, Newtown, Kolkata, West Bengal 700156" },
];

const stats = [
  { icon: "stat-1.svg", value: "8", label: "Experience Centres", note: "Across India’s key markets" },
  { icon: "stat-2.svg", value: "200+", label: "Investment Advisors", note: "Certified real estate experts" },
  { icon: "stat-3.svg", value: "5,000+", label: "Client Meetings", note: "Successful consultations" },
  { icon: "stat-4.svg", value: "", label: "Pan India Presence", note: "Strong footprint. Local expertise. National reach." },
];

export default function Presence() {
  return (
    <section className="mx-auto max-w-[1152px] px-4 py-16">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase text-brand lg:text-[16px]">Our Presence</p>
          <h2 className="mt-1 text-xl font-medium lg:text-[20px]">Across Cities. United by Expertise.</h2>
        </div>
        <p className="max-w-md text-[12px] text-neutral-400 lg:max-w-[610px]">
          Our growing presence across India allows us to deliver local market insights and personalized support wherever your
          real estate journey takes you.
        </p>
      </div>

   
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {offices.map((office, index) => {
    
          const details = [
            { icon: "pin.svg", text: office.address },
            { icon: "clock.svg", text: hours },
            { icon: "phone.svg", text: phone },
            { icon: "mail.svg", text: email },
          ];

          return (
            <article key={office.city} className="flex flex-col overflow-hidden rounded-xl bg-white shadow-lg">
              <div className="relative aspect-[17/10]">
                <Image src={`/images/office-${index + 1}.jpg`} alt={office.city} fill sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                <span className="absolute left-2 top-2 rounded bg-brand px-3 py-1 text-[10px] text-white lg:text-[11.5px]">{office.type}</span>
              </div>

              <div className="flex flex-1 flex-col p-3">
                <h3 className="text-sm font-medium lg:text-[17.7px]">{office.city}</h3>

                <ul className="mt-3 space-y-2 text-[8.9px] text-neutral-500">
                  {details.map((detail) => (
                    <li key={detail.icon} className="flex items-center gap-2">
                      <Image src={`/images/${detail.icon}`} alt="" width={12} height={12} className="h-3 w-3 shrink-0 object-contain" />
                      <span className="flex-1">{detail.text}</span>
                    </li>
                  ))}
                </ul>

               
                <div className="mt-auto flex gap-2 pt-3 text-center text-[8.9px]">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 items-center justify-center gap-1 rounded border border-neutral-200 py-2"
                  >
                    View On Maps <Image src="/images/pin.svg" alt="" width={8} height={12} className="h-3 w-2 shrink-0" />
                  </a>
                  <a href={`mailto:${email}`} className="flex-1 rounded bg-brand py-2 text-white">
                    Book Appointment
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Stats bar */}
      <ul className="mt-4 grid gap-6 rounded-xl bg-linear-to-r from-[#2a0610] via-[#7d102c] to-[#2a0610] p-6 text-white sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {stats.map((stat) => (
          <li key={stat.label} className="flex items-center gap-4 lg:border-r lg:border-white/40 lg:px-6 lg:last:border-r-0">
            <Image src={`/images/${stat.icon}`} alt="" width={48} height={48} className="h-12 w-12 shrink-0 object-contain" />
            <div>
              {stat.value && <p className="text-xl lg:text-[29.2px] lg:leading-[30px]">{stat.value}</p>}
              <p className="text-xs lg:text-[13.2px]">{stat.label}</p>
              <p className="text-[10.7px] text-white/70">{stat.note}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
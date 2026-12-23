import Image from "./Image";

const columns = [
  { title: "Contact Us", links: ["Home", "Careers", "About Us", "Contact Us"] },
  { title: "Resources", links: ["Privacy Policy", "Blog"] },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-16 text-sm sm:grid-cols-2 lg:grid-cols-[1.3fr_1.3fr_1fr_1fr] lg:px-5 lg:text-[16px]">
        <div>
          <Image src="/images/logo.png" alt="InvestoXpert" width={150} height={60} className="h-12 w-auto lg:h-[59px]" />
          <p className="mt-4 max-w-xs leading-relaxed lg:max-w-[334px] lg:leading-6">
            InvestoXpert is one of the fastest growing companies in real estate arena offering comprehensive real estate
            solutions to fulfill myriad requirements of customers.
          </p>
        </div>

        <address className="space-y-4 not-italic">
          <h3 className="text-sm font-semibold lg:text-[18px]">Contact Us</h3>
          <p className="max-w-60 lg:max-w-[304px]">C-67,2nd Floor, Sector 63, Noida, Uttar Pradesh 201301(U.P)</p>
          <p>CALL US: <a href="tel:+919880083870">9880083870</a></p>
          <p>MAIL US: <a href="mailto:info@investoxpert.com">info@investoxpert.com</a></p>
        </address>

        {columns.map((column) => (
          <nav key={column.title}>
            <h3 className="text-sm font-semibold lg:text-[18px]">{column.title}</h3>
            <ul className="mt-4 space-y-3 lg:space-y-5">
              {column.links.map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-brand">{link}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}

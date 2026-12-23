import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Footer from "@/components/Footer";
import "./globals.css";

// Poppins font poore website par lagega
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "InvestoXpert | India's Real Estate Partner",
  description: "Find your property with InvestoXpert",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        {children}
        {/* Footer layout mein hai, taaki har page par dikhe */}
        <Footer />
      </body>
    </html>
  );
}
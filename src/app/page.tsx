import Awards from "@/components/Awards";
import ConnectCta from "@/components/ConnectCta";
import Consultation from "@/components/Consultation";
import Developers from "@/components/Developers";
import DreamHome from "@/components/DreamHome";
import Faq from "@/components/Faq";
import FeaturedProjects from "@/components/FeaturedProjects";
import Hero from "@/components/Hero";
import Insights from "@/components/Insights";
import Markets from "@/components/Markets";
import PastEvents from "@/components/PastEvents";
import Presence from "@/components/Presence";
import Testimonials from "@/components/Testimonials";
import Values from "@/components/Values";
import WhyUs from "@/components/WhyUs";

// Ye Server Component hai. Saare sections yahan ek-ek karke aayenge.
export default function Home() {
  return (
    <main>
      <Hero />
      <Developers />
      <FeaturedProjects />
      <Markets />
      <Insights />
      <Awards />
      <Consultation />
      <WhyUs />
      <Presence />
      <Testimonials />
      <PastEvents />
      <DreamHome />
      <Values />
      <ConnectCta />
      <Faq />
    </main>
  );
}
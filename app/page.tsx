import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Hero } from "./_sections/hero";
import { Manifesto } from "./_sections/manifesto";
import { HowItWorks } from "./_sections/how-it-works";
import { Demo } from "./_sections/demo";
import { Partners } from "./_sections/partners";
import { Pricing } from "./_sections/pricing";
import { Faq } from "./_sections/faq";
import { FinalCta } from "./_sections/final-cta";

export default function HomePage() {
  return (
    <main className="relative overflow-x-clip">
      <Nav />
      <Hero />
      <Manifesto />
      <HowItWorks />
      <Demo />
      <Partners />
      <Pricing />
      <Faq />
      <FinalCta />
      <Footer />
    </main>
  );
}

import { Faq } from "@/components/site/faq";
import { Hero } from "@/components/site/hero";
import { Nav } from "@/components/site/nav";
import { Features, FinalCta, Footer, HowItWorks, OpenSource, Privacy } from "@/components/site/sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Privacy />
        <Features />
        <HowItWorks />
        <OpenSource />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

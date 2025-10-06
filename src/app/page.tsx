import Hero from "@/pages/hero";
import PartnerLogos from "@/pages/partner-logos";
import Support from "@/pages/support";
import Services from "@/pages/services";
import Pricing from "@/pages/pricing";
import Expert from "@/pages/expert";
import Technology from "@/pages/technology";
import Portfolio from "@/pages/portfolio";
import WorkModels from "@/pages/work-models";
import Testimonials from "@/pages/testimonials";
import FAQ from "@/pages/FaQ";
import CTA from "@/pages/CTA";
import Footer from "@/components/footer";

export default function Index() {
  return (
    <div className="min-h-screen bg-[#FDFDFD]">
      <Hero />
      <PartnerLogos />
      <Support />
      <Services />
      <Pricing />
      <Expert />
      <Technology />
      <Portfolio />
      <WorkModels />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}
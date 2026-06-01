import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { CaseStudies } from "@/components/site/case-studies";
import { ContactCta } from "@/components/site/contact-cta";
import { Faq } from "@/components/site/faq";
import { Hero } from "@/components/site/hero";
import { Pricing } from "@/components/site/pricing";
import { Process } from "@/components/site/process";
import { RealityCheck } from "@/components/site/reality-check";
import { Services } from "@/components/site/services";
import { SuitableClients } from "@/components/site/suitable-clients";
import { TrustSignals } from "@/components/site/trust-signals";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <TrustSignals />
        <Services />
        <RealityCheck />
        <SuitableClients />
        <CaseStudies />
        <Process />
        <Pricing />
        <Faq />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  );
}

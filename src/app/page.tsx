import LRSTUDIO from "@/components/Feturead/LrStudio";
import TenddraAIParticles from "@/components/ui/tendrra-perticel";

import FeaturesSectionDemo from "../components/Feturead/feature";
import { GridRow } from "../components/Feturead/grid-row";
import CTASection from "../components/Hero/cta-sec";
import { Hero } from "../components/Hero/hero";
import { FloatingNav } from "../components/ui/floating-navbar";
import { navItems } from "../lib/constants";
import { Showcase } from "@/components/Hero/gellary-section";
import { HeroContact } from "@/components/Hero/hero-contact";



export default async function page() {
  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">
      <FloatingNav navItems={navItems} />
      <Hero />
      <GridRow />
      <Showcase />
      <FeaturesSectionDemo />
      <LRSTUDIO />
      <HeroContact />
      <TenddraAIParticles />

      <CTASection />
    </main>
  )
}
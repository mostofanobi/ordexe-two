import BottomDock from "@/components/layout/bottom-dock";
import Footer from "@/components/layout/footer";
import CtaSection from "@/components/sections/cta-section";
import PlansCompareSection from "@/components/sections/plans-compare-section";
import PricingSection from "@/components/sections/pricing-section";
import React from "react";

const PricingPage = () => {
  return (
    <>
      <main className="relative z-10 bg-white shadow-[0_28px_70px_-24px_rgba(15,23,42,0.16)] lg:rounded-b-[48px] pt-16">
        <PricingSection />
        <PlansCompareSection />
        <CtaSection />
      </main>
      <Footer />
      <BottomDock />
    </>
  );
};

export default PricingPage;

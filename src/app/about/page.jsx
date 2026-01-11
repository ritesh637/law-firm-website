import AboutHero from "@/components/about/AboutHero";
import FirmOverview from "@/components/about/FirmOverview";
import ValuesSection from "@/components/about/ValuesSection";
import ExperienceStats from "@/components/about/ExperienceStats";
import CTASection from "@/components/about/CTASection";

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <FirmOverview />
      <ValuesSection />
      <ExperienceStats />
      <CTASection />
    </>
  );
}

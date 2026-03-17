import { HeroSection } from "@/components/sections/hero";
import { QuickInfo } from "@/components/sections/quick-info";
import { WelcomeSection } from "@/components/sections/welcome";
import { FeaturedServices } from "@/components/sections/featured-services";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { DoctorsSection } from "@/components/sections/doctors";
import { ProcessSection } from "@/components/sections/process";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { CTASection } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <HeroSection />
      <QuickInfo />
      <WelcomeSection />
      <FeaturedServices />
      <WhyChooseUs />
      <DoctorsSection />
      <ProcessSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}

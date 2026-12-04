import type { WhyChooseUsPage } from "@/lib/api/why-choose-us";
import { AboutHeroSection } from "@/components/Aboutpage/our-story";
import { WhyTravelSection, } from "@/components/Homepage/why-travel-section"; 
import { TestimonialsSection, } from "@/components/Homepage/testimonials-section";


interface WhyChooseUsTemplateProps {
  page?: WhyChooseUsPage;
}

export default function WhyChooseUsTemplate({ page }: WhyChooseUsTemplateProps) {
  return (
    <>
      <AboutHeroSection hero={page?.hero} />
      <WhyTravelSection whyTravel={page?.reasons} />
      <TestimonialsSection testimonials={page?.testimonials} />
    </>
  );
}
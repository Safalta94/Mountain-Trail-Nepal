import { TestimonialsSection } from "@/components/Homepage/testimonials-section";
import { ServiceHeroSection } from "@/components/Single-Service/service-hero-section";
import { ServiceIntroSection } from "@/components/Single-Service/service-intro-section";
import { getHomepageData } from "@/lib/api/homepage";
import type { Service } from "@/lib/api/service";

interface ServiceDetailTemplateProps {
  service: Service;
}

export default async function ServiceDetailTemplate({
  service,
}: ServiceDetailTemplateProps) {
  const homepage = await getHomepageData();
  const { hero, intro } = service;

  return (
    <>
      {hero ? <ServiceHeroSection hero={hero} /> : null}
      {intro ? <ServiceIntroSection intro={intro} /> : null}
      <TestimonialsSection testimonials={homepage?.testimonials} />
    </>
  );
}
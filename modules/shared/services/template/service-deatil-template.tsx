import { TestimonialsSection } from "@/components/Homepage/testimonials-section";
import { getHomepageData } from "@/lib/api/homepage";
import type { Service } from "@/lib/api/service";

interface ServiceDetailTemplateProps {
  service: Service;
}

export default async function ServiceDetailTemplate({
  service,
}: ServiceDetailTemplateProps) {
  const homepage = await getHomepageData();
  const { hero, intro, trips, guides } = service;

  return (
    <>

      <TestimonialsSection testimonials={homepage?.testimonials} />
    </>
  );
}
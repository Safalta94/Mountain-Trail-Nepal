import { FaqHero } from "@/components/Faq/faq-hero";
import type { FaqPage } from "@/lib/api/faq";

interface FaqTemplateProps {
  faq: FaqPage;
}

export default async function FaqTemplate({ faq }: FaqTemplateProps) {
  return (
    <>
      <FaqHero title={faq.title} items={faq.items} />
      {/* Next: <SiteFooter /> if it isn't in the layout */}
    </>
  );
}
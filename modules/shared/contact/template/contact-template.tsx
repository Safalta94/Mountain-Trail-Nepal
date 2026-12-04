import { ContactHero } from "@/components/Contactpage/contact-hero";
import { FaqHero } from "@/components/Faq/faq-hero";
import type { ContactPage } from "@/lib/api/contact";
import type { FaqPage } from "@/lib/api/faq";

interface ContactTemplateProps {
  contact: ContactPage;
  faq: FaqPage | null;
}

export default async function ContactTemplate({
  contact,
  faq,
}: ContactTemplateProps) {
  return (
    <>
      <ContactHero hero={contact.hero} />
    </>
  );
}
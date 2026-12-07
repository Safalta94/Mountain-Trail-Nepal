import { ContactHeroSection } from "@/components/Contactpage/contact-hero";
import type { ContactPage } from "@/lib/api/contact";

interface ContactTemplateProps {
  contact: ContactPage | null;
}

export default function ContactTemplate({ contact }: ContactTemplateProps) {
  return <ContactHeroSection hero={contact?.hero} />;
}
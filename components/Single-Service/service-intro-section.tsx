import Image from "next/image";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { ServiceIntro } from "@/lib/api/service";

interface ServiceIntroSectionProps {
  intro: ServiceIntro;
}

export function ServiceIntroSection({ intro }: ServiceIntroSectionProps) {
  return (
    <Section id="intro" className="service-intro__section">
      <div className="service-intro__inner">
        <Reveal className="service-intro__image">
          <Image
            src={intro.image}
            alt={intro.image_alt}
            fill
            sizes="(min-width: 1024px) 600px, 100vw"
          />
        </Reveal>

        <div className="service-intro__text">
          <SectionHeading
            align="left"
            title={intro.title}
            className="mb-0 md:mb-0!"
          />
          <Reveal delay={150} className="service-intro__body">
            {intro.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
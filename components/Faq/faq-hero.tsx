"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import type { FaqItem } from "@/lib/api/faq";

interface FaqHeroProps {
  title: string;
  items: FaqItem[];
}

export function FaqHero({ title, items }: FaqHeroProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="faq-page__section">
      <div className="faq-page__pattern">
        <Image
          src="/images/services/hero-pattern.svg"
          alt=""
          aria-hidden="true"
          width={342}
          height={342}
        />
      </div>

      <div className="container">
        <div className="faq-page__inner">
          <Reveal>
            <h1 className="faq-page__title">{title}</h1>
          </Reveal>

          <Reveal>
            <div className="faq__list faq-page__list">
              {items.map((item, index) => {
                const isOpen = openIndex === index;
                const triggerId = `faq-trigger-${index}`;
                const panelId = `faq-panel-${index}`;

                return (
                  <div key={index} className="faq__item">
                    <h2 className="faq__heading">
                      <button
                        type="button"
                        id={triggerId}
                        className="faq__trigger"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                      >
                        <span className="faq__question">{item.question}</span>
                        <span className="faq__chevron" data-open={isOpen}>
                          <Image
                            src="/images/itinerary/chevron.svg"
                            alt=""
                            aria-hidden="true"
                            width={9}
                            height={5}
                            className="faq__chevron-icon"
                          />
                        </span>
                      </button>
                    </h2>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="faq__panel"
                      data-open={isOpen}
                      inert={!isOpen}
                    >
                      <div className="faq__panel-inner">
                        <p className="faq__answer">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
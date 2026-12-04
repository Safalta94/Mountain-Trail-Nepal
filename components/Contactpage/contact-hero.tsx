"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import type {
  ContactFormField,
  ContactHero as ContactHeroData,
} from "@/lib/api/contact";

function ArrowRight() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M2 8h12m0 0L9 3m5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Clock() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="6" cy="6" r="5.25" stroke="currentColor" strokeWidth="1" />
      <path
        d="M6 3v3.2l2 1.2"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Triangle() {
  return (
    <svg
      aria-hidden="true"
      width="10"
      height="6"
      viewBox="0 0 10 6"
      fill="currentColor"
      className="contact-form__caret"
    >
      <path d="M0 0h10L5 6z" />
    </svg>
  );
}

function Field({ field }: { field: ContactFormField }) {
  const id = `contact-${field.name}`;
  const cls = "contact-form__control";

  return (
    <div
      className={`contact-form__field ${
        field.half ? "contact-form__field--half" : ""
      }`}
    >
      <label htmlFor={id} className="contact-form__label">
        {field.label}
      </label>

      {field.type === "textarea" ? (
        <textarea
          id={id}
          name={field.name}
          required={field.required}
          placeholder={field.placeholder}
          className={`${cls} contact-form__textarea`}
        />
      ) : field.type === "select" ? (
        <div className="contact-form__select">
          <select
            id={id}
            name={field.name}
            required={field.required}
            defaultValue={field.options?.[0]?.value}
            className={cls}
          >
            {field.options?.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <Triangle />
        </div>
      ) : field.type === "date" ? (
        <div className="contact-form__select">
          <Image
            src="/images/contact/calendar.svg"
            alt=""
            aria-hidden="true"
            width={20}
            height={20}
            className="contact-form__date-icon"
          />
          <input
            id={id}
            name={field.name}
            type="date"
            required={field.required}
            className={`${cls} contact-form__date`}
          />
          <Triangle />
        </div>
      ) : (
        <input
          id={id}
          name={field.name}
          type={field.type}
          required={field.required}
          placeholder={field.placeholder}
          className={cls}
        />
      )}
    </div>
  );
}

interface ContactHeroProps {
  hero: ContactHeroData;
}

export function ContactHero({ hero }: ContactHeroProps) {
  const [sent, setSent] = useState(false);
  const lines = Array.isArray(hero.title) ? hero.title : [hero.title];

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: POST new FormData(e.currentTarget) to the enquiry endpoint
    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <section id="contact" className="contact-hero__section">
      <div className="contact-hero__pattern">
        <Image
          src="/images/services/hero-pattern.svg"
          alt=""
          aria-hidden="true"
          width={342}
          height={342}
        />
      </div>

      <div className="container">
        <div className="contact-hero__inner">
          <div className="contact-hero__left">
            <Reveal className="contact-hero__intro">
              <p className="contact-hero__eyebrow">{hero.eyebrow}</p>
              <h1 className="contact-hero__title">
                {lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h1>
            </Reveal>

            <Reveal delay={150}>
              <ul className="contact-hero__list">
                {hero.details.map((d) => {
                  const content = (
                    <>
                      <Image
                        src={`/images/contact/${d.type}.svg`}
                        alt=""
                        aria-hidden="true"
                        width={20}
                        height={20}
                        className="contact-hero__icon"
                      />
                      <span className="contact-hero__detail-text">
                        <span className="contact-hero__detail-label">
                          {d.label}
                        </span>
                        <span className="contact-hero__detail-value">
                          {d.value}
                        </span>
                      </span>
                    </>
                  );

                  return (
                    <li key={d.type}>
                      {d.href ? (
                        <a href={d.href} className="contact-hero__detail">
                          {content}
                        </a>
                      ) : (
                        <div className="contact-hero__detail">{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>

          <Reveal className="contact-form__card" delay={150}>
            <h2 className="contact-form__title">{hero.form.title}</h2>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form__grid">
                {hero.form.fields.map((field) => (
                  <Field key={field.name} field={field} />
                ))}
              </div>

              <div className="contact-form__footer">
                <button type="submit" className="contact-form__submit">
                  <span>{hero.form.submit_label}</span>
                  <ArrowRight />
                </button>

                <p className="contact-form__note" role="status">
                  {sent ? (
                    hero.form.success_message
                  ) : (
                    <>
                      <Clock />
                      <span>{hero.form.note}</span>
                    </>
                  )}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
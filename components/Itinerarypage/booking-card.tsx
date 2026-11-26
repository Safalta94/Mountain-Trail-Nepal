"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";

export interface TravelerOption {
  value: number;
  label: string;
  total: number;
}

export interface BookingGuide {
  name: string;
  role: string;
  avatar: string;
}

export interface BookingCardData {
  priceLabel: string;
  price: number;
  priceUnit: string;
  travelersLabel: string;
  travelerOptions: TravelerOption[];
  totalLabel: string;
  totalNote: string;
  currency: string;
  reserve: { label: string; href: string };
  inquire: { label: string; href: string };
  whyTitle: string;
  whyItems: { label: string; icon: string }[];
  custom: {
    title: string;
    phone: string;
    phoneHref: string;
    guide: BookingGuide;
  };
}

const FALLBACK_BOOKING: BookingCardData = {
  priceLabel: "Starting from",
  price: 290,
  priceUnit: "USD / Person",
  travelersLabel: "Number of Travelers",
  travelerOptions: [
    { value: 1, label: "1 pax- USD 1552", total: 290 },
    { value: 2, label: "2 pax- USD 1552", total: 580 },
    { value: 3, label: "3 pax- USD 1552", total: 870 },
    { value: 4, label: "4 pax- USD 1552", total: 1160 },
  ],
  totalLabel: "Estimated Trip Total",
  totalNote: "Inclusive of ACAP permits & taxes",
  currency: "USD",
  reserve: { label: "Reserve Retreat Space", href: "#reserve" },
  inquire: { label: "Inquire Trail Guide", href: "#inquire" },
  whyTitle: "Why Travel With Us?",
  whyItems: [
    { label: "Expert local guides", icon: "/images/booking/guides.svg" },
    { label: "Safe and secure journeys", icon: "/images/booking/safe.svg" },
    { label: "Trips made for you", icon: "/images/booking/tailored.svg" },
    {
      label: "Support throughout your journey",
      icon: "/images/booking/support.svg",
    },
  ],
  custom: {
    title: "Need custom dates?",
    phone: "+977 1 4700000",
    phoneHref: "tel:+97714700000",
    guide: {
      name: "Acharya Pasang Gurung",
      role: "Lead Mindfulness & Sound Master",
      avatar: "/images/booking/guide.jpg",
    },
  },
};

interface BookingCardProps {
  data?: BookingCardData;
}

export function BookingCard({ data = FALLBACK_BOOKING }: BookingCardProps) {
  const [selected, setSelected] = useState(data.travelerOptions[0]?.value ?? 1);

  const option = data.travelerOptions.find((o) => o.value === selected);
  const total = option?.total ?? data.price * selected;

  return (
    <aside id="booking" className="booking__wrap">
      <Reveal className="booking__card">
        <div className="booking__main">
          {/* Price */}
          <div className="booking__price">
            <p className="booking__eyebrow">{data.priceLabel}</p>
            <p className="booking__amount">
              <span className="booking__amount-value">${data.price}</span>
              <span className="booking__eyebrow">{data.priceUnit}</span>
            </p>
          </div>

          <div className="booking__contents">
            {/* Travelers select */}
            <div className="booking__field">
              <label htmlFor="booking-travelers" className="booking__label">
                {data.travelersLabel}
              </label>
              <div className="booking__select">
                <select
                  id="booking-travelers"
                  value={selected}
                  onChange={(e) => setSelected(Number(e.target.value))}
                >
                  {data.travelerOptions.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <svg
                  aria-hidden="true"
                  width="12"
                  height="8"
                  viewBox="0 0 12 8"
                  fill="currentColor"
                >
                  <path d="M0 0h12L6 8z" />
                </svg>
              </div>
            </div>

            {/* Estimated total */}
            <div className="booking__total" aria-live="polite">
              <div className="booking__total-text">
                <p className="booking__eyebrow">{data.totalLabel}</p>
                <p className="booking__note">{data.totalNote}</p>
              </div>
              <div className="booking__total-price">
                <p className="booking__total-value">
                  ${total.toLocaleString("en-US")}
                </p>
                <p className="booking__eyebrow">{data.currency}</p>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="booking__actions">
            <a
              href={data.reserve.href}
              className="booking__btn booking__btn--primary btn-fx"
            >
              <Image
                src="/images/booking/reserve.svg"
                alt=""
                aria-hidden="true"
                width={24}
                height={24}
              />
              <span>{data.reserve.label}</span>
            </a>
            <a
              href={data.inquire.href}
              className="booking__btn booking__btn--secondary btn-fx"
            >
              <Image
                src="/images/booking/inquire.svg"
                alt=""
                aria-hidden="true"
                width={24}
                height={24}
              />
              <span>{data.inquire.label}</span>
            </a>
          </div>
        </div>

        <hr className="booking__divider" />

        {/* Why travel with us */}
        <div className="booking__why">
          <h3>{data.whyTitle}</h3>
          <ul>
            {data.whyItems.map((item) => (
              <li key={item.label}>
                <Image
                  src={item.icon}
                  alt=""
                  aria-hidden="true"
                  width={18}
                  height={18}
                />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* Custom dates */}
      <Reveal className="booking__custom">
        <div className="booking__custom-text">
          <h3>{data.custom.title}</h3>
          <a href={data.custom.phoneHref}>{data.custom.phone}</a>
        </div>

        <div className="booking__guide">
          <div className="booking__guide-avatar">
            <Image
              src={data.custom.guide.avatar}
              alt={data.custom.guide.name}
              fill
              sizes="44px"
            />
          </div>
          <div className="booking__guide-text">
            <p>{data.custom.guide.name}</p>
            <p>{data.custom.guide.role}</p>
          </div>
        </div>
      </Reveal>
    </aside>
  );
}
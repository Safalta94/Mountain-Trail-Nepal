import { API_ENDPOINTS } from "./endpoints";

export type ItineraryCta = {
  label: string;
  href: string;
};

export type ItineraryHero = {
  back: ItineraryCta;
  eyebrow: string;
  /** A string wraps naturally; an array forces one line per item */
  title: string | string[];
  description: string;
  /** Up to 3: one large (left) + two tall (right) */
  images: {
    src: string;
    alt: string;
  }[];
  download_href?: string | null;
};

export type ItineraryTripFacts = {
  tag: string;
  items: {
    label: string;
    value: string;
    icon: string;
  }[];
};

export type ItineraryBooking = {
  priceLabel: string;
  price: number;
  priceUnit: string;
  travelersLabel: string;
  travelerOptions: {
    value: number;
    label: string;
    total: number;
  }[];
  totalLabel: string;
  totalNote: string;
  currency: string;
  reserve: ItineraryCta;
  inquire: ItineraryCta;
  whyTitle: string;
  whyItems: {
    label: string;
    icon: string;
  }[];
  custom: {
    title: string;
    phone: string;
    phoneHref: string;
    guide: {
      name: string;
      role: string;
      avatar: string;
    };
  };
};

export type Itinerary = {
  slug: string;
  title: string;
  image: string;
  hero?: ItineraryHero;
  tripFacts?: ItineraryTripFacts;
  booking?: ItineraryBooking;
};

const USE_MOCK_DATA = true;

const MOCK_ITINERARIES: Itinerary[] = [
  {
    slug: "day-hikes-nature-walks",
    title: "Day Hikes & Nature Walks",
    image: "/images/experiences/day-hikes.jpg",
  },
  {
    slug: "nature-cultural-experiences",
    title: "Nature & Cultural Experiences",
    image: "/images/experiences/cultural.jpg",
  },
  {
    slug: "wellness-treks-journeys",
    title: "Wellness Treks & Journeys",
    image: "/images/experiences/wellness-treks.jpg",
  },
  {
    slug: "weekend-wellness-retreats",
    title: "Weekend Wellness Retreats",
    image: "/images/experiences/weekend-retreats.jpg",
  },
  {
    slug: "ayurveda-sound-healing",
    title: "Ayurveda & Sound Healing",
    image: "/images/experiences/sound-healing.jpg",
  },
  {
    slug: "yoga-meditation-spirituality",
    title: "Yoga, Meditation & Spirituality",
    image: "/images/itinerary/hero-1.jpg",
    hero: {
      back: { label: "Back", href: "/experiences" },
      eyebrow: "Yoga, Meditation & Spirituality,",
      title: "2 Nights 3 days yoga & meditation retreat in ghandruk",
      description:
        "Want to reconnect with yourself in the Himalayas? Experience a 3-day mindful sanctuary high in the Annapurna foothills with ancient stone alleys, sunrise pranayama, singing bowl resonance, and warm Gurung hospitality.",
      images: [
        {
          src: "/images/itinerary/hero-1.jpg",
          alt: "Man meditating with the Annapurna range behind him",
        },
        {
          src: "/images/itinerary/hero-2.jpg",
          alt: "Woman meditating on a log overlooking the foothills",
        },
        {
          src: "/images/itinerary/hero-3.jpg",
          alt: "Woman practicing yoga in a green park",
        },
      ],
      download_href: null,
    },
    tripFacts: {
      tag: "Trip Facts",
      items: [
        {
          label: "Duration",
          value: "3D / 2N",
          icon: "/images/trip-facts/duration.svg",
        },
        {
          label: "Route",
          value: "Pokhara • Ghandruk",
          icon: "/images/trip-facts/route.svg",
        },
        {
          label: "Activity",
          value: "Yoga & Meditation",
          icon: "/images/trip-facts/activity.svg",
        },
        {
          label: "Accommodations",
          value: "Gurung Homestay",
          icon: "/images/trip-facts/accommodations.svg",
        },
        {
          label: "Meals",
          value: "All Meals (B, L, D)",
          icon: "/images/trip-facts/meals.svg",
        },
        {
          label: "Difficulty",
          value: "Easy Grade",
          icon: "/images/trip-facts/difficulty.svg",
        },
      ],
    },
    booking: {
      priceLabel: "Starting from",
      price: 290,
      priceUnit: "USD / Person",
      travelersLabel: "Number of Travelers",
      travelerOptions: [
        { value: 1, label: "1 pax - USD 290", total: 290 },
        { value: 2, label: "2 pax - USD 580", total: 580 },
        { value: 3, label: "3 pax - USD 870", total: 870 },
        { value: 4, label: "4 pax - USD 1,160", total: 1160 },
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
    },
  },
];

export async function getItineraryBySlug(
  slug: string,
): Promise<Itinerary | null> {
  if (USE_MOCK_DATA) {
    return MOCK_ITINERARIES.find((item) => item.slug === slug) ?? null;
  }

  try {
    const response = await fetch(`${API_ENDPOINTS.itinerary}/${slug}`, {
      cache: "no-store",
    });

    if (!response.ok) return null;

    const payload = (await response.json()) as {
      success: boolean;
      data: Itinerary;
    };

    return payload.success ? payload.data : null;
  } catch {
    return null;
  }
}

export async function getAllItinerarySlugs(): Promise<string[]> {
  if (USE_MOCK_DATA) {
    return MOCK_ITINERARIES.map((item) => item.slug);
  }

  try {
    const response = await fetch(API_ENDPOINTS.itinerary, {
      cache: "no-store",
    });

    if (!response.ok) return [];

    const payload = (await response.json()) as {
      success: boolean;
      data: Pick<Itinerary, "slug">[];
    };

    return payload.success ? payload.data.map((item) => item.slug) : [];
  } catch {
    return [];
  }
}
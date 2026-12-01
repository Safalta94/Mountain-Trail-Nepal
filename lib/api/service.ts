import type {
  HomepageCta,
  HomepageJourneys,
  HomepageTestimonials,
} from "./homepage";

export type Service = {
  slug: string;
  title: string;
  image: string;
  hero?: {
    title: string | string[];
    description?: string;
    cta: HomepageCta;
    image: string;
    image_alt: string;
  };
  intro?: {
    title: string;
    paragraphs: string[];
    image: string;
    image_alt: string;
  };
  // "Spiritual retreats & mindful expeditions" trip grid
  trips?: HomepageJourneys;
  guides?: {
    title: string;
    items: { name: string; role: string; image: string }[];
  };
  // Same shape and component as the homepage TestimonialsSection
  testimonials?: HomepageTestimonials;
};

export type ServiceHero = NonNullable<Service["hero"]>;
export type ServiceIntro = NonNullable<Service["intro"]>;

const USE_MOCK_DATA = true;

const MOCK_SERVICES: Service[] = [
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
    slug: "yoga-meditation-spirituality",
    title: "Yoga, Meditation & Spirituality",
    image: "/images/experiences/yoga.jpg",
    hero: {
      title: ["Yoga, meditation", "& spirituality"],
      description:
        "Want to reconnect with yourself in the Himalayas? Experience a 3-day mindful sanctuary high in the Annapurna foothills with ancient stone alleys, sunrise pranayama, singing bowl resonance, and warm Gurung hospitality.",
      cta: { label: "Explore All Experiences", href: "#trips" },
      image: "/images/services/yoga-hero.jpg",
      image_alt: "Woman meditating in a peaceful mountain setting",
    },
    intro: {
      title: "The sacred geography of renewal",
      paragraphs: [
        "For millennia, sages, rishis, and Buddhist masters retreated into the high folds of the Himalayas. The physical mass of these ancient tectonic giants alters the nervous system: air saturated with pristine negative ions, skies unfiltered by city luminescence, and an acoustic silence so total you hear your own heartbeat settle into equilibrium.",
        "At Mountain Trail Nepal, spirituality is neither an aesthetic trend nor a rigid dogma. It is an intentional homecoming. We convene at the literal meeting point of Vedic science and Tibetan Vajrayana traditions, walking trails where every ridge carries prayer flags whispering compassion into the mountain wind.",
      ],
      image: "/images/itinerary/hero-1.jpg",
      image_alt: "Meditating with the Annapurna range behind",
    },
    trips: {
      eyebrow: "",
      title: ["Spiritual retreats", "& mindful expeditions"],
      description: "",
      items: [
        {
          title: "2 Nights 3 Days Yoga & Meditation Retreat in Ghandruk",
          image: "/images/itinerary/hero-1.jpg",
          duration: "3 Days",
          level: "Mindful",
          level_icon: "/images/mindful.svg",
          href: "/yoga-meditation-retreat-ghandruk",
        },
        {
          title: "Kathmandu Himalayan Yoga & Sound Retreat",
          image: "/images/journeys/kathmandu.jpg",
          duration: "8 Days",
          level: "Meditation",
          level_icon: "/images/meditation.svg",
          href: "/experiences/kathmandu-yoga-sound-retreat",
        },
        {
          title: "Pokhara Serenity Wellness Escape",
          image: "/images/journeys/pokhara.jpg",
          duration: "4 Days",
          level: "Mindful",
          level_icon: "/images/mindful.svg",
          href: "/experiences/pokhara-wellness-escape",
        },
      ],
    },
    guides: {
      title: "Meet your yoga guides",
      items: [
        {
          name: "Acharya Pasang Gurung",
          role: "Lead Mindfulness & Sound Master",
          image: "/images/booking/guide.jpg",
        },
      ],
    },
    // Copy the same mock object you use on the homepage here
    testimonials: {
      eyebrow: "Testimonials",
      title: ["What our travellers", "say about us"],
      description: "",
      items: [
        {
          quote: "Replace with a real testimonial.",
          rating: 5,
          name: "Traveller Name",
          location: "Country",
          avatar: "/images/testimonials/avatar-1.jpg",
        },
      ],
    },
  },
  {
    slug: "ayurveda-sound-healing",
    title: "Ayurveda & Sound Healing",
    image: "/images/experiences/sound-healing.jpg",
  },
];

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  if (USE_MOCK_DATA) {
    return MOCK_SERVICES.find((item) => item.slug === slug) ?? null;
  }
  // TODO: fetch from the WP API when the endpoint exists
  return null;
}

export async function getAllServiceSlugs(): Promise<string[]> {
  if (USE_MOCK_DATA) {
    return MOCK_SERVICES.map((item) => item.slug);
  }
  return [];
}
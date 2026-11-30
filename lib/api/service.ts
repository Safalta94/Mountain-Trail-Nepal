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
      cta: { label: "Explore Retreats", href: "#trips" },
      image: "/images/experiences/yoga.jpg",
      image_alt: "Woman meditating in a peaceful mountain setting",
    },
    intro: {
      title: "The serene topography of renewal",
      paragraphs: [
        "Find space to slow down through yoga practices, meditation, and meaningful spiritual experiences in the Himalayas.",
        "Replace with the real intro paragraph from the API.",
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
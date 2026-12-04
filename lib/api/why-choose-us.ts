import type { AboutHero } from "@/lib/api/about";
import type {
  HomepageWhyTravel,
  HomepageTestimonials,
} from "@/lib/api/homepage";

export type WhyChooseUsPage = {
  hero: AboutHero;
  reasons: HomepageWhyTravel;
  testimonials: HomepageTestimonials;
};

const USE_MOCK_DATA = true;

const TESTIMONIAL_QUOTE =
  "The hiking experience was incredible! Beautiful mountain views, friendly local guides, and a perfectly organized journey. It was exactly the peaceful escape I needed.";

const mockWhyChooseUs: WhyChooseUsPage = {
  hero: {
    title: ["More than a journey,", "it’s a way to reconnect"],
    description:
      "Mountain Trail brings together wellness, nature, culture, and adventure to create meaningful experiences in the heart of Nepal.",
    cta: { label: "Explore All Experiences", href: "/#experiences" },
    image: "/images/blog/blog-hero.jpg",
    image_alt: "Hiker walking along a pine forest trail",
  },
  reasons: {
    eyebrow: "Why travel with us",
    title: ["Meaningful experiences,", "guided by local knowledge"],
    description:
      "We believe the best journeys go beyond beautiful destinations. They connect you with nature, local communities, and experiences that stay with you.",
    items: [
      {
        title: "Local Expertise",
        description:
          "Explore Nepal with knowledgeable local guides who understand the trails and culture.",
        icon: "/images/why/local-expertise.svg",
      },
      {
        title: "Personalized Journeys",
        description:
          "Find experiences that match your interests, schedule, and travel style.",
        icon: "/images/why/personalized-journeys.svg",
      },
      {
        title: "Nature & Wellness",
        description:
          "Enjoy meaningful experiences that bring you closer to nature and wellbeing.",
        icon: "/images/why/nature-wellness.svg",
      },
      {
        title: "Authentic Connections",
        description:
          "Connect with local communities and discover Nepal beyond popular destinations.",
        icon: "/images/why/authentic-connections.svg",
      },
      {
        title: "Thoughtful Support",
        description:
          "Get guidance and assistance throughout your trip planning and experience.",
        icon: "/images/why/thoughtful-support.svg",
      },
      {
        title: "Flexible Experiences",
        description:
          "Choose from different experiences and customize your journey where available.",
        icon: "/images/why/flexible-experiences.svg",
      },
    ],
    cta: { label: "Discover Our Story", href: "/about-us" },
  },
  testimonials: {
    eyebrow: "Stories from our travelers",
    title: ["Every journey has a story"],
    description:
      "Hear from travelers who have experienced Nepal through our nature, wellness, and adventure journeys.",
    items: [
      {
        quote: TESTIMONIAL_QUOTE,
        rating: 4.5,
        name: "Daniel Wilson",
        location: "United Kingdom · Yoga & Wellness Retreat",
        avatar: "/images/testimonials/avatar-1.jpg",
      },
      {
        quote: TESTIMONIAL_QUOTE,
        rating: 4.5,
        name: "Daniel Wilson",
        location: "United Kingdom · Yoga & Wellness Retreat",
        avatar: "/images/testimonials/avatar-2.jpg",
      },
      {
        quote: TESTIMONIAL_QUOTE,
        rating: 4.5,
        name: "Daniel Wilson",
        location: "United Kingdom · Yoga & Wellness Retreat",
        avatar: "/images/testimonials/avatar-3.jpg",
      },
      {
        quote: TESTIMONIAL_QUOTE,
        rating: 4.5,
        name: "Daniel Wilson",
        location: "United Kingdom · Yoga & Wellness Retreat",
        avatar: "/images/testimonials/avatar-1.jpg",
      },
    ],
  },
};

export async function getWhyChooseUsPage(): Promise<WhyChooseUsPage> {
  if (USE_MOCK_DATA) return mockWhyChooseUs;
  return mockWhyChooseUs;
}
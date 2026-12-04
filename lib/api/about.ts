import type { ServiceGuides } from "@/lib/api/service";

export type AboutHero = {
  title: string[];
  description: string;
  cta: { label: string; href: string };
  image: string;
  image_alt: string;
};

export type AboutIntro = {
  eyebrow: string;
  title: string[];
  paragraphs: string[];
};

export type AboutStory = {
  eyebrow: string;
  title: string[];
  paragraphs: string[];
  image: string;
  image_alt: string;
};

export type AboutPhilosophyItem = {
  title: string;
  description: string;
  icon: string;
};

export type AboutPhilosophy = {
  eyebrow: string;
  title: string[];
  items: AboutPhilosophyItem[];
};

export type AboutMissionVisionItem = {
  eyebrow: string;
  statement: string;
  description: string;
  icon: string;
};

export type AboutMissionVision = {
  items: AboutMissionVisionItem[];
};

// Same data shape as the service page guides, plus the header button
export type AboutGuides = ServiceGuides & {
  cta: { label: string; href: string };
};

export type AboutPage = {
  hero: AboutHero;
  intro: AboutIntro;
  story: AboutStory;
  philosophy: AboutPhilosophy;
  missionVision: AboutMissionVision;
  guides: AboutGuides;
};

const USE_MOCK_DATA = true;

const GUIDE_BIO =
  "Raised in the Annapurna shadows, Pasang studied at the classic ashrams of Rishikesh and Haridwar before returning to his ancestral valleys. He specializes in acoustic chakra resonance and adaptive yoga for trekkers.";

const mockAbout: AboutPage = {
  hero: {
    title: ["More than a journey,", "it’s a way to reconnect"],
    description:
      "Mountain Trail brings together wellness, nature, culture, and adventure to create meaningful experiences in the heart of Nepal.",
    cta: { label: "Explore All Experiences", href: "/#experiences" },
    image: "/images/services/yoga-hero.jpg",
    image_alt: "Woman meditating in a peaceful mountain setting",
  },
  intro: {
    eyebrow: "Get to know us",
    title: ["We Believe Every Journey", "Should Mean Something"],
    paragraphs: [
      "Mountain Trail is more than a travel experience. We bring people closer to nature, local culture, and personal wellbeing through thoughtfully designed journeys across Nepal.",
      "From peaceful nature walks and scenic hikes to wellness retreats, yoga, and cultural experiences, we create opportunities to explore, slow down, and reconnect with what matters most.",
    ],
  },
  story: {
    eyebrow: "Where it all began",
    title: ["A Journey Inspired", "by Nature and Wellbeing"],
    paragraphs: [
      "For millennia, sages, rishis, and Buddhist masters retreated into the high folds of the Himalayas. The physical mass of these ancient tectonic giants alters the nervous system: air saturated with pristine negative ions, skies unfiltered by city luminescence, and an acoustic silence so total you hear your own heartbeat settle into equilibrium.",
      "At Mountain Trail Nepal, spirituality is neither an aesthetic trend nor a rigid dogma. It is an intentional homecoming. We convene at the literal meeting point of Vedic science and Tibetan Vajrayana traditions, walking trails where every ridge carries prayer flags whispering compassion into the mountain wind.",
    ],
    image: "/images/services/hero.jpg",
    image_alt: "Woman practicing yoga on a wooden deck surrounded by forest",
  },
  philosophy: {
    eyebrow: "Our philosophy",
    title: ["Travel With Purpose.", "Experience With Meaning."],
    items: [
      {
        title: "Connection With Nature",
        description:
          "Find inspiration and balance through meaningful time outdoors. Our journeys take you through pristine rhododendron forests, crisp glaciated ridges, and alpine meadows where silence allows genuine restoration.",
        icon: "/images/about/nature.svg",
      },
      {
        title: "Authentic Connections",
        description:
          "Experience local traditions, communities, and authentic ways of life. We lodge in village homestays, break bread with Tamang and Gurung elders, and foster direct cultural exchanges rooted in dignity and mutual respect.",
        icon: "/images/about/authentic.svg",
      },
      {
        title: "Mindful Living",
        description:
          "Make deliberate space for wellness, relaxation, and self-discovery. Each day blends gentle yoga sessions, Himalayan sound vibrations, organic mountain nourishment, and moments of unhurried monastery contemplation.",
        icon: "/images/about/mindful.svg",
      },
      {
        title: "Meaningful Exploration",
        description:
          "Discover Nepal through experiences that stay with you long after the journey ends. We focus on unmapped viewpoints, conscious walking rhythms, and profound environmental stewardship that leaves every mountain trail pristine.",
        icon: "/images/about/exploration.svg",
      },
    ],
  },
  missionVision: {
    items: [
      {
        eyebrow: "Our mission",
        statement:
          "To create meaningful travel experiences that connect people with nature, culture, and wellbeing while encouraging responsible exploration.",
        description:
          "We pledge uncompromising protection of the Himalayan ecosystem and total fairness toward the Sherpa, Tamang, and Gurung communities who guide our paths.",
        icon: "/images/about/mission.svg",
      },
      {
        eyebrow: "Our vision",
        statement:
          "To inspire a more mindful way of travelling, where every journey brings people closer to themselves, nature, and the world around them.",
        description:
          "We aspire to establish the international benchmark for quiet, regenerative alpine tourism—proving that slow, intentional travel builds both stronger humans and more resilient mountain villages.",
        icon: "/images/about/vision.svg",
      },
    ],
  },
  guides: {
    title: "Meet Your Yoga Experts",
    description:
      "Learn from experienced yoga instructors who guide you through mindful practices, meditation, and a more balanced way of living.",
    cta: { label: "View all Guides", href: "/guides" },
    items: [
      {
        name: "Acharya Pasang Gurung",
        role: "Lead Yogacharya",
        bio: GUIDE_BIO,
        image: "/images/services/guide-1.jpg",
      },
      {
        name: "Acharya Pasang Gurung",
        role: "Lead Yogacharya",
        bio: GUIDE_BIO,
        image: "/images/services/guide-1.jpg",
      },
      {
        name: "Acharya Pasang Gurung",
        role: "Lead Yogacharya",
        bio: GUIDE_BIO,
        image: "/images/services/guide-2.jpg",
      },
    ],
  },
};

export async function getAboutUsPage(): Promise<AboutPage> {
  if (USE_MOCK_DATA) return mockAbout;
  return mockAbout;
}
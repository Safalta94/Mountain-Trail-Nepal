export type TravelerReviewsHero = {
  title: string[];
  description: string;
  cta: { label: string; href: string };
  /** Image, or the poster when a video is set */
  image: string;
  image_alt: string;
  /** Optional: mp4 url or YouTube link. When set, the play button shows. */
  video?: string;
  stats: { value: string; label: string; caption: string }[];
};

export type TravelerReview = {
  rating: number;
  quote: string;
  name: string;
  location: string;
  avatar: string;
};

export type TravelerReviewsPage = {
  hero: TravelerReviewsHero;
  reviews: TravelerReview[];
};

const USE_MOCK_DATA = true;

const REVIEW_QUOTE =
  "The hiking experience was incredible! Beautiful mountain views, friendly local guides, and a perfectly organized journey. It was exactly the peaceful escape I needed.";

const mockReviews: TravelerReview[] = Array.from({ length: 6 }, (_, i) => ({
  rating: 4.5,
  quote: REVIEW_QUOTE,
  name: "Daniel Wilson",
  location: "United Kingdom · Yoga & Wellness Retreat",
  avatar: `/images/reviews/avatar-${(i % 3) + 1}.jpg`,
}));

const mockTravelerReviews: TravelerReviewsPage = {
  hero: {
    title: ["Every journey", "has a story to tell"],
    description:
      "Discover the experiences, memories, and special moments shared by travelers who explored Nepal with Mountain Trail.",
    cta: { label: "Explore Our Experiences", href: "/#experiences" },
    image: "/images/reviews/hero.jpg",
    image_alt: "Traveler hiking through a pine forest in Nepal",
    // video: "https://www.youtube.com/watch?v=XXXXXXXXXXX",
    video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    stats: [
      {
        value: "5.0/5",
        label: "Traveler Rating",
        caption: "Based on verified reviews",
      },
      {
        value: "100+",
        label: "Happy Travelers",
        caption: "Total travelers served",
      },
    ],
  },
  reviews: mockReviews,
};

export async function getTravelerReviewsPage(): Promise<TravelerReviewsPage> {
  if (USE_MOCK_DATA) return mockTravelerReviews;
  // API call later
  return mockTravelerReviews;
}
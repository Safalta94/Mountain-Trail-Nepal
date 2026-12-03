import { API_ENDPOINTS } from "./endpoints";

export type BlogHero = {
  category: string;
  date: string;
  title: string | string[];
  description?: string;
  image: string;
  image_alt: string;
};

export type Blog = {
  slug: string;
  title: string;
  image: string;
  hero?: BlogHero;
  // Next sections (toc, content, related posts...) get added here
};

// Set to false once the blog API is ready
const USE_MOCK_DATA = true;

const MOCK_BLOG: Omit<Blog, "slug"> = {
  title: "7 UNESCO World Heritage Sights of Kathmandu",
  image: "/images/single-blog/unesco-sights.jpg",
  hero: {
    category: "Adventure & Hiking",
    date: "May 15",
    title: ["7 UNESCO World", "Heritage Sights of", "Kathmandu"],
    description:
      "Explore travel guides, wellness tips, local stories, and inspiring experiences to help you discover a more meaningful side of Nepal.",
    image: "/images/single-blog/unesco-sights.jpg",
    image_alt: "Hiker walking along a stone trail in the Nepal hills",
  },
};

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  // Any slug works while mocking, so /blog/anything renders the hero
  if (USE_MOCK_DATA) {
    return { slug, ...MOCK_BLOG };
  }

  try {
    const response = await fetch(
      `${API_ENDPOINTS.blog}/${encodeURIComponent(slug)}`,
      { cache: "no-store" },
    );

    if (!response.ok) return null;

    const payload = (await response.json()) as {
      success: boolean;
      data: Blog;
    };

    return payload.success ? payload.data : null;
  } catch {
    return null;
  }
}

export async function getAllBlogSlugs(): Promise<string[]> {
  if (USE_MOCK_DATA) {
    return [MOCK_BLOG.title.toLowerCase().replace(/\s+/g, "-")];
  }

  try {
    const response = await fetch(API_ENDPOINTS.blog, { cache: "no-store" });

    if (!response.ok) return [];

    const payload = (await response.json()) as {
      success: boolean;
      data: Blog[];
    };

    return payload.success ? payload.data.map((item) => item.slug) : [];
  } catch {
    return [];
  }
}
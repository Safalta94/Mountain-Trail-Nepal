import { API_ENDPOINTS } from "./endpoints";
import type { HomepageCta } from "./homepage";

export type BlogHero = {
  title: string | string[];
  description?: string;
  cta: HomepageCta;
  image: string;
  image_alt: string;
};

export type BlogEditorsPickItem = {
  title: string;
  description: string;
  category: string;
  date: string;
  image: string;
  image_alt: string;
  cta_label: string;
  href: string;
};

export type BlogEditorsPick = {
  title: string;
  items: BlogEditorsPickItem[];
};

export type BlogArticleFilter = {
  label: string;
  value: string;
};

export type BlogArticle = {
  title: string;
  excerpt: string;
  image: string;
  category: string;
  category_slug: string;
  date: string;
  href: string;
};

export type BlogArticles = {
  title: string;
  filters: BlogArticleFilter[];
  items: BlogArticle[];
};

export type BlogPage = {
  hero?: BlogHero;
  editors_pick?: BlogEditorsPick;
  articles?: BlogArticles;


};

const USE_MOCK_DATA = true;

const MOCK_BLOG_PAGE: BlogPage = {
  hero: {
    title: ["Stories, ideas & inspiration", "for your next journey"],
    description:
      "Explore travel guides, wellness tips, local stories, and inspiring experiences to help you discover a more meaningful side of Nepal.",
    cta: { label: "Explore Latest Stories", href: "#articles" },
    image: "/images/blog/blog-hero.jpg",
    image_alt: "Hiker walking along a forest trail towards the mountains",
  },
};

export async function getBlogPageData(): Promise<BlogPage | null> {
  if (USE_MOCK_DATA) return MOCK_BLOG_PAGE;

  try {
    const response = await fetch(API_ENDPOINTS.blog, { cache: "no-store" });
    if (!response.ok) return null;

    const payload = (await response.json()) as {
      success: boolean;
      data: BlogPage;
    };

    return payload.success ? payload.data : null;
  } catch {
    return null;
  }
}
import type { Metadata } from "next";
import { SiteHeader } from "@/components/layouts/site-header";
import { BlogHeroSection } from "@/components/All-blog/blog-hero-section";
import { BlogEditorsPickSection } from "@/components/All-blog/blog-editors-pick-section"
import { BlogArticlesSection } from "@/components/All-blog/blog-articles-section";
import { getBlogPageData } from "@/lib/api/blog";
import {
  getHeaderData,
  getViberHref,
  getWhatsappHref,
  mapHeaderMenu,
} from "@/lib/api/header";

export const metadata: Metadata = {
  title: "Blog | Stories, ideas & inspiration",
  description:
    "Travel guides, wellness tips, local stories and inspiring experiences to help you discover a more meaningful side of Nepal.",
};

export default async function BlogPage() {
  const [header, blog] = await Promise.all([
    getHeaderData(),
    getBlogPageData(),
  ]);

  return (
    <>
      <SiteHeader
        navigation={mapHeaderMenu(header?.menu)}
        logo={header?.header_logo || null}
        whatsappHref={getWhatsappHref(header?.whatsapp_number)}
        viberHref={getViberHref(header?.viber_number)}
      />

      <BlogHeroSection hero={blog?.hero} />
      <BlogEditorsPickSection editorsPick={blog?.editors_pick} />
      <BlogArticlesSection articles={blog?.articles} />
    </>
  );
}
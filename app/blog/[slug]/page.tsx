import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layouts/site-header";
import { getAllBlogSlugs, getBlogBySlug } from "@/lib/api/single-blog";
import BlogDetailTemplate from "@/modules/shared/blog/template/blog-detail-template";
import {
  getHeaderData,
  getViberHref,
  getWhatsappHref,
  mapHeaderMenu,
} from "@/lib/api/header";

export async function generateStaticParams() {
  const slugs = await getAllBlogSlugs();
  return (slugs.length ? slugs : ["placeholder"]).map((slug) => ({ slug }));
}

export default function BlogSinglePage({
  params,
}: PageProps<"/blog/[slug]">) {
  return (
    <>
      <Suspense fallback={<HeaderSkeleton />}>
        <HeaderContent />
      </Suspense>

      <Suspense fallback={<BlogSkeleton />}>
        <BlogContent params={params} />
      </Suspense>
    </>
  );
}

async function HeaderContent() {
  const header = await getHeaderData();

  return (
    <SiteHeader
      navigation={mapHeaderMenu(header?.menu)}
      logo={header?.header_logo || null}
      whatsappHref={getWhatsappHref(header?.whatsapp_number)}
      viberHref={getViberHref(header?.viber_number)}
    />
  );
}

async function BlogContent({
  params,
}: {
  params: PageProps<"/blog/[slug]">["params"];
}) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) notFound();

  return <BlogDetailTemplate blog={blog} />;
}

function HeaderSkeleton() {
  return <div className="h-16 w-full" />;
}

function BlogSkeleton() {
  return <div className="h-64 animate-pulse" />;
}
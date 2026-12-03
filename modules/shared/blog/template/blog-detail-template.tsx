import { SingleBlogHero } from "@/components/Single-blog/single-hero-blog";
import type { Blog } from "@/lib/api/single-blog";

interface BlogDetailTemplateProps {
  blog: Blog;
}

export default async function BlogDetailTemplate({
  blog,
}: BlogDetailTemplateProps) {
  return (
    <>
      <SingleBlogHero hero={blog.hero} />
      {/* Next: <SingleBlogContent />, <SingleBlogRelated /> */}
    </>
  );
}
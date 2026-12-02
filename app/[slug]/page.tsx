import { SiteHeader } from "@/components/layouts/site-header";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { resolveSlug } from "@/lib/api/resolve-slug";
import ExperienceDetailTemplate from "@/modules/shared/experiences/template/experience-detail-template";
import ServiceDetailTemplate from "@/modules/shared/services/template/service-detailed-template";
import {
  getHeaderData,
  getViberHref,
  getWhatsappHref,
  mapHeaderMenu,
} from "@/lib/api/header";

export default function SlugPage({ params }: PageProps<"/[slug]">) {
  return (
    <>
      <Suspense fallback={<HeaderSkeleton />}>
        <HeaderContent />
      </Suspense>

      <Suspense fallback={<SlugSkeleton />}>
        <SlugContent params={params} />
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

async function SlugContent({
  params,
}: {
  params: PageProps<"/[slug]">["params"];
}) {
  const { slug } = await params;
  const content = await resolveSlug(slug);

  if (!content) notFound();

  if (content.type === "service") {
    return <ServiceDetailTemplate service={content.data} />;
  }

  return <ExperienceDetailTemplate experience={content.data} />;
}

function HeaderSkeleton() {
  return <div className="h-16 w-full" />;
}

function SlugSkeleton() {
  return <div className="h-64 animate-pulse" />;
}
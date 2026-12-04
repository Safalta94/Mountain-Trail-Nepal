import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layouts/site-header";
import { getFaqPage } from "@/lib/api/faq";
import FaqTemplate from "@/modules/shared/faq/template/faq-template";
import {
  getHeaderData,
  getViberHref,
  getWhatsappHref,
  mapHeaderMenu,
} from "@/lib/api/header";

export default function FaqPage() {
  return (
    <>
      <Suspense fallback={<HeaderSkeleton />}>
        <HeaderContent />
      </Suspense>

      <Suspense fallback={<FaqSkeleton />}>
        <FaqContent />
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

async function FaqContent() {
  const faq = await getFaqPage();

  if (!faq) notFound();

  return <FaqTemplate faq={faq} />;
}

function HeaderSkeleton() {
  return <div className="h-16 w-full" />;
}

function FaqSkeleton() {
  return <div className="h-64 animate-pulse" />;
}
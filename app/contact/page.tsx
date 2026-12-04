import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layouts/site-header";
import { getContactPage } from "@/lib/api/contact";
import { getFaqPage } from "@/lib/api/faq";
import ContactTemplate from "@/modules/shared/contact/template/contact-template";
import {
  getHeaderData,
  getViberHref,
  getWhatsappHref,
  mapHeaderMenu,
} from "@/lib/api/header";

export default function ContactPage() {
  return (
    <>
      <Suspense fallback={<HeaderSkeleton />}>
        <HeaderContent />
      </Suspense>

      <Suspense fallback={<ContactSkeleton />}>
        <ContactContent />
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

async function ContactContent() {
  const [contact, faq] = await Promise.all([getContactPage(), getFaqPage()]);

  if (!contact) notFound();

  return <ContactTemplate contact={contact} faq={faq} />;
}

function HeaderSkeleton() {
  return <div className="h-16 w-full" />;
}

function ContactSkeleton() {
  return <div className="h-64 animate-pulse" />;
}
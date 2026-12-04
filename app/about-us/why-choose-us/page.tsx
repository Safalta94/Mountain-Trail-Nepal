import type { Metadata } from "next";
import { SiteHeader } from "@/components/layouts/site-header";
import WhyChooseUsTemplate from "@/modules/shared/about/why-choose-us-template";
import { getWhyChooseUsPage } from "@/lib/api/why-choose-us";
import {
  getHeaderData,
  getViberHref,
  getWhatsappHref,
  mapHeaderMenu,
} from "@/lib/api/header";

export const metadata: Metadata = {
  title: "Why Choose Us | Mountain Trail Nepal",
  description:
    "Meaningful experiences, guided by local knowledge. Discover why travellers choose Mountain Trail Nepal.",
};

export default async function WhyChooseUsPage() {
  const [header, page] = await Promise.all([
    getHeaderData(),
    getWhyChooseUsPage(),
  ]);

  return (
    <>
      <SiteHeader
        navigation={mapHeaderMenu(header?.menu)}
        logo={header?.header_logo || null}
        whatsappHref={getWhatsappHref(header?.whatsapp_number)}
        viberHref={getViberHref(header?.viber_number)}
      />

      <WhyChooseUsTemplate page={page} />
    </>
  );
}
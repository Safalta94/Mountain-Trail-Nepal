import type { Metadata } from "next";
import { SiteHeader } from "@/components/layouts/site-header";
import AboutTemplate from "@/modules/shared/about/about-template";
import { getAboutUsPage } from "@/lib/api/about";
import {
  getHeaderData,
  getViberHref,
  getWhatsappHref,
  mapHeaderMenu,
} from "@/lib/api/header";

export const metadata: Metadata = {
  title: "About Us | Mountain Trail Nepal",
  description:
    "Mountain Trail brings together wellness, nature, culture, and adventure to create meaningful experiences in the heart of Nepal.",
};

export default async function AboutUsPage() {
  const [header, about] = await Promise.all([
    getHeaderData(),
    getAboutUsPage(),
  ]);

  return (
    <>
      <SiteHeader
        navigation={mapHeaderMenu(header?.menu)}
        logo={header?.header_logo || null}
        whatsappHref={getWhatsappHref(header?.whatsapp_number)}
        viberHref={getViberHref(header?.viber_number)}
      />

      <AboutTemplate about={about} />
    </>
  );
}
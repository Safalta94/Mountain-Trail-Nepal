import type { Metadata } from "next";
import { SiteHeader } from "@/components/layouts/site-header";
import MeetOurTeamTemplate from "@/modules/shared/about/meet-our-team-template";
import { getMeetOurTeamPage } from "@/lib/api/meet-our-team";
import {
  getHeaderData,
  getViberHref,
  getWhatsappHref,
  mapHeaderMenu,
} from "@/lib/api/header";

export const metadata: Metadata = {
  title: "Meet Our Team | Mountain Trail Nepal",
  description:
    "Meet the passionate local people who make every Mountain Trail journey meaningful.",
};

export default async function MeetOurTeamPage() {
  const [header, page] = await Promise.all([
    getHeaderData(),
    getMeetOurTeamPage(),
  ]);

  return (
    <>
      <SiteHeader
        navigation={mapHeaderMenu(header?.menu)}
        logo={header?.header_logo || null}
        whatsappHref={getWhatsappHref(header?.whatsapp_number)}
        viberHref={getViberHref(header?.viber_number)}
      />

      <MeetOurTeamTemplate page={page} />
    </>
  );
}
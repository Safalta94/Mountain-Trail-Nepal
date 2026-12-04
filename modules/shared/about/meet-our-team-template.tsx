import type { MeetOurTeamPage } from "@/lib/api/meet-our-team";
import { AboutHeroSection } from "@/components/Aboutpage/our-story";

interface MeetOurTeamTemplateProps {
  page?: MeetOurTeamPage;
}

export default function MeetOurTeamTemplate({ page }: MeetOurTeamTemplateProps) {
  return (
    <>
      <AboutHeroSection hero={page?.hero} />
    </>
  );
}
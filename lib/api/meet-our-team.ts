import type { AboutHero } from "@/lib/api/about";
import type { ServiceGuides } from "@/lib/api/service";

export type MeetOurTeamPage = {
  hero: AboutHero;
  team: ServiceGuides;
};

const USE_MOCK_DATA = true;

const TEAM_BIO =
  "Raised in the Annapurna shadows, Pasang studied at the classic ashrams of Rishikesh and Haridwar before returning to his ancestral valleys. He specializes in acoustic chakra resonance and adaptive yoga for trekkers.";

const mockMeetOurTeam: MeetOurTeamPage = {
  hero: {
    title: ["Meet the people who", "make every journey", "meaningful"],
    description:
      "Behind every memorable experience is a team of passionate people who bring local knowledge, personal care, and a love for nature and wellness.",
    cta: { label: "Explore Our Team", href: "#team" },
    image: "/images/blog/blog-hero.jpg",
    image_alt: "Hiker walking along a pine forest trail",
  },
  team: {
    title: "",
    description: "",
    items: [
      { name: "Acharya Pasang Gurung", role: "Lead Yogacharya", bio: TEAM_BIO, image: "/images/team/member-1.jpg" },
      { name: "Acharya Pasang Gurung", role: "Lead Yogacharya", bio: TEAM_BIO, image: "/images/team/member-2.jpg" },
      { name: "Acharya Pasang Gurung", role: "Lead Yogacharya", bio: TEAM_BIO, image: "/images/team/member-3.jpg" },
      { name: "Acharya Pasang Gurung", role: "Lead Yogacharya", bio: TEAM_BIO, image: "/images/team/member-1.jpg" },
      { name: "Acharya Pasang Gurung", role: "Lead Yogacharya", bio: TEAM_BIO, image: "/images/team/member-2.jpg" },
      { name: "Acharya Pasang Gurung", role: "Lead Yogacharya", bio: TEAM_BIO, image: "/images/team/member-3.jpg" },
    ],
  },
};

export async function getMeetOurTeamPage(): Promise<MeetOurTeamPage> {
  if (USE_MOCK_DATA) return mockMeetOurTeam;
  return mockMeetOurTeam;
}
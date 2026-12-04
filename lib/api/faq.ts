import { API_ENDPOINTS } from "./endpoints";

export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqPage = {
  title: string;
  items: FaqItem[];
  // Next: contact / CTA block if the design adds one
};

// Set to false once the FAQ API is ready
const USE_MOCK_DATA = true;

const JUNGLE_WALK_ITEM: FaqItem = {
  question: "Is a jungle walk safe for visitors?",
  answer:
    "Jungle walks are guided by trained naturalists who follow strict safety practices.",
};

const MOCK_FAQ: FaqPage = {
  title: "Frequently Asked Questions",
  items: [
    {
      question: "What wildlife can I see during a Chitwan safari?",
      answer:
        "During safari in Chitwan, you may encounter one-horned rhinoceroses, spotted deer, wild boars, monkeys, and a variety of bird species. Chitwan National Park is also home to Bengal tigers, leopards, sloth bears, and other elusive animals. Wildlife sightings are never guaranteed, as animals move freely through their natural habitats",
    },
    {
      question:
        "Can beginners participate in the Chitwan jungle walk and jeep safari?",
      answer:
        "Yes. Both activities are suitable for beginners and are led by experienced local guides.",
    },
    {
      question: "Is Chitwan suitable for birdwatching and nature photography?",
      answer:
        "Yes. Chitwan is one of the best places in Nepal for birdwatching and wildlife photography.",
    },
    JUNGLE_WALK_ITEM,
    JUNGLE_WALK_ITEM,
    JUNGLE_WALK_ITEM,
    JUNGLE_WALK_ITEM,
  ],
};

export async function getFaqPage(): Promise<FaqPage | null> {
  if (USE_MOCK_DATA) return MOCK_FAQ;

  try {
    const response = await fetch(API_ENDPOINTS.faq, { cache: "no-store" });

    if (!response.ok) return null;

    const payload = (await response.json()) as {
      success: boolean;
      data: FaqPage;
    };

    return payload.success ? payload.data : null;
  } catch {
    return null;
  }
}
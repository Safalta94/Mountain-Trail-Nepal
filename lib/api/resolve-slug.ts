import { cache } from "react";
import { getItineraryBySlug, type Itinerary } from "./itinerary";

export type SlugContent = { type: "experience"; data: Itinerary };

// Every content type lives under the same flat /{slug} URL. To add a new type:
// add its getXBySlug to the Promise.all, add a variant to SlugContent, and add
// an if below in priority order.
// cache() dedupes the generateMetadata + page calls.
export const resolveSlug = cache(
  async (slug: string): Promise<SlugContent | null> => {
    const [experienceData] = await Promise.all([
      getItineraryBySlug(slug).catch(() => null),
    ]);

    if (experienceData) return { type: "experience", data: experienceData };

    return null;
  },
);
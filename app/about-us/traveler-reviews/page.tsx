import type { Metadata } from "next";
import { getTravelerReviewsPage } from "@/lib/api/traveler-reviews";
import TravelerReviewsTemplate from "@/modules/shared/traveler-reviews/traveler-reviews-template";

export const metadata: Metadata = {
  title: "...",
  description: "...",
};

export default async function TravelerReviewsPage() {
  const page = await getTravelerReviewsPage();

  return <TravelerReviewsTemplate data={page} />;
}
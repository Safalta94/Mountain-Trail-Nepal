import type { TravelerReviewsPage } from "@/lib/api/traveler-reviews";
import { ReviewsHeroSection } from "@/components/Aboutpage/traveler-reviews";

interface TravelerReviewsTemplateProps {
  data?: TravelerReviewsPage;
}

export default function TravelerReviewsTemplate({
  data,
}: TravelerReviewsTemplateProps) {
  return (
    <>
      <ReviewsHeroSection hero={data?.hero} />
    </>
  );
}
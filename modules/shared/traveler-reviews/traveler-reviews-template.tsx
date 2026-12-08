import type { TravelerReviewsPage } from "@/lib/api/traveler-reviews";
import { ReviewsHeroSection } from "@/components/traveler-reviews";
import { TestimonialsSection } from "@/components/Homepage/testimonials-section";

interface TravelerReviewsTemplateProps {
  data?: TravelerReviewsPage;
}

export default function TravelerReviewsTemplate({
  data,
}: TravelerReviewsTemplateProps) {
  return (
    <>
      <ReviewsHeroSection hero={data?.hero} />
       {data?.reviews?.length ? (
        <TestimonialsSection
          variant="grid"
          testimonials={{
            eyebrow: "",
            title: [],
            description: "",
            items: data.reviews,
          }}
        />
      ) : null}
    </>
  );
}

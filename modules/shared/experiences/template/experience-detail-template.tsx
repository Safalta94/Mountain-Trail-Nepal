import { ItineraryHeroSection } from "@/components/Itinerarypage";
import { TripFactsSection } from "@/components/Itinerarypage/trip-facts-section";
import { BookingCard } from "@/components/Itinerarypage/booking-card";
import type { Itinerary } from "@/lib/api/itinerary";

export default function ExperienceDetailTemplate({
  experience,
}: {
  experience: Itinerary;
}) {
  return (
    <>
      <ItineraryHeroSection
        hero={
          experience.hero ?? {
            back: { label: "Back", href: "/experiences" },
            eyebrow: "",
            title: experience.title,
            description: "",
            images: [{ src: experience.image, alt: experience.title }],
          }
        }
      />

      <div className="container-med itinerary__layout">
        <div className="itinerary__main">
          <TripFactsSection facts={experience.tripFacts} />
          {/* Overview, highlights, day-by-day etc. go here */}
        </div>

        <BookingCard data={experience.booking} />
      </div>
    </>
  );
}
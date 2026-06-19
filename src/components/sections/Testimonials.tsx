import { SectionHeading } from "@/components/ui/SectionHeading";
import { ReviewCarousel } from "@/components/ui/ReviewCarousel";

export function Testimonials() {
  return (
    <section className="relative bg-warm-white-dark">
      <div className="section-padding mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Patient Stories"
          title="Families Who Trust Birch Creek"
          subtitle="Real experiences from real patients in our Cache Valley community."
        />
        <ReviewCarousel />
      </div>
    </section>
  );
}

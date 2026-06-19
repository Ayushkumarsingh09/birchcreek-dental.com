import { comfortFeatures } from "@/lib/data";
import { IMAGES } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionImage } from "@/components/ui/SectionImage";

export function ComfortFirst() {
  return (
    <section className="relative overflow-hidden bg-forest-green text-white">
      <div className="section-padding mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Comfort-First Dentistry"
              title="You Should Feel Relaxed, Not Anxious"
              subtitle="We focus on how you feel — not just what we do. Every visit is designed around your comfort."
              align="left"
              light
            />

            <div className="grid gap-4 sm:grid-cols-2">
              {comfortFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
                >
                  <h3 className="font-heading text-lg">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
            <SectionImage
              src={IMAGES.office[1]}
              alt="Modern, comfortable treatment room at Birch Creek Dental"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

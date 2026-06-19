import { differencePoints } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BirchCreekDifference() {
  return (
    <section className="relative bg-mountain-blue text-white">
      <div className="section-padding mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="The Birch Creek Difference"
          title="More Than a Dental Office — A Place Your Family Belongs"
          subtitle="We don't just treat teeth. We build relationships that last generations."
          light
        />

        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          {differencePoints.map((point, i) => (
            <div
              key={point.title}
              className="group relative rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all hover:bg-white/10"
            >
              <span className="font-heading text-5xl text-white/10 transition-colors group-hover:text-white/20">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-heading text-2xl">{point.title}</h3>
              <p className="mt-3 leading-relaxed text-white/75">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

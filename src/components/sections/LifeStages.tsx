import Image from "next/image";
import { lifeStages } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CurvedDivider } from "@/components/ui/CurvedDivider";

export function LifeStages() {
  return (
    <section className="relative bg-warm-white">
      <CurvedDivider variant="top" color="bg-mountain-blue" />
      <div className="section-padding mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Care For Every Generation"
          title="Dentistry For Every Stage Of Life"
          subtitle="From your child's first visit to your parents' ongoing care — one dental home for your entire family."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {lifeStages.map((stage) => (
            <div
              key={stage.stage}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-warm-white-dark">
                <Image
                  src={stage.image}
                  alt={`${stage.stage} dentistry at Birch Creek Dental`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-mountain-blue-dark/80 via-mountain-blue-dark/20 to-transparent" />
                <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-mountain-blue">
                  {stage.stage}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl text-foreground">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-gray">
                  {stage.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

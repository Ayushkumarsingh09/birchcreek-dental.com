import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  return (
    <section id="services" className="relative bg-warm-white">
      <div className="section-padding mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our Services"
          title="Care That Focuses On Outcomes, Not Procedures"
          subtitle="Every service is designed around one goal — helping your family achieve healthy, confident smiles for life."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group overflow-hidden rounded-2xl border border-stone-gray-light/20 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-forest-green/30 hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-warm-white-dark">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-forest-green">
                  {service.outcome}
                </p>
                <h3 className="mt-2 font-heading text-2xl text-foreground">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-gray">
                  {service.description}
                </p>
                <div className="mt-4 flex items-center gap-2 text-sm font-medium text-mountain-blue opacity-0 transition-opacity group-hover:opacity-100">
                  Learn more
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

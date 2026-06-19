import { MapPin, Trees, Users, Heart } from "lucide-react";
import { communityHighlights } from "@/lib/data";
import { IMAGES } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionImage } from "@/components/ui/SectionImage";

const icons = [MapPin, Trees, Users, Heart];

export function Community() {
  return (
    <section className="relative overflow-hidden bg-warm-white">
      <div className="section-padding mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl shadow-2xl">
            <SectionImage
              src={IMAGES.cacheValley}
              alt="Dr. Rounds and family by Birch Creek in Cache Valley"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-mountain-blue-dark/60 to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <p className="font-heading text-3xl">Smithfield, Utah</p>
              <p className="text-white/80">Heart of Cache Valley</p>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Our Community"
              title="Rooted In Cache Valley"
              subtitle="This isn't just where we practice — it's where we live, raise our families, and build lasting relationships."
              align="left"
            />

            <div className="space-y-4">
              {communityHighlights.map((highlight, i) => {
                const Icon = icons[i % icons.length];
                return (
                  <div
                    key={highlight}
                    className="flex items-start gap-4 rounded-xl bg-white p-5 shadow-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mountain-blue/10">
                      <Icon className="h-5 w-5 text-mountain-blue" />
                    </div>
                    <p className="text-stone-gray-dark">{highlight}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

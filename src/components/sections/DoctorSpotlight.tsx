import Link from "next/link";
import { ArrowRight, GraduationCap, Home, Heart } from "lucide-react";
import { IMAGES } from "@/lib/images";
import { Button } from "@/components/ui/Button";
import { SectionImage } from "@/components/ui/SectionImage";

export function DoctorSpotlight() {
  return (
    <section className="relative overflow-hidden bg-warm-white-dark">
      <div className="section-padding mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl shadow-mountain-blue/10">
              <SectionImage
                src={IMAGES.drRounds}
                alt="Dr. Jacob Rounds and family in Cache Valley, Utah"
                imageClassName="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-white p-6 shadow-xl md:block">
              <p className="font-heading text-3xl text-mountain-blue">Cache Valley</p>
              <p className="text-sm text-stone-gray">Native &amp; Proud</p>
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-forest-green">
              Meet Dr. Rounds
            </p>
            <h2 className="text-balance font-heading text-3xl leading-tight text-foreground md:text-4xl lg:text-5xl">
              A Hometown Dentist Who Genuinely Cares
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-stone-gray">
              Dr. Jacob Rounds is a graduate of the University of Utah School
              of Dentistry. After completing a one-year residency at University
              of Utah Hospital — mastering implants, wisdom teeth removal, and
              comprehensive general dentistry — he returned home to Cache Valley
              to serve the community he loves.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-stone-gray">
              A native of Cache Valley, Dr. Rounds and his wife are raising two
              active kids right here in Smithfield. His calming personality
              puts patients at ease, and he looks forward to building
              long-lasting relationships with every family he serves.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { icon: GraduationCap, label: "Advanced Training" },
                { icon: Home, label: "Cache Valley Native" },
                { icon: Heart, label: "Family Focused" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm"
                >
                  <item.icon className="h-5 w-5 text-forest-green" />
                  <span className="text-sm font-medium text-foreground">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Button href="/meet-dr-rounds">
                Read Dr. Rounds&apos; Full Story
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

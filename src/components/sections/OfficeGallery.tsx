"use client";

import Image from "next/image";
import { useState } from "react";
import { officeGallery } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function OfficeGallery() {
  const [active, setActive] = useState(0);
  const current = officeGallery[active];

  return (
    <section className="relative bg-warm-white-dark">
      <div className="section-padding mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our Office"
          title="A Space Designed For Your Comfort"
          subtitle="Walk in and feel at home. Our Smithfield office is warm, modern, and welcoming for the whole family."
        />

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-warm-white-dark lg:col-span-3 lg:aspect-auto lg:min-h-[420px]">
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 60vw"
              priority
            />
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-2">
            {officeGallery.map((image, i) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setActive(i)}
                className={cn(
                  "relative aspect-square overflow-hidden rounded-xl bg-warm-white-dark transition-all",
                  active === i
                    ? "ring-2 ring-forest-green ring-offset-2"
                    : "opacity-70 hover:opacity-100"
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  sizes="200px"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

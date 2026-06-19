"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { cn } from "@/lib/utils";

export function ReviewCarousel() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = testimonials[active];

  return (
    <div
      className="relative mx-auto max-w-4xl"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative overflow-hidden rounded-3xl bg-white p-8 shadow-xl shadow-mountain-blue/5 md:p-12">
        <Quote className="absolute right-8 top-8 h-12 w-12 text-forest-green/10" />

        <div key={active} className="animate-fade-up">
          <span className="inline-block rounded-full bg-forest-green/10 px-4 py-1 text-sm font-medium text-forest-green">
            {current.highlight}
          </span>
          <blockquote className="mt-6 font-heading text-xl leading-relaxed text-foreground md:text-2xl lg:text-3xl">
            &ldquo;{current.quote}&rdquo;
          </blockquote>
          <div className="mt-8 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-mountain-blue/10 font-heading text-lg text-mountain-blue">
              {current.author[0]}
            </div>
            <div>
              <p className="font-semibold text-foreground">{current.author}</p>
              <p className="text-sm text-stone-gray">{current.detail}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() =>
            setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length)
          }
          className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-gray-light/30 text-stone-gray transition-colors hover:border-mountain-blue hover:text-mountain-blue"
          aria-label="Previous review"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === active
                  ? "w-8 bg-forest-green"
                  : "w-2 bg-stone-gray-light/40 hover:bg-stone-gray-light"
              )}
              aria-label={`Go to review ${i + 1}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setActive((prev) => (prev + 1) % testimonials.length)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-gray-light/30 text-stone-gray transition-colors hover:border-mountain-blue hover:text-mountain-blue"
          aria-label="Next review"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

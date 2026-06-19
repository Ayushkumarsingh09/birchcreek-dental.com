import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { HERO_QUICK_LINKS, SITE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { Button } from "@/components/ui/Button";
import { SectionImage } from "@/components/ui/SectionImage";
import { FloatingTrustBar } from "@/components/ui/FloatingTrustBar";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0">
        <SectionImage
          src={IMAGES.hero}
          alt="Birch Creek Dental — Cache Valley family dentistry"
          imageClassName="object-cover object-center"
          sizes="100vw"
          priority
        />
        <div className="hero-gradient absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-32 pt-32 md:px-8 md:pb-24 md:pt-40">
        <div className="max-w-3xl animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white/90 backdrop-blur-sm">
            <Star className="h-4 w-4 text-forest-green-light" fill="currentColor" />
            Cache Valley&apos;s Trusted Family Dentist
          </div>

          <h1 className="text-balance font-heading text-4xl leading-[1.1] text-white md:text-5xl lg:text-7xl">
            Where Families Smile With Confidence
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
            Personalized family dentistry in Smithfield, Utah. Comfortable
            visits, honest care, and a dentist who knows your name — because
            this is your dental home.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href={SITE.scheduleUrl} size="lg">
              Schedule Appointment
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button href="/meet-dr-rounds" variant="outline" size="lg">
              Meet Dr. Rounds
            </Button>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap gap-3">
          {HERO_QUICK_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-all hover:bg-white/20"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <FloatingTrustBar />

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-float md:block">
        <div className="flex flex-col items-center gap-2 text-white/60">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="h-8 w-px bg-white/40" />
        </div>
      </div>
    </section>
  );
}

import { SITE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { Button } from "@/components/ui/Button";
import { SectionImage } from "@/components/ui/SectionImage";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 min-h-[480px]">
        <SectionImage
          src={IMAGES.cta}
          alt="Join the Birch Creek Dental family"
          imageClassName="object-cover object-center"
          sizes="100vw"
        />
        <div className="hero-gradient absolute inset-0" />
      </div>

      <div className="relative z-10 section-padding mx-auto max-w-4xl text-center">
        <h2 className="text-balance font-heading text-3xl text-white md:text-5xl lg:text-6xl">
          Join The Birch Creek Family
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">
          Your family deserves exceptional care from a dentist who knows your
          name. Experience dentistry with a personal touch — right here in
          Cache Valley.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href={SITE.scheduleUrl} size="lg">
            Schedule Your Visit
          </Button>
          <Button href={SITE.phoneHref} variant="outline" size="lg">
            Call {SITE.phone}
          </Button>
        </div>
      </div>
    </section>
  );
}

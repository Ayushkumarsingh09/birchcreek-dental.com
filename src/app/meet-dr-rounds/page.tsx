import type { Metadata } from "next";
import Link from "next/link";
import { GraduationCap, Home, Heart, ArrowLeft } from "lucide-react";
import { IMAGES } from "@/lib/images";
import { Button } from "@/components/ui/Button";
import { SectionImage } from "@/components/ui/SectionImage";

export const metadata: Metadata = {
  title: "Meet Dr. Rounds",
  description:
    "Meet Dr. Jacob Rounds — a Cache Valley native and University of Utah graduate offering comprehensive family dentistry in Smithfield, Utah.",
};

export default function MeetDrRoundsPage() {
  return (
    <div className="pt-24">
      <section className="relative overflow-hidden bg-mountain-blue-dark text-white">
        <div className="section-padding mx-auto max-w-7xl">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-forest-green-light">
                Meet the Doctor
              </p>
              <h1 className="font-heading text-4xl leading-tight md:text-5xl lg:text-6xl">
                Dr. Jacob Rounds
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-white/80">
                A Cache Valley native who returned home to serve the community
                he loves — with advanced training, a calming presence, and a
                genuine commitment to every patient.
              </p>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl">
              <SectionImage
                src={IMAGES.drRounds}
                alt="Dr. Jacob Rounds and family"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding mx-auto max-w-3xl">
        <div className="prose prose-lg max-w-none text-stone-gray">
          <p className="text-xl leading-relaxed text-foreground">
            Dr. Rounds is a graduate of the University of Utah School of
            Dentistry. Upon graduation, he continued his education and training
            by completing a one-year residency program at the University of Utah
            Hospital.
          </p>
          <p className="mt-6 leading-relaxed">
            During his residency, Dr. Rounds became proficient in all aspects
            of general dentistry including fillings, crowns, bridges, root
            canals, placing and restoring implants, and the removal of wisdom
            teeth. Following his residency training, Dr. Rounds worked for
            some time in Arkansas before deciding to move back home to Cache
            Valley.
          </p>
          <p className="mt-6 leading-relaxed">
            As a native to Cache Valley, Dr. Rounds and his wife are excited to
            be back, living right here in Smithfield. He and his wife have two
            very active kids that keep them busy and on their toes. They love
            being outdoors hiking, biking, playing pickleball, and doing
            anything that involves spending time with family.
          </p>
          <p className="mt-6 leading-relaxed">
            Dr. Rounds is excited to carry on the legacy of Dr. Bruce
            Godderidge in taking the best care of his patients. His calming
            personality helps put his patients at ease to make their dental
            experience comfortable and relaxing. Dr. Rounds looks forward to
            establishing long-lasting relationships with each of his patients.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {[
            {
              icon: GraduationCap,
              title: "University of Utah",
              desc: "School of Dentistry graduate with hospital residency",
            },
            {
              icon: Home,
              title: "Cache Valley Native",
              desc: "Returned home to serve Smithfield and surrounding communities",
            },
            {
              icon: Heart,
              title: "Family Man",
              desc: "Husband, father of two, outdoor enthusiast",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-warm-white-dark p-6 text-center"
            >
              <item.icon className="mx-auto h-8 w-8 text-forest-green" />
              <h3 className="mt-4 font-heading text-lg text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-stone-gray">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href="/#contact" size="lg">
            Schedule an Appointment
          </Button>
        </div>
      </section>
    </div>
  );
}

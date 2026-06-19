import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { SITE } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function ContactSection() {
  return (
    <section id="contact" className="relative bg-warm-white-dark">
      <div className="section-padding mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Visit Us"
          title="We'd Love To Welcome Your Family"
          subtitle="Schedule your appointment today and experience the Birch Creek difference."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <h3 className="font-heading text-xl text-foreground">
                Office Information
              </h3>

              <ul className="mt-6 space-y-5">
                <li className="flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-forest-green" />
                  <div>
                    <p className="font-medium text-foreground">
                      {SITE.address.street}
                    </p>
                    <p className="text-stone-gray">
                      {SITE.address.city}, {SITE.address.state}{" "}
                      {SITE.address.zip}
                    </p>
                  </div>
                </li>
                <li>
                  <a
                    href={SITE.phoneHref}
                    className="flex items-center gap-4 transition-colors hover:text-mountain-blue"
                  >
                    <Phone className="h-5 w-5 shrink-0 text-forest-green" />
                    <span className="text-lg font-semibold text-mountain-blue">
                      {SITE.phone}
                    </span>
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-forest-green" />
                  <span className="text-stone-gray">{SITE.email}</span>
                </li>
              </ul>

              <div className="mt-8">
                <Button href={SITE.phoneHref} className="w-full justify-center sm:w-auto">
                  Schedule Appointment
                </Button>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <h3 className="mb-4 flex items-center gap-2 font-heading text-xl text-foreground">
                <Clock className="h-5 w-5 text-forest-green" />
                Office Hours
              </h3>
              <ul className="space-y-3">
                {SITE.hours.map((h) => (
                  <li
                    key={h.days}
                    className="flex justify-between border-b border-stone-gray-light/20 pb-3 text-sm last:border-0"
                  >
                    <span className="font-medium text-foreground">
                      {h.days}
                    </span>
                    <span className="text-stone-gray">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-lg">
            <iframe
              title="Birch Creek Dental location map"
              src="https://maps.google.com/maps?q=291+South+Main+Street+Suite+A+Smithfield+UT+84335&output=embed"
              className="h-full min-h-[400px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

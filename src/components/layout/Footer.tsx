import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

export function Footer() {
  return (
    <footer className="bg-mountain-blue-dark text-white">
      <div className="section-padding mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src={IMAGES.logo}
                alt="Birch Creek Dental"
                width={56}
                height={68}
                className="h-14 w-auto brightness-0 invert"
              />
              <div>
                <span className="font-heading text-2xl">Birch Creek</span>
                <span className="block text-xs font-medium uppercase tracking-[0.2em] text-forest-green-light">
                  Dental
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Your family&apos;s dental home in Cache Valley. Modern dentistry
              with the personal touch of a hometown practice.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/50">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/50">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest-green-light" />
                <span>
                  {SITE.address.street}
                  <br />
                  {SITE.address.city}, {SITE.address.state} {SITE.address.zip}
                </span>
              </li>
              <li>
                <a
                  href={SITE.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-forest-green-light" />
                  {SITE.phone}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/50">
              Office Hours
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              {SITE.hours.map((h) => (
                <li key={h.days} className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-forest-green-light" />
                  <span>
                    <strong className="text-white">{h.days}</strong>
                    <br />
                    {h.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 text-center text-sm text-white/50">
          <p>
            &copy; {new Date().getFullYear()} Birch Creek Dental. All rights
            reserved. Proudly serving Smithfield &amp; Cache Valley, Utah.
          </p>
        </div>
      </div>
    </footer>
  );
}

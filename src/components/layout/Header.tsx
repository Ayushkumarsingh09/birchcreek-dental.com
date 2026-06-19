"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full">
      <div className="glass-card border-b border-white/20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src={IMAGES.logo}
              alt="Birch Creek Dental"
              width={48}
              height={58}
              className="h-12 w-auto"
              priority
            />
            <div className="hidden flex-col sm:flex">
              <span className="font-heading text-lg leading-tight text-mountain-blue-dark md:text-xl">
                Birch Creek
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-forest-green">
                Dental
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-stone-gray-dark transition-colors hover:text-mountain-blue"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={SITE.phoneHref}
              className="flex items-center gap-2 text-sm font-semibold text-mountain-blue"
            >
              <Phone className="h-4 w-4" />
              {SITE.phone}
            </a>
            <Button href={SITE.scheduleUrl} size="sm">
              Schedule Appointment
            </Button>
          </div>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-mountain-blue lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        <div
          className={cn(
            "overflow-hidden transition-all duration-300 lg:hidden",
            open ? "max-h-96 border-t border-stone-gray-light/20" : "max-h-0"
          )}
        >
          <nav className="flex flex-col gap-1 px-5 py-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-stone-gray-dark transition-colors hover:bg-mountain-blue/5 hover:text-mountain-blue"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={SITE.phoneHref}
              className="mt-2 flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-mountain-blue"
            >
              <Phone className="h-4 w-4" />
              {SITE.phone}
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}

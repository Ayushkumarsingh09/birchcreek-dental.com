import Link from "next/link";
import { Phone, Calendar } from "lucide-react";
import { SITE } from "@/lib/constants";

export function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-stone-gray-light/20 bg-white/95 backdrop-blur-md lg:hidden">
      <div className="flex">
        <a
          href={SITE.phoneHref}
          className="flex flex-1 items-center justify-center gap-2 py-4 text-sm font-semibold text-mountain-blue transition-colors active:bg-mountain-blue/5"
        >
          <Phone className="h-5 w-5" />
          Call Now
        </a>
        <Link
          href={SITE.scheduleUrl}
          className="flex flex-1 items-center justify-center gap-2 bg-forest-green py-4 text-sm font-semibold text-white transition-colors active:bg-forest-green-light"
        >
          <Calendar className="h-5 w-5" />
          Schedule
        </Link>
        <Link
          href="/membership"
          className="flex flex-1 items-center justify-center gap-2 bg-mountain-blue py-4 text-sm font-semibold text-white transition-colors active:bg-mountain-blue-light"
        >
          Membership
        </Link>
      </div>
    </div>
  );
}

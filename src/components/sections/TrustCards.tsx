import {
  Mountain,
  Users,
  Heart,
  Sparkles,
  Shield,
  CheckCircle,
} from "lucide-react";
import { trustCards } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CurvedDivider } from "@/components/ui/CurvedDivider";

const iconMap = {
  mountain: Mountain,
  users: Users,
  heart: Heart,
  sparkles: Sparkles,
  shield: Shield,
  check: CheckCircle,
} as const;

export function TrustCards() {
  return (
    <section className="relative bg-warm-white">
      <CurvedDivider variant="top" color="bg-warm-white-dark" />
      <div className="section-padding mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why Families Choose Us"
          title="Small-Town Trust. Modern Dentistry."
          subtitle="Everything you want in a family dentist — without the corporate feel."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trustCards.map((card) => {
            const Icon = iconMap[card.icon];
            return (
              <div
                key={card.title}
                className="group rounded-2xl border border-stone-gray-light/20 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-mountain-blue/5"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-forest-green/10 text-forest-green transition-colors group-hover:bg-forest-green group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-xl text-foreground">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-gray">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

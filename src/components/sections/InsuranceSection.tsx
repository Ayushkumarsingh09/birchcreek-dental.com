import { Shield, CreditCard, FileCheck, HeartHandshake } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/constants";

const insurancePoints = [
  {
    icon: Shield,
    title: "Insurance Friendly",
    description:
      "We work with most insurance plans. Call our office and we'll verify your coverage.",
  },
  {
    icon: CreditCard,
    title: "Membership Savings",
    description:
      "No insurance? Our in-house membership plan offers affordable preventive care and 15% off treatments.",
  },
  {
    icon: FileCheck,
    title: "Transparent Care",
    description:
      "No surprises. We discuss costs upfront and recommend only what you truly need.",
  },
  {
    icon: HeartHandshake,
    title: "Simple Payment Options",
    description:
      "Flexible payment methods including debit, HSA, and credit card for your convenience.",
  },
];

export function InsuranceSection() {
  return (
    <section className="relative bg-warm-white">
      <div className="section-padding mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Insurance & Payment"
          title="Affordable Care Made Simple"
          subtitle="Whether you have insurance or not, we'll help you find the most affordable path to great dental health."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {insurancePoints.map((point) => (
            <div
              key={point.title}
              className="rounded-2xl bg-white p-6 text-center shadow-sm"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-mountain-blue/10">
                <point.icon className="h-6 w-6 text-mountain-blue" />
              </div>
              <h3 className="font-heading text-lg text-foreground">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-gray">
                {point.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button href="/insurance" variant="ghost">
            Insurance Information
          </Button>
          <Button href="/membership">View Membership Plan</Button>
          <a
            href={SITE.phoneHref}
            className="text-sm font-semibold text-mountain-blue hover:underline"
          >
            Call to verify coverage: {SITE.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

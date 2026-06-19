import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { membershipBenefits, membershipPricing } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MembershipCalculator } from "@/components/ui/MembershipCalculator";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Birch Creek Smile Membership",
  description:
    "Affordable in-house dental membership plan for Cache Valley families. No insurance hassles, no waiting periods. Starting at $25/month.",
};

export default function MembershipPage() {
  return (
    <div className="pt-24">
      <section className="section-padding mx-auto max-w-7xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-stone-gray transition-colors hover:text-mountain-blue"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <SectionHeading
          eyebrow="Membership Plan"
          title="Birch Creek Smile Membership"
          subtitle="Designed to provide affordability and greater access to quality dental care for families living in the same household. This is a discount plan, not dental insurance."
          align="left"
          className="max-w-4xl"
        />

        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <div className="rounded-3xl bg-white p-8 shadow-lg">
              <h2 className="font-heading text-2xl text-foreground">
                What&apos;s Included
              </h2>
              <ul className="mt-6 space-y-4">
                {membershipBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-forest-green" />
                    <span className="text-stone-gray">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-mountain-blue p-8 text-white">
              <h2 className="font-heading text-2xl">Plan Pricing</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div className="rounded-xl bg-white/10 p-6">
                  <p className="text-sm text-white/70">Debit / HSA / Flex</p>
                  <p className="mt-2 font-heading text-3xl">
                    ${membershipPricing.debit.first}
                    <span className="text-lg">/mo</span>
                  </p>
                  <p className="mt-1 text-sm text-white/60">
                    +${membershipPricing.debit.additional}/mo additional
                    members
                  </p>
                </div>
                <div className="rounded-xl bg-white/10 p-6">
                  <p className="text-sm text-white/70">Credit Card</p>
                  <p className="mt-2 font-heading text-3xl">
                    ${membershipPricing.credit.first}
                    <span className="text-lg">/mo</span>
                  </p>
                  <p className="mt-1 text-sm text-white/60">
                    +${membershipPricing.credit.additional}/mo additional
                    members
                  </p>
                </div>
              </div>
              <p className="mt-6 text-sm text-white/60">
                12-month initial agreement, then 6-month renewals.
                Periodontal care (4 cleanings/year) adds $
                {membershipPricing.periodontal}/month.
              </p>
            </div>
          </div>

          <MembershipCalculator />
        </div>

        <div className="mt-16 rounded-3xl bg-forest-green/5 p-8 text-center md:p-12">
          <h2 className="font-heading text-2xl text-foreground md:text-3xl">
            Ready to Join?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-stone-gray">
            Call or visit our office to sign up for a Dental Membership Plan
            today. Immediate eligibility — no waiting periods.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button href={SITE.phoneHref} size="lg">
              Call {SITE.phone}
            </Button>
            <Button href="/#contact" variant="ghost" size="lg">
              Visit Our Office
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

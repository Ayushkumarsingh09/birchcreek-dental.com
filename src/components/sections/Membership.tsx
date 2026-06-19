import { Check } from "lucide-react";
import { membershipBenefits } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { MembershipCalculator } from "@/components/ui/MembershipCalculator";

export function Membership() {
  return (
    <section id="membership" className="relative bg-warm-white-dark">
      <div className="section-padding mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Birch Creek Smile Membership"
          title="Quality Dental Care Without The Insurance Hassle"
          subtitle="A simple, affordable membership plan designed for Cache Valley families. No claim forms. No waiting periods. Just great care."
        />

        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <div className="rounded-3xl bg-white p-8 shadow-xl shadow-mountain-blue/5">
              <div className="flex items-baseline gap-2">
                <span className="font-heading text-5xl text-mountain-blue">
                  $25
                </span>
                <span className="text-stone-gray">/month per member</span>
              </div>
              <p className="mt-2 text-sm text-stone-gray">
                Debit/HSA pricing. $20/mo for additional family members.
              </p>

              <ul className="mt-8 space-y-4">
                {membershipBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest-green/10">
                      <Check className="h-3 w-3 text-forest-green" />
                    </div>
                    <span className="text-sm text-stone-gray-dark">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/membership" className="flex-1 justify-center">
                  View Full Plan Details
                </Button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4 text-center">
              {[
                { value: "0", label: "Waiting Periods" },
                { value: "15%", label: "Treatment Discount" },
                { value: "12mo", label: "Agreement Term" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl bg-white p-4 shadow-sm"
                >
                  <p className="font-heading text-2xl text-forest-green">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-stone-gray">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <MembershipCalculator />
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Phone, Shield, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Insurance & Payment",
  description:
    "Birch Creek Dental works with most insurance plans. We also offer an affordable in-house membership plan for families without insurance.",
};

export default function InsurancePage() {
  return (
    <div className="pt-24">
      <section className="section-padding mx-auto max-w-4xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-stone-gray transition-colors hover:text-mountain-blue"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <SectionHeading
          eyebrow="Insurance"
          title="Insurance & Payment Information"
          subtitle="We believe quality dental care should be accessible and affordable for every family in Cache Valley."
          align="left"
        />

        <div className="space-y-8">
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <div className="flex items-start gap-4">
              <Shield className="mt-1 h-6 w-6 shrink-0 text-mountain-blue" />
              <div>
                <h2 className="font-heading text-xl text-foreground">
                  We Work With Most Insurances
                </h2>
                <p className="mt-3 leading-relaxed text-stone-gray">
                  Birch Creek Dental accepts most major dental insurance plans.
                  Please call our office to verify your specific coverage before
                  your appointment.
                </p>
                <a
                  href={SITE.phoneHref}
                  className="mt-4 inline-flex items-center gap-2 font-semibold text-mountain-blue hover:underline"
                >
                  <Phone className="h-4 w-4" />
                  Verify your coverage: {SITE.phone}
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <div className="flex items-start gap-4">
              <CreditCard className="mt-1 h-6 w-6 shrink-0 text-forest-green" />
              <div>
                <h2 className="font-heading text-xl text-foreground">
                  No Insurance? We Have You Covered
                </h2>
                <p className="mt-3 leading-relaxed text-stone-gray">
                  Our Birch Creek Smile Membership is a simple, affordable
                  alternative to dental insurance. It includes preventive care,
                  emergency exams, and a 15% discount on all additional
                  treatments — with no claim forms, no waiting periods, and no
                  yearly maximums.
                </p>
                <div className="mt-6">
                  <Button href="/membership">View Membership Plan</Button>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-warm-white-dark p-8">
            <h2 className="font-heading text-xl text-foreground">
              Transparent, Honest Pricing
            </h2>
            <p className="mt-3 leading-relaxed text-stone-gray">
              We discuss treatment costs upfront and recommend only what you
              truly need. Our goal is to help each patient achieve their best
              oral health with affordable, quality, and exceptional dental
              care.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

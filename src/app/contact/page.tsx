import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Birch Creek Dental in Smithfield, Utah. Call 435-563-6213 or visit us at 291 South Main Street, Suite A.",
};

export default function ContactPage() {
  return (
    <div className="pt-24">
      <ContactSection />
      <FinalCTA />
    </div>
  );
}

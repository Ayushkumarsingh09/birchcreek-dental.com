"use client";

import { useState } from "react";
import { membershipPricing } from "@/lib/data";
import { cn } from "@/lib/utils";

export function MembershipCalculator() {
  const [members, setMembers] = useState(1);
  const [paymentType, setPaymentType] = useState<"debit" | "credit">("debit");
  const [periodontal, setPeriodontal] = useState(false);

  const pricing = membershipPricing[paymentType];
  const base =
    pricing.first + Math.max(0, members - 1) * pricing.additional;
  const total = base + (periodontal ? membershipPricing.periodontal : 0);
  const annual = total * 12;

  return (
    <div className="rounded-3xl bg-white p-6 shadow-xl shadow-mountain-blue/5 md:p-8">
      <h3 className="font-heading text-2xl text-foreground">
        Membership Calculator
      </h3>
      <p className="mt-2 text-stone-gray">
        Estimate your monthly Birch Creek Smile Membership cost.
      </p>

      <div className="mt-8 space-y-6">
        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">
            Family Members ({members})
          </label>
          <input
            type="range"
            min={1}
            max={8}
            value={members}
            onChange={(e) => setMembers(Number(e.target.value))}
            className="w-full accent-forest-green"
          />
          <div className="mt-1 flex justify-between text-xs text-stone-gray-light">
            <span>1</span>
            <span>8</span>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">
            Payment Method
          </label>
          <div className="flex gap-3">
            {(["debit", "credit"] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setPaymentType(type)}
                className={cn(
                  "flex-1 rounded-xl border-2 px-4 py-3 text-sm font-medium transition-all",
                  paymentType === type
                    ? "border-forest-green bg-forest-green/5 text-forest-green"
                    : "border-stone-gray-light/30 text-stone-gray hover:border-forest-green/30"
                )}
              >
                {type === "debit" ? "Debit / HSA" : "Credit Card"}
              </button>
            ))}
          </div>
        </div>

        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={periodontal}
            onChange={(e) => setPeriodontal(e.target.checked)}
            className="h-5 w-5 rounded accent-forest-green"
          />
          <span className="text-sm text-stone-gray">
            Periodontal care (4 cleanings/year) +$10/mo
          </span>
        </label>
      </div>

      <div className="mt-8 rounded-2xl bg-mountain-blue p-6 text-white">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm text-white/70">Estimated Monthly</p>
            <p className="font-heading text-4xl">${total}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-white/70">Annual Total</p>
            <p className="text-xl font-semibold">${annual}</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-white/60">
          Includes 2 cleanings, 2 exams, 2 fluoride treatments, 1 emergency exam,
          annual x-rays, and 15% off additional treatments.
        </p>
      </div>
    </div>
  );
}

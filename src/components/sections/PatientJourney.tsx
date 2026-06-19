import { patientJourney } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PatientJourney() {
  return (
    <section className="relative bg-mountain-blue text-white">
      <div className="section-padding mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="New Patients"
          title="Your Journey To A Healthier Smile"
          subtitle="From your first call to a lifetime of care — here's what to expect."
          light
        />

        <div className="relative space-y-8 md:space-y-0">
          {patientJourney.map((step, i) => (
            <div
              key={step.step}
              className="relative flex flex-col items-start gap-4 pl-16 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-8 md:pl-0"
            >
              <div
                className={`md:col-start-1 ${
                  i % 2 === 0 ? "md:col-start-1 md:text-right" : "md:col-start-3 md:text-left"
                }`}
              >
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                  <span className="text-sm font-semibold text-forest-green-light">
                    Step {step.step}
                  </span>
                  <h3 className="mt-1 font-heading text-xl">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {step.description}
                  </p>
                </div>
              </div>

              <div className="absolute left-0 flex h-12 w-12 items-center justify-center rounded-full bg-forest-green font-heading text-lg md:static md:col-start-2 md:mx-auto">
                {step.step}
              </div>

              <div className="hidden md:col-start-3 md:block" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

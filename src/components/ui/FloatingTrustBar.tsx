import { Shield, Heart, MapPin } from "lucide-react";

const indicators = [
  { icon: MapPin, label: "Cache Valley Local" },
  { icon: Heart, label: "Family Focused" },
  { icon: Shield, label: "Trusted Care" },
];

export function FloatingTrustBar() {
  return (
    <div className="absolute bottom-24 right-5 z-20 hidden flex-col gap-3 lg:flex">
      {indicators.map((item) => (
        <div
          key={item.label}
          className="glass-card flex items-center gap-3 rounded-full px-4 py-2.5 shadow-lg animate-fade-in"
        >
          <item.icon className="h-4 w-4 text-forest-green" />
          <span className="text-xs font-semibold text-mountain-blue-dark">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}

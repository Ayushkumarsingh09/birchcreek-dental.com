import { cn } from "@/lib/utils";

interface CurvedDividerProps {
  variant?: "top" | "bottom";
  color?: string;
  className?: string;
}

export function CurvedDivider({
  variant = "top",
  color = "bg-warm-white",
  className,
}: CurvedDividerProps) {
  return (
    <div
      className={cn(
        "relative h-16 w-full md:h-24",
        variant === "top" ? "-mt-1" : "-mb-1",
        className
      )}
      aria-hidden
    >
      <div
        className={cn(
          "absolute inset-0",
          color,
          variant === "top" ? "curve-top" : "curve-bottom"
        )}
      />
    </div>
  );
}

import { cn } from "@/lib/utils";

export function ProviderBadge({ provider }: { provider: "AWS" | "Azure" }) {
  const isAws = provider === "AWS";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        isAws
          ? "bg-warning/10 text-warning"
          : "bg-primary/10 text-primary"
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", isAws ? "bg-warning" : "bg-primary")} />
      {provider}
    </span>
  );
}
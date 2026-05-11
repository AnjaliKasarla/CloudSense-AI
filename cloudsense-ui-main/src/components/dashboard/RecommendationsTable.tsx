import { useState } from "react";
import { Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ProviderBadge } from "@/components/common/ProviderBadge";
import { cn } from "@/lib/utils";
import type { Recommendation } from "@/services/api";

const severityClass: Record<Recommendation["severity"], string> = {
  high: "bg-destructive/10 text-destructive",
  medium: "bg-warning/10 text-warning",
  low: "bg-muted text-muted-foreground",
};

export function RecommendationsTable({ items }: { items: Recommendation[] }) {
  const [optimized, setOptimized] = useState<Set<string>>(new Set());

  const handleOptimize = (r: Recommendation) => {
    setOptimized((s) => new Set(s).add(r.id));
    toast.success("Optimization applied", {
      description: `${r.provider} · ${r.action} · saving ₹${r.savings.toLocaleString("en-IN")}/mo`,
    });
  };

  return (
    <div id="recommendations" className="rounded-2xl border border-border bg-gradient-card shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-4">
        <div>
          <h3 className="font-display text-base font-semibold">AI Recommendations</h3>
          <p className="text-xs text-muted-foreground">Sorted by potential savings</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          {items.length} actionable insights
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th className="px-6 py-3 font-semibold">Provider</th>
              <th className="px-6 py-3 font-semibold">Resource</th>
              <th className="px-6 py-3 font-semibold">Issue</th>
              <th className="px-6 py-3 font-semibold">Suggested Action</th>
              <th className="px-6 py-3 text-right font-semibold">Est. Savings</th>
              <th className="px-6 py-3" />
            </tr>
          </thead>
          <tbody>
            {items.map((r) => {
              const done = optimized.has(r.id);
              return (
                <tr key={r.id} className="border-b border-border/60 transition-colors hover:bg-muted/30">
                  <td className="px-6 py-4"><ProviderBadge provider={r.provider} /></td>
                  <td className="px-6 py-4 font-medium">{r.resource}</td>
                  <td className="px-6 py-4">
                    <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", severityClass[r.severity])}>
                      {r.issue}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{r.action}</td>
                  <td className="px-6 py-4 text-right font-semibold text-success">
                    ₹{r.savings.toLocaleString("en-IN")}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button
                      size="sm"
                      variant={done ? "secondary" : "default"}
                      disabled={done}
                      onClick={() => handleOptimize(r)}
                      className={cn(!done && "bg-gradient-primary shadow-glow hover:opacity-95")}
                    >
                      {done ? "Applied" : "Optimize"}
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
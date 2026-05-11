import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { CostData } from "@/services/api";

export function ServiceBreakdown({ data }: { data: CostData["breakdown"] }) {
  return (
    <div className="rounded-2xl border border-border bg-gradient-card p-6 shadow-soft">
      <div className="mb-4">
        <h3 className="font-display text-base font-semibold">Spend by service</h3>
        <p className="text-xs text-muted-foreground">Current month, by category</p>
      </div>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
            <XAxis dataKey="service" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
            <Tooltip
              contentStyle={{
                background: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: 12,
                fontSize: 12,
              }}
              cursor={{ fill: "hsl(var(--muted))", opacity: 0.4 }}
              formatter={(v: number) => `₹${v.toLocaleString("en-IN")}`}
            />
            <Bar dataKey="aws" stackId="a" fill="hsl(var(--warning))" radius={[0, 0, 0, 0]} />
            <Bar dataKey="azure" stackId="a" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
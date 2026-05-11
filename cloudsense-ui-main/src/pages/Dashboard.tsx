import { DollarSign, PiggyBank, TrendingUp } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { CloudComparisonChart } from "@/components/dashboard/CloudComparisonChart";
import { ServiceBreakdown } from "@/components/dashboard/ServiceBreakdown";
import { RecommendationsTable } from "@/components/dashboard/RecommendationsTable";
import { CardSkeleton, ChartSkeleton } from "@/components/common/Loader";
import { useCostData, useRecommendations } from "@/hooks/useCostData";

export default function Dashboard() {
  const cost = useCostData();
  const recs = useRecommendations();

  const totalSpend = cost.data ? cost.data.totals.aws + cost.data.totals.azure : 0;
  const totalSavings = recs.data?.reduce((s, r) => s + r.savings, 0) ?? 0;
  const optPct = totalSpend > 0 ? Math.round((totalSavings / totalSpend) * 100) : 0;

  return (
    <AppLayout title="Dashboard" subtitle="Overview of your multi-cloud spend">
      {/* Stats */}
      <section className="grid gap-4 md:grid-cols-3">
        {cost.isLoading ? (
          <>
            <CardSkeleton /><CardSkeleton /><CardSkeleton />
          </>
        ) : (
          <>
            <StatCard
              label="Total cloud spend"
              value={totalSpend}
              prefix="₹"
              delta={4.2}
              icon={DollarSign}
              tone="primary"
              hint="Across AWS & Azure this month"
            />
            <StatCard
              label="Estimated savings"
              value={totalSavings}
              prefix="₹"
              delta={12.6}
              icon={PiggyBank}
              tone="success"
              hint="Apply all to start saving"
            />
            <StatCard
              label="Optimization opportunity"
              value={optPct}
              suffix="%"
              delta={3.1}
              icon={TrendingUp}
              hint="Of total spend can be reduced"
            />
          </>
        )}
      </section>

      {/* Charts */}
      <section className="mt-6 grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          {cost.isLoading || !cost.data ? <ChartSkeleton /> : <CloudComparisonChart data={cost.data.monthly} />}
        </div>
        <div className="lg:col-span-2">
          {cost.isLoading || !cost.data ? <ChartSkeleton /> : <ServiceBreakdown data={cost.data.breakdown} />}
        </div>
      </section>

      {/* Recommendations */}
      <section className="mt-6">
        {recs.isLoading || !recs.data ? <ChartSkeleton /> : <RecommendationsTable items={recs.data} />}
      </section>
    </AppLayout>
  );
}
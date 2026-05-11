import { Skeleton } from "@/components/ui/skeleton";

export function CardSkeleton() {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="mt-4 h-9 w-40" />
      <Skeleton className="mt-3 h-3 w-32" />
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
      <Skeleton className="h-5 w-48" />
      <Skeleton className="mt-6 h-64 w-full" />
    </div>
  );
}

export function Loader() {
  return (
    <div className="flex items-center gap-2 text-muted-foreground">
      <span className="inline-block h-3 w-3 animate-pulse rounded-full bg-primary" />
      Loading…
    </div>
  );
}
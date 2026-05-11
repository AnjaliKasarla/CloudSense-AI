import { Bell, Search, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/common/ThemeToggle";

export function Navbar({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-background/80 px-4 backdrop-blur md:px-8">
      <div className="min-w-0 flex-1">
        <h1 className="truncate font-display text-lg font-semibold">{title}</h1>
        {subtitle && <p className="truncate text-xs text-muted-foreground">{subtitle}</p>}
      </div>

      <div className="relative hidden md:block">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search resources, services…" className="w-72 rounded-full pl-9" />
      </div>

      <Button
        onClick={() => toast.success("Optimization queued", { description: "Applying 6 recommendations across AWS & Azure." })}
        className="hidden bg-gradient-primary shadow-glow hover:opacity-95 sm:inline-flex"
      >
        <Sparkles className="mr-2 h-4 w-4" />
        Optimize Now
      </Button>

      <Button variant="ghost" size="icon" className="rounded-full">
        <Bell className="h-4 w-4" />
      </Button>
      <ThemeToggle />

      <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-gradient-primary text-sm font-semibold text-primary-foreground sm:flex">
        AS
      </div>
    </header>
  );
}
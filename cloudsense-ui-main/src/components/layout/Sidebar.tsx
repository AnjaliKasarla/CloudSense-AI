import { NavLink, useLocation } from "react-router-dom";
import { Cloud, LayoutDashboard, Lightbulb, Plug, Settings, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Connect Cloud", url: "/connect-cloud", icon: Plug },
  { title: "Recommendations", url: "/dashboard#recommendations", icon: Lightbulb },
  { title: "Settings", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const { pathname } = useLocation();
  return (
    <aside className="hidden w-64 shrink-0 border-r border-border bg-card/60 backdrop-blur md:flex md:flex-col">
      <div className="flex h-16 items-center gap-2 border-b border-border px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
          <Cloud className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <p className="font-display text-base font-bold leading-none">CloudSense</p>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">AI</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-6">
        <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          Workspace
        </p>
        {items.map((item) => {
          const active = pathname === item.url || (item.url !== "/" && pathname.startsWith(item.url.split("#")[0]) && item.url.split("#")[0] !== "/");
          return (
            <NavLink
              key={item.title}
              to={item.url}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                active
                  ? "bg-gradient-primary text-primary-foreground shadow-glow"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.title}
            </NavLink>
          );
        })}
      </nav>

      <div className="m-3 rounded-2xl border border-border bg-gradient-hero p-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <p className="text-sm font-semibold">AI Insights</p>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          You can save <span className="font-semibold text-success">₹25,000</span>/month with current recommendations.
        </p>
      </div>
    </aside>
  );
}
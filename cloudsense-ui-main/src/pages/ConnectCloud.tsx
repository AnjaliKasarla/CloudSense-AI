import { useState } from "react";
import { Check, Cloud, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Provider = { id: "aws" | "azure"; name: string; tagline: string; color: string };

const providers: Provider[] = [
  { id: "aws", name: "Amazon Web Services", tagline: "Connect via IAM read-only role.", color: "from-warning to-warning/70" },
  { id: "azure", name: "Microsoft Azure", tagline: "Connect via Service Principal.", color: "from-primary to-primary-glow" },
];

export default function ConnectCloud() {
  const [connecting, setConnecting] = useState<Provider["id"] | null>(null);
  const [connected, setConnected] = useState<Set<Provider["id"]>>(new Set());

  const handleConnect = (p: Provider) => {
    setConnecting(p.id);
    setTimeout(() => {
      setConnecting(null);
      setConnected((s) => new Set(s).add(p.id));
      toast.success(`${p.name} connected`, { description: "Initial scan started — results in ~2 minutes." });
    }, 1200);
  };

  return (
    <AppLayout title="Connect Cloud" subtitle="Securely link your cloud accounts to start saving">
      <div className="mx-auto max-w-4xl">
        <div className="grid gap-4 md:grid-cols-2">
          {providers.map((p) => {
            const isConnected = connected.has(p.id);
            const isConnecting = connecting === p.id;
            return (
              <div key={p.id} className="group relative overflow-hidden rounded-2xl border border-border bg-gradient-card p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-elegant">
                <div className={cn("absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br opacity-10 blur-2xl", p.color)} />
                <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-glow", p.color)}>
                  <Cloud className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>

                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> Read-only permissions</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> Encrypted credentials</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> Continuous scanning</li>
                </ul>

                <Button
                  onClick={() => handleConnect(p)}
                  disabled={isConnecting || isConnected}
                  className={cn("mt-6 w-full", !isConnected && "bg-gradient-primary shadow-glow hover:opacity-95")}
                  variant={isConnected ? "secondary" : "default"}
                >
                  {isConnected ? "Connected" : isConnecting ? "Connecting…" : "Connect"}
                </Button>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-sm text-muted-foreground">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-success" />
          <p>
            CloudSense uses least-privilege, read-only access. We never store credentials in plain text and you can revoke access at any time from your cloud console.
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
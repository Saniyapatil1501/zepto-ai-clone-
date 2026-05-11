import { createFileRoute } from "@tanstack/react-router";
import { TopNav, MobileBottomNav, FloatingOrbs } from "@/components/layout/Nav";
import { Truck, IndianRupee, Star, Navigation, Package, Clock, AlertCircle } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/delivery")({ component: Delivery });

const earnings = [
  { d: "Mon", v: 820 }, { d: "Tue", v: 940 }, { d: "Wed", v: 1100 },
  { d: "Thu", v: 1280 }, { d: "Fri", v: 1640 }, { d: "Sat", v: 2020 }, { d: "Sun", v: 1820 },
];

function Delivery() {
  const [activeTasks, setActiveTasks] = useState<any[]>([]);
  const [stats, setStats] = useState({ active: 0, pending: 0, completed: 0 });

  useEffect(() => {
    supabase.from('orders').select('*').then(({ data }) => {
      if (data) {
        const pending = data.filter((o: any) => o.status === 'Pending' || o.status === 'Preparing');
        setActiveTasks(pending);
        setStats({
          active: data.filter((o: any) => o.status === 'Out for Delivery').length,
          pending: pending.length,
          completed: data.filter((o: any) => o.status === 'Delivered').length
        });
      }
    });
  }, []);

  return (
    <div className="min-h-screen relative pb-28 lg:pb-0">
      <FloatingOrbs />
      <TopNav />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Delivery <span className="gradient-text">partner</span></h1>
          <p className="text-sm text-muted-foreground">Welcome back Arjun · 4.9 ★ rating</p>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { i: Package, l: "Active Riders", v: stats.active.toString(), c: "neon-purple" },
            { i: AlertCircle, l: "Pending Orders", v: stats.pending.toString(), c: "neon-pink" },
            { i: Clock, l: "Avg delivery", v: "8.4 min", c: "neon-blue" },
            { i: Star, l: "Completed Today", v: stats.completed.toString(), c: "neon-green" },
          ].map((k) => (
            <div key={k.l} className="glass-strong rounded-2xl p-5">
              <div className={`h-10 w-10 rounded-xl bg-${k.c}/15 border border-${k.c}/30 grid place-items-center mb-3`}>
                <k.i className={`h-5 w-5 text-${k.c}`} />
              </div>
              <div className="text-xs text-muted-foreground">{k.l}</div>
              <div className="text-2xl font-bold mt-0.5">{k.v}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          {/* Active deliveries */}
          <div className="lg:col-span-2 space-y-4">
            <div className="glass-strong rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold flex items-center gap-2"><Truck className="h-4 w-4 text-neon-purple" /> Active deliveries</h3>
                <span className="text-xs px-2 py-0.5 rounded-full bg-neon-green/15 text-neon-green border border-neon-green/30">{activeTasks.length} pending</span>
              </div>
              <div className="space-y-3">
                {activeTasks.map((o: any) => (
                  <div key={o.id} className="rounded-xl bg-white/[0.03] border border-border p-4 flex flex-col sm:flex-row sm:items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-gradient-primary grid place-items-center shrink-0"><Navigation className="h-5 w-5 text-white" /></div>
                    <div className="flex-1">
                      <div className="font-mono text-xs text-muted-foreground">#{o.id.slice(0, 8)}</div>
                      <div className="font-semibold text-sm">{o.delivery_address || 'Address pending'}</div>
                      <div className="text-xs text-muted-foreground">Status: {o.status}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold gradient-text">{o.p}</div>
                      <button className="mt-1 px-3 py-1 rounded-lg bg-gradient-primary text-primary-foreground text-xs font-medium">Navigate</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Heatmap */}
            <div className="glass-strong rounded-2xl p-5">
              <h3 className="font-semibold mb-3">Demand heatmap · Bengaluru</h3>
              <div className="grid grid-cols-12 gap-1">
                {Array.from({ length: 96 }).map((_, i) => {
                  const v = Math.random();
                  return <div key={i} className="aspect-square rounded-sm" style={{ background: `oklch(0.7 0.25 305 / ${v.toFixed(2)})` }} />;
                })}
              </div>
              <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
                <span>Low</span>
                <span>High</span>
              </div>
            </div>
          </div>

          {/* Earnings chart + route */}
          <div className="space-y-4">
            <div className="glass-strong rounded-2xl p-5">
              <h3 className="font-semibold mb-3">Weekly earnings</h3>
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={earnings}>
                  <defs>
                    <linearGradient id="ern" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.8 0.18 165)" stopOpacity={0.6} />
                      <stop offset="100%" stopColor="oklch(0.8 0.18 165)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.05)" />
                  <XAxis dataKey="d" stroke="oklch(0.7 0.04 270)" fontSize={11} />
                  <YAxis stroke="oklch(0.7 0.04 270)" fontSize={11} />
                  <Tooltip contentStyle={{ background: "oklch(0.13 0.04 280)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
                  <Area type="monotone" dataKey="v" stroke="oklch(0.8 0.18 165)" strokeWidth={2} fill="url(#ern)" />
                </AreaChart>
              </ResponsiveContainer>
              <div className="mt-2 text-xs text-muted-foreground">Total this week · <span className="text-neon-green font-semibold">₹9,620</span></div>
            </div>

            <div className="glass-strong rounded-2xl p-5">
              <h3 className="font-semibold mb-3">Route preview</h3>
              <div className="aspect-square rounded-xl relative overflow-hidden bg-gradient-hero">
                <div className="absolute inset-0 grid-bg opacity-50" />
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200">
                  <path d="M 20 160 Q 80 120 100 80 T 180 30" stroke="oklch(0.7 0.25 305)" strokeWidth="2" fill="none" strokeDasharray="4 4" />
                </svg>
                <div className="absolute" style={{ left: "8%", bottom: "16%" }}>🏬</div>
                <div className="absolute" style={{ right: "8%", top: "10%" }}>🏠</div>
                <div className="absolute text-2xl" style={{ left: "44%", top: "44%" }}>🛵</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <MobileBottomNav />
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { TopNav, MobileBottomNav, FloatingOrbs } from "@/components/layout/Nav";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, ShoppingBag, Users, IndianRupee, Truck, AlertTriangle, Sparkles, MoreHorizontal } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/admin")({ component: Admin });

const revenueData = [
  { d: "Mon", v: 24000 }, { d: "Tue", v: 31000 }, { d: "Wed", v: 28000 },
  { d: "Thu", v: 42000 }, { d: "Fri", v: 51000 }, { d: "Sat", v: 64000 }, { d: "Sun", v: 58000 },
];
const cityData = [
  { c: "BLR", v: 142 }, { c: "DEL", v: 118 }, { c: "MUM", v: 96 },
  { c: "HYD", v: 78 }, { c: "PUN", v: 64 }, { c: "CHE", v: 52 },
];
const demandData = [
  { name: "Fruits", value: 32, c: "var(--neon-purple)" },
  { name: "Dairy", value: 24, c: "var(--neon-pink)" },
  { name: "Snacks", value: 20, c: "var(--neon-blue)" },
  { name: "Beverages", value: 14, c: "var(--neon-green)" },
  { name: "Other", value: 10, c: "oklch(0.5 0.05 280)" },
];
const growthData = Array.from({ length: 12 }, (_, i) => ({ m: i + 1, v: 1200 + i * 320 + Math.random() * 200 }));

function Admin() {
  const [realOrders, setRealOrders] = useState<any[]>([]);
  const [kpis, setKpis] = useState([
    { i: IndianRupee, l: "Revenue", v: "₹2.84L", d: "+12.4%", up: true, c: "neon-purple" },
    { i: ShoppingBag, l: "Orders", v: "1,284", d: "+8.1%", up: true, c: "neon-pink" },
    { i: Users, l: "Customers", v: "9,402", d: "+24%", up: true, c: "neon-blue" },
    { i: Truck, l: "Avg ETA", v: "9.4 min", d: "-3.2%", up: false, c: "neon-green" },
  ]);

  useEffect(() => {
    async function loadData() {
      const { data: orders } = await supabase.from('orders').select('*, profiles(full_name)');
      if (orders && orders.length > 0) {
        setRealOrders(orders);
        const rev = orders.reduce((sum, o) => sum + (o.total_amount || 0), 0);
        setKpis(prev => [
          { ...prev[0], v: `₹${(rev/1000).toFixed(1)}k` },
          { ...prev[1], v: orders.length.toString() },
          { ...prev[2], v: new Set(orders.map(o => o.user_id)).size.toString() },
          { ...prev[3], v: "9.4 min" }
        ]);
      }
    }
    loadData();
  }, []);

  return (
    <div className="min-h-screen relative pb-28 lg:pb-0">
      <FloatingOrbs />
      <TopNav />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-3xl font-bold">Admin <span className="gradient-text">dashboard</span></h1>
            <p className="text-sm text-muted-foreground">Real-time analytics · last updated 30s ago</p>
          </div>
          <div className="flex gap-2">
            {["Today", "7d", "30d", "90d"].map((t, i) => (
              <button key={t} className={`h-9 px-4 rounded-lg text-sm ${i === 1 ? "bg-gradient-primary text-primary-foreground" : "glass"}`}>{t}</button>
            ))}
          </div>
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((k, i) => (
            <motion.div key={k.l} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="glass-strong rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <div className={`h-10 w-10 rounded-xl bg-${k.c}/15 border border-${k.c}/30 grid place-items-center`}>
                  <k.i className={`h-5 w-5 text-${k.c}`} />
                </div>
                <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-xs text-muted-foreground">{k.l}</div>
              <div className="text-2xl font-bold mt-0.5">{k.v}</div>
              <div className={`text-xs mt-1 flex items-center gap-1 ${k.up ? "text-neon-green" : "text-neon-pink"}`}>
                {k.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />} {k.d}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 glass-strong rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Revenue trend</h3>
              <span className="text-xs text-muted-foreground">Last 7 days</span>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.7 0.25 305)" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="oklch(0.7 0.25 305)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.05)" />
                <XAxis dataKey="d" stroke="oklch(0.7 0.04 270)" fontSize={11} />
                <YAxis stroke="oklch(0.7 0.04 270)" fontSize={11} />
                <Tooltip contentStyle={{ background: "oklch(0.13 0.04 280)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
                <Area type="monotone" dataKey="v" stroke="oklch(0.7 0.25 305)" strokeWidth={2} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-strong rounded-2xl p-5">
            <h3 className="font-semibold mb-4">Demand by category</h3>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={demandData} dataKey="value" cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={3}>
                  {demandData.map((e, i) => <Cell key={i} fill={e.c} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "oklch(0.13 0.04 280)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-1 mt-2 text-xs">
              {demandData.map((d) => (
                <div key={d.name} className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: d.c }} /> {d.name}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          <div className="glass-strong rounded-2xl p-5">
            <h3 className="font-semibold mb-4">Top cities</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={cityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.05)" />
                <XAxis dataKey="c" stroke="oklch(0.7 0.04 270)" fontSize={11} />
                <YAxis stroke="oklch(0.7 0.04 270)" fontSize={11} />
                <Tooltip contentStyle={{ background: "oklch(0.13 0.04 280)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
                <Bar dataKey="v" fill="oklch(0.78 0.18 350)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="lg:col-span-2 glass-strong rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Customer growth</h3>
              <span className="text-xs text-muted-foreground">Year to date</span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={growthData}>
                <defs>
                  <linearGradient id="grow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.75 0.16 250)" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="oklch(0.75 0.16 250)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.05)" />
                <XAxis dataKey="m" stroke="oklch(0.7 0.04 270)" fontSize={11} />
                <YAxis stroke="oklch(0.7 0.04 270)" fontSize={11} />
                <Tooltip contentStyle={{ background: "oklch(0.13 0.04 280)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
                <Area type="monotone" dataKey="v" stroke="oklch(0.75 0.16 250)" strokeWidth={2} fill="url(#grow)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI insights + low stock */}
        <div className="grid lg:grid-cols-2 gap-4">
          <div className="glass-strong rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4"><Sparkles className="h-5 w-5 text-neon-pink" /><h3 className="font-semibold">AI insights</h3></div>
            <div className="space-y-3">
              {[
                { t: "Demand spike predicted", d: "Cold brew sales likely +38% this Saturday in Indiranagar.", c: "neon-purple" },
                { t: "Restock recommended", d: "Greek yogurt running low across 4 dark stores. Reorder 240 units.", c: "neon-pink" },
                { t: "New trend detected", d: "Protein bars trending +24% among 18-24 age group.", c: "neon-blue" },
              ].map((it, i) => (
                <div key={i} className="rounded-xl bg-white/[0.03] border border-border p-3">
                  <div className={`text-xs font-semibold text-${it.c}`}>{it.t}</div>
                  <p className="text-xs text-muted-foreground mt-1">{it.d}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-strong rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4"><AlertTriangle className="h-5 w-5 text-neon-pink" /><h3 className="font-semibold">Low stock alerts</h3></div>
            <div className="space-y-2">
              {[
                { n: "Greek Yogurt 150g", s: 12, t: 100 },
                { n: "Sourdough Loaf", s: 18, t: 80 },
                { n: "Almond Butter 250g", s: 4, t: 60 },
                { n: "Cold Brew 200ml", s: 32, t: 200 },
              ].map((p, i) => {
                const pct = (p.s / p.t) * 100;
                return (
                  <div key={i} className="rounded-xl bg-white/[0.03] border border-border p-3">
                    <div className="flex justify-between text-xs mb-2"><span className="font-medium">{p.n}</span><span className="text-muted-foreground">{p.s}/{p.t}</span></div>
                    <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <div className={`h-full ${pct < 20 ? "bg-destructive" : "bg-gradient-primary"}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recent orders */}
        <div className="glass-strong rounded-2xl p-5 overflow-hidden">
          <h3 className="font-semibold mb-4">Recent orders</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[600px]">
              <thead>
                <tr className="text-left text-xs text-muted-foreground border-b border-border">
                  <th className="pb-2 font-medium">Order</th><th className="pb-2 font-medium">Customer</th>
                  <th className="pb-2 font-medium">Items</th><th className="pb-2 font-medium">Total</th>
                  <th className="pb-2 font-medium">Status</th><th className="pb-2 font-medium">ETA</th>
                </tr>
              </thead>
              <tbody>
                {realOrders.length > 0 ? realOrders.slice(0, 5).map((r, i) => (
                  <tr key={i} className="border-b border-border/50 last:border-0">
                    <td className="py-3 font-mono text-xs">#{r.id?.substring(0,6).toUpperCase()}</td>
                    <td className="py-3">{r.profiles?.full_name || "Guest"}</td>
                    <td className="py-3 text-muted-foreground">-</td>
                    <td className="py-3 font-semibold">₹{r.total_amount}</td>
                    <td className="py-3"><span className={`text-xs px-2 py-0.5 rounded-full bg-neon-purple/15 text-neon-purple border border-neon-purple/30`}>{r.status}</span></td>
                    <td className="py-3 text-muted-foreground text-xs">{r.eta || "9 min"}</td>
                  </tr>
                )) : [
                  ["#ZA-9421", "Aanya S.", 4, 720, "Delivered", "9 min", "neon-green"],
                  ["#ZA-9420", "Rohan M.", 7, 1240, "On the way", "4 min", "neon-purple"],
                  ["#ZA-9419", "Priya K.", 3, 380, "Picked up", "8 min", "neon-pink"],
                  ["#ZA-9418", "Karthik R.", 12, 2150, "Preparing", "12 min", "neon-blue"],
                  ["#ZA-9417", "Ishita J.", 2, 198, "Delivered", "7 min", "neon-green"],
                ].map((r, i) => (
                  <tr key={i} className="border-b border-border/50 last:border-0">
                    <td className="py-3 font-mono text-xs">{r[0]}</td>
                    <td className="py-3">{r[1]}</td>
                    <td className="py-3 text-muted-foreground">{r[2]}</td>
                    <td className="py-3 font-semibold">₹{r[3]}</td>
                    <td className="py-3"><span className={`text-xs px-2 py-0.5 rounded-full bg-${r[6]}/15 text-${r[6]} border border-${r[6]}/30`}>{r[4]}</span></td>
                    <td className="py-3 text-muted-foreground text-xs">{r[5]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <MobileBottomNav />
    </div>
  );
}

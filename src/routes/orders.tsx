import { createFileRoute } from "@tanstack/react-router";
import { TopNav, MobileBottomNav, FloatingOrbs } from "@/components/layout/Nav";
import { motion } from "framer-motion";
import { Check, Phone, MessageCircle, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/orders")({ component: OrdersPage });

function OrdersPage() {
  const [order, setOrder] = useState<any>(null);
  
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        supabase.from('orders').select('*, order_items(*)').eq('user_id', data.user.id).order('created_at', { ascending: false }).limit(1).then(({ data: orders }) => {
          if (orders && orders.length > 0) setOrder(orders[0]);
        });
      }
    });
  }, []);

  const steps = [
    { l: "Order placed", t: "Just now", done: true },
    { l: "Preparing", t: "In progress", done: true },
    { l: "On the way", t: "Soon", done: true, active: true },
    { l: "Delivered", t: "Est. 9 mins", done: false },
  ];

  return (
    <div className="min-h-screen relative pb-28 lg:pb-0">
      <FloatingOrbs />
      <TopNav />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
          <div>
            <h1 className="text-3xl font-bold">Live tracking</h1>
            <p className="text-sm text-muted-foreground">Order #{order?.id?.substring(0,6).toUpperCase() || "ZA-9418"} · {order?.order_items?.reduce((a:any, b:any) => a + b.quantity, 0) || 4} items</p>
          </div>
          <div className="glass rounded-xl px-4 py-2">
            <div className="text-xs text-muted-foreground">Arriving in</div>
            <div className="text-2xl font-bold gradient-text">{order?.eta || "9 min"}</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-6">
          {/* Map */}
          <div className="glass-strong rounded-3xl overflow-hidden relative h-[420px]">
            <div className="absolute inset-0 grid-bg opacity-50" />
            <div className="absolute inset-0 bg-gradient-hero opacity-50" />

            {/* path */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 420" preserveAspectRatio="none">
              <defs>
                <linearGradient id="g1" x1="0" x2="1">
                  <stop offset="0%" stopColor="oklch(0.7 0.25 305)" />
                  <stop offset="100%" stopColor="oklch(0.78 0.18 350)" />
                </linearGradient>
              </defs>
              <motion.path
                d="M 60 340 Q 200 280 280 220 T 540 80"
                stroke="url(#g1)" strokeWidth="3" fill="none" strokeDasharray="6 6"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2 }}
              />
            </svg>
            {/* pickup */}
            <div className="absolute" style={{ left: "8%", top: "78%" }}>
              <div className="h-4 w-4 rounded-full bg-neon-blue glow-blue" />
              <div className="text-[10px] mt-1 text-muted-foreground">Store</div>
            </div>
            {/* destination */}
            <div className="absolute" style={{ right: "6%", top: "12%" }}>
              <div className="h-5 w-5 rounded-full bg-gradient-primary glow-purple" />
              <div className="text-[10px] mt-1 text-muted-foreground">You</div>
            </div>
            {/* rider */}
            <motion.div
              className="absolute text-3xl"
              initial={{ left: "10%", top: "75%" }}
              animate={{ left: "55%", top: "40%" }}
              transition={{ duration: 6, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            >🛵</motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="glass-strong rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-gradient-primary grid place-items-center text-2xl">👨🏽‍🚀</div>
                <div className="flex-1">
                  <div className="font-semibold">Arjun K.</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1"><Star className="h-3 w-3 fill-neon-pink text-neon-pink" /> 4.9 · Bike</div>
                </div>
                <button className="h-9 w-9 rounded-full glass grid place-items-center"><Phone className="h-4 w-4" /></button>
                <button className="h-9 w-9 rounded-full glass grid place-items-center"><MessageCircle className="h-4 w-4" /></button>
              </div>
            </div>

            <div className="glass-strong rounded-2xl p-5">
              <h3 className="font-semibold mb-4">Progress</h3>
              <div className="space-y-4">
                {steps.map((s, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className={`h-7 w-7 rounded-full grid place-items-center ${s.done ? "bg-gradient-primary" : "bg-white/5 border border-border"}`}>
                        {s.done && <Check className="h-4 w-4 text-white" />}
                      </div>
                      {i < steps.length - 1 && <div className={`w-px flex-1 ${s.done ? "bg-gradient-primary" : "bg-border"}`} />}
                    </div>
                    <div className="pb-4">
                      <div className={`text-sm font-medium ${s.active ? "gradient-text" : ""}`}>{s.l}</div>
                      <div className="text-xs text-muted-foreground">{s.t}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <MobileBottomNav />
    </div>
  );
}

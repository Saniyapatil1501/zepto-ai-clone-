import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Zap, Brain, Truck, Shield, Star, ArrowRight, Sparkles, Clock, TrendingUp, Apple, Smartphone } from "lucide-react";
import { TopNav, MobileBottomNav, FloatingOrbs } from "@/components/layout/Nav";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ZeptoAI — AI-powered 10-minute delivery" },
      { name: "description", content: "Premium AI-powered quick commerce. Groceries in 10 minutes, intelligently curated." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen relative">
      <FloatingOrbs />
      <TopNav />

      {/* HERO */}
      <section className="relative pt-12 pb-24 sm:pt-20 sm:pb-32 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium mb-6">
              <Sparkles className="h-3.5 w-3.5 text-neon-pink" />
              <span>Powered by Lovable AI · Predictive delivery in 10 min</span>
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
              Groceries at the speed of <span className="gradient-text">thought.</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              ZeptoAI predicts what you need, when you need it. From cold brew to fresh produce — delivered in 10 minutes, hand-picked by intelligent agents.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/home" className="inline-flex h-12 items-center justify-center px-7 rounded-xl bg-gradient-primary text-primary-foreground font-semibold glow-purple hover:scale-[1.02] transition">
                Start shopping <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link to="/ai" className="inline-flex h-12 items-center justify-center px-7 rounded-xl glass-strong font-semibold hover:bg-white/10 transition">
                <Brain className="mr-2 h-4 w-4 text-neon-pink" /> Try AI assistant
              </Link>
            </div>

            {/* stats */}
            <div className="mt-14 grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto">
              {[
                { v: "10 min", l: "Avg delivery" },
                { v: "10K+", l: "SKUs" },
                { v: "98%", l: "On-time" },
              ].map((s) => (
                <div key={s.l} className="glass rounded-2xl p-4">
                  <div className="text-2xl sm:text-3xl font-bold gradient-text">{s.v}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Floating product cards */}
          <div className="mt-20 relative h-72 hidden md:block">
            {[
              { e: "🥑", x: "8%", y: "10%", d: 0 },
              { e: "🍓", x: "22%", y: "55%", d: 0.4 },
              { e: "☕", x: "42%", y: "20%", d: 0.8 },
              { e: "🍫", x: "62%", y: "60%", d: 1.2 },
              { e: "🥐", x: "78%", y: "15%", d: 1.6 },
              { e: "🧊", x: "88%", y: "55%", d: 2 },
            ].map((p, i) => (
              <motion.div
                key={i}
                className="absolute h-20 w-20 rounded-2xl glass-strong flex items-center justify-center text-4xl shadow-card animate-float"
                style={{ left: p.x, top: p.y, animationDelay: `${p.d}s` }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
              >
                {p.e}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI BANNER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 mb-24">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative overflow-hidden rounded-3xl glass-strong p-8 sm:p-12">
          <div className="absolute inset-0 bg-gradient-hero opacity-60" />
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-pink/15 border border-neon-pink/30 text-xs font-medium text-neon-pink mb-4">
                <Brain className="h-3 w-3" /> AI Recommendation Engine
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold">Smarter baskets, every order.</h2>
              <p className="mt-4 text-muted-foreground">Our agents learn your taste, predict restocks, and assemble personalised baskets that save you time and money.</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { i: TrendingUp, c: "neon-purple", t: "Predicted next: Oat milk", s: "92% match" },
                { i: Clock, c: "neon-pink", t: "Reorder reminder", s: "Eggs · 3 days" },
                { i: Sparkles, c: "neon-blue", t: "Bundle saved ₹120", s: "Smart pack" },
                { i: Star, c: "neon-green", t: "Trending in your area", s: "Cold brew · 1.2k" },
              ].map((c, i) => (
                <div key={i} className="glass rounded-2xl p-3">
                  <c.i className={`h-5 w-5 text-${c.c} mb-2`} />
                  <div className="text-xs font-semibold">{c.t}</div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">{c.s}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 mb-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">Built for the next generation of commerce</h2>
          <p className="mt-3 text-muted-foreground">A platform that understands what you need before you do.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { i: Zap, c: "neon-purple", t: "10-min delivery", d: "Hyperlocal dark stores within 2 km of every customer." },
            { i: Brain, c: "neon-pink", t: "AI personalization", d: "Your taste graph powers every recommendation." },
            { i: Truck, c: "neon-blue", t: "Predictive routing", d: "Riders dispatched before you check out." },
            { i: Shield, c: "neon-green", t: "Quality first", d: "Cold-chain assured · 100% return guarantee." },
          ].map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-6 hover:border-primary/40 transition">
              <div className={`h-12 w-12 rounded-xl bg-${f.c}/15 border border-${f.c}/30 flex items-center justify-center mb-4`}>
                <f.i className={`h-6 w-6 text-${f.c}`} />
              </div>
              <h3 className="font-semibold mb-2">{f.t}</h3>
              <p className="text-sm text-muted-foreground">{f.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 mb-24">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">Loved by 2M+ shoppers</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { n: "Aanya S.", r: "ZeptoAI knows my grocery rhythm. The reorder predictions are scary good.", a: "🧑🏽‍💼" },
            { n: "Rohan M.", r: "10 minutes. Every. Single. Time. The dashboard is gorgeous too.", a: "👨🏻‍🚀" },
            { n: "Priya K.", r: "Smart bundles save me ₹2k a month. The AI assistant feels human.", a: "👩🏽‍🎤" },
          ].map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6">
              <div className="flex gap-0.5 mb-3">{[...Array(5)].map((_, j) => <Star key={j} className="h-4 w-4 fill-neon-pink text-neon-pink" />)}</div>
              <p className="text-sm mb-4 text-muted-foreground">"{t.r}"</p>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-primary flex items-center justify-center text-lg">{t.a}</div>
                <div className="text-sm font-medium">{t.n}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* APP DOWNLOAD */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 mb-24">
        <div className="glass-strong rounded-3xl p-8 sm:p-14 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero opacity-50" />
          <div className="relative">
            <h2 className="text-3xl sm:text-5xl font-bold">Get the <span className="gradient-text">app.</span></h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Faster reorders, smart notifications, and live order tracking on iOS and Android.</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <button className="inline-flex h-12 items-center px-6 rounded-xl glass hover:bg-white/10 transition gap-2">
                <Apple className="h-5 w-5" /> <div className="text-left"><div className="text-[10px] text-muted-foreground">Download on</div><div className="text-sm font-semibold">App Store</div></div>
              </button>
              <button className="inline-flex h-12 items-center px-6 rounded-xl glass hover:bg-white/10 transition gap-2">
                <Smartphone className="h-5 w-5" /> <div className="text-left"><div className="text-[10px] text-muted-foreground">Get it on</div><div className="text-sm font-semibold">Google Play</div></div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border/50 mt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="h-8 w-8 rounded-lg bg-gradient-primary flex items-center justify-center"><Zap className="h-4 w-4 text-white" fill="currentColor" /></div>
              <span className="font-display font-bold">ZeptoAI</span>
            </div>
            <p className="text-muted-foreground text-xs">AI-powered quick commerce, built for the next decade.</p>
          </div>
          {[
            { h: "Product", l: ["Features", "AI engine", "Pricing", "Changelog"] },
            { h: "Company", l: ["About", "Careers", "Press", "Contact"] },
            { h: "Legal", l: ["Privacy", "Terms", "Cookies", "Licenses"] },
          ].map((col) => (
            <div key={col.h}>
              <div className="font-semibold mb-3">{col.h}</div>
              <ul className="space-y-2 text-muted-foreground">
                {col.l.map((i) => <li key={i} className="hover:text-foreground cursor-pointer">{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-border/50 py-5 text-center text-xs text-muted-foreground">© 2026 ZeptoAI. All rights reserved.</div>
      </footer>

      <MobileBottomNav />
    </div>
  );
}

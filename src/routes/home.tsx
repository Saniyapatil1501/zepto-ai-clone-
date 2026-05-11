import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { TopNav, MobileBottomNav, FloatingOrbs } from "@/components/layout/Nav";
import { ProductCard } from "@/components/ProductCard";
import { products, categories } from "@/lib/data";
import { Sparkles, Flame, Clock, ChevronRight, Zap, X } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/home")({ component: HomePage });

function HomePage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const ai = products.filter(p => p.tag === "AI Pick" || p.rating >= 4.7).slice(0, 6);
  const trending = products.slice(2, 8);
  const flash = products.filter(p => p.tag === "Flash Sale").concat(products.slice(0, 3));
  const filteredProducts = activeCategory ? products.filter(p => p.category === activeCategory) : [];

  return (
    <div className="min-h-screen relative pb-28 lg:pb-0">
      <FloatingOrbs />
      <TopNav />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8 space-y-10">
        {/* Hero strip */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-3 gap-4">
          <div className="md:col-span-2 glass-strong rounded-3xl p-6 sm:p-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-hero opacity-60" />
            <div className="relative">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neon-green/15 border border-neon-green/30 text-[11px] font-medium text-neon-green">
                <Clock className="h-3 w-3" /> Delivering in 9 min
              </div>
              <h1 className="mt-3 text-2xl sm:text-4xl font-bold">Hey there 👋 ready to <span className="gradient-text">restock?</span></h1>
              <p className="mt-2 text-sm text-muted-foreground max-w-md">Your AI agent has prepared 6 picks based on yesterday's basket and your reorder cadence.</p>
            </div>
          </div>
          <div className="glass rounded-3xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2"><Sparkles className="h-4 w-4 text-neon-pink" /><span className="text-xs font-semibold">AI Insight</span></div>
              <p className="text-sm">You usually buy <b>oat milk</b> on Sundays. Want it delivered today?</p>
            </div>
            <button className="mt-4 h-9 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-medium">Add to cart</button>
          </div>
        </motion.div>

        {/* Categories */}
        <Section title="Shop by category">
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
            {categories.map((c, i) => (
              <motion.button key={c.name}
                onClick={() => setActiveCategory(activeCategory === c.name ? null : c.name)}
                initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                whileHover={{ y: -4 }}
                className={`glass rounded-2xl p-3 text-center transition ${activeCategory === c.name ? "ring-2 ring-primary bg-primary/20" : "bg-gradient-to-br " + c.color}`}>
                <div className="text-3xl mb-1">{c.icon}</div>
                <div className="text-xs font-medium">{c.name}</div>
              </motion.button>
            ))}
          </div>
        </Section>

        {activeCategory ? (
          <Section title={`Products in ${activeCategory}`} icon={<button onClick={() => setActiveCategory(null)} className="mr-2 p-1 rounded-full bg-white/10 hover:bg-white/20"><X className="h-3 w-3" /></button>}>
            <Grid items={filteredProducts.length > 0 ? filteredProducts : products.slice(0, 6)} />
            {filteredProducts.length === 0 && <p className="text-muted-foreground text-sm mt-4">Showing suggested products since this category is empty.</p>}
          </Section>
        ) : (
          <>
            {/* AI recommended */}
            <Section title="Recommended by AI" icon={<Sparkles className="h-4 w-4 text-neon-pink" />}>
              <Grid items={ai} />
            </Section>

            {/* Flash sale */}
            <Section title="Flash sale · ends in 02:14:09" icon={<Flame className="h-4 w-4 text-neon-pink" />}>
              <Grid items={flash} />
            </Section>

            {/* Trending */}
            <Section title="Trending in Bengaluru" icon={<Zap className="h-4 w-4 text-neon-purple" />}>
              <Grid items={trending} />
            </Section>

            {/* Frequently bought together */}
            <Section title="Frequently bought together">
              <div className="glass-strong rounded-3xl p-6">
                <div className="flex items-center gap-3 sm:gap-4 overflow-x-auto scrollbar-hide">
                  {products.slice(0, 4).map((p, i) => (
                    <div key={p.id} className="flex items-center gap-3 sm:gap-4 shrink-0">
                      <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-xl bg-white/5 flex items-center justify-center text-4xl">{p.img}</div>
                      {i < 3 && <span className="text-2xl text-muted-foreground">+</span>}
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <div className="text-xs text-muted-foreground">Bundle price</div>
                    <div className="text-2xl font-bold gradient-text">₹516 <span className="text-sm text-muted-foreground line-through font-normal ml-1">₹676</span></div>
                  </div>
                  <button className="h-11 px-6 rounded-xl bg-gradient-primary text-primary-foreground font-semibold">Add bundle</button>
                </div>
              </div>
            </Section>

            {/* Recently viewed */}
            <Section title="Recently viewed">
              <Grid items={products.slice(6, 12)} />
            </Section>
          </>
        )}
      </main>

      <MobileBottomNav />
    </div>
  );
}

function Section({ title, icon, children }: { title: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2">{icon}{title}</h2>
        <Link to="/home" className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1">View all <ChevronRight className="h-3 w-3" /></Link>
      </div>
      {children}
    </section>
  );
}

function Grid({ items }: { items: typeof products }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
      {items.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
    </div>
  );
}

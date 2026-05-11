import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { TopNav, MobileBottomNav, FloatingOrbs } from "@/components/layout/Nav";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/data";
import { Star, Clock, Truck, Shield, Minus, Plus, Sparkles, ChevronLeft } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/product/$id")({ component: ProductPage });

function ProductPage() {
  const { id } = useParams({ from: "/product/$id" });
  const product = products.find(p => p.id === id) || products[0];
  const [qty, setQty] = useState(1);
  const off = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <div className="min-h-screen relative pb-28 lg:pb-0">
      <FloatingOrbs />
      <TopNav />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8">
        <Link to="/home" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4">
          <ChevronLeft className="h-4 w-4" /> Back
        </Link>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Gallery */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-3">
            <div className="aspect-square glass-strong rounded-3xl flex items-center justify-center text-[160px] sm:text-[220px]">
              {product.img}
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[product.img, "✨", "🌿", "📦"].map((e, i) => (
                <div key={i} className={`aspect-square glass rounded-2xl flex items-center justify-center text-3xl ${i === 0 ? "ring-2 ring-primary" : ""}`}>{e}</div>
              ))}
            </div>
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{product.brand}</p>
              <h1 className="text-3xl sm:text-4xl font-bold mt-1">{product.name}</h1>
              <p className="text-sm text-muted-foreground mt-1">{product.unit}</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-neon-green/15 border border-neon-green/30">
                <Star className="h-3.5 w-3.5 fill-neon-green text-neon-green" />
                <span className="text-sm font-semibold">{product.rating}</span>
              </div>
              <span className="text-sm text-muted-foreground">{product.reviews} reviews</span>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold">₹{product.price}</span>
              <span className="text-lg line-through text-muted-foreground">₹{product.mrp}</span>
              <span className="text-sm font-bold text-neon-green">{off}% off</span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { i: Clock, t: "10 min delivery" },
                { i: Truck, t: "Free over ₹199" },
                { i: Shield, t: "100% return" },
              ].map((f, i) => (
                <div key={i} className="glass rounded-xl p-3 text-center">
                  <f.i className="h-4 w-4 mx-auto mb-1 text-primary" />
                  <p className="text-xs">{f.t}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center glass rounded-xl">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-11 w-11 grid place-items-center"><Minus className="h-4 w-4" /></button>
                <span className="w-10 text-center font-semibold">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="h-11 w-11 grid place-items-center"><Plus className="h-4 w-4" /></button>
              </div>
              <button className="flex-1 h-11 rounded-xl glass-strong font-semibold">Add to cart</button>
              <Link to="/checkout" className="flex-1 h-11 rounded-xl bg-gradient-primary text-primary-foreground font-semibold grid place-items-center glow-purple">Buy now</Link>
            </div>

            <div className="glass rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2"><Sparkles className="h-4 w-4 text-neon-pink" /><span className="text-sm font-semibold">AI says</span></div>
              <p className="text-sm text-muted-foreground">Pairs perfectly with sourdough and almond butter. 78% of buyers reorder within 12 days.</p>
            </div>

            <details className="glass rounded-2xl p-4">
              <summary className="font-semibold cursor-pointer">Nutrition · Ingredients</summary>
              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                {[["Energy", "120 kcal"], ["Protein", "4g"], ["Fat", "3g"], ["Carbs", "20g"], ["Sugar", "8g"], ["Sodium", "12mg"]].map(([k, v]) => (
                  <div key={k} className="rounded-lg bg-white/5 p-2"><div className="text-muted-foreground">{k}</div><div className="font-semibold">{v}</div></div>
                ))}
              </div>
            </details>
          </motion.div>
        </div>

        {/* Reviews */}
        <section className="mt-12">
          <h2 className="text-xl font-bold mb-4">What buyers say</h2>
          <div className="grid md:grid-cols-3 gap-3">
            {[
              { n: "Aanya", t: "Tastes premium, packaging is gorgeous.", r: 5 },
              { n: "Karthik", t: "Fast delivery and worth every rupee.", r: 5 },
              { n: "Ishita", t: "My monthly favourite. Subscribed already.", r: 4 },
            ].map((r, i) => (
              <div key={i} className="glass rounded-2xl p-4">
                <div className="flex gap-0.5 mb-2">{[...Array(r.r)].map((_, j) => <Star key={j} className="h-3.5 w-3.5 fill-neon-pink text-neon-pink" />)}</div>
                <p className="text-sm mb-2">{r.t}</p>
                <p className="text-xs text-muted-foreground">— {r.n}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Similar */}
        <section className="mt-12">
          <h2 className="text-xl font-bold mb-4">Similar products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {products.filter(p => p.id !== product.id).slice(0, 6).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </section>
      </main>

      <MobileBottomNav />
    </div>
  );
}

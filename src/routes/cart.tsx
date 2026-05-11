import { createFileRoute, Link } from "@tanstack/react-router";
import { TopNav, MobileBottomNav, FloatingOrbs } from "@/components/layout/Nav";
import { Minus, Plus, X, Sparkles, Tag, ArrowRight } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/cart")({ component: CartPage });

function CartPage() {
  const { items, setItems } = useCart();
  const [discount, setDiscount] = useState(0);
  const [coupon, setCoupon] = useState("");
  
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const savings = items.reduce((s, i) => s + (i.mrp - i.price) * i.qty, 0) + discount;
  const fee = (subtotal - discount) > 199 ? 0 : 19;
  const total = Math.max(0, subtotal - discount + fee);

  const applySmartSaving = (amt: number) => {
    setDiscount(prev => prev + amt);
    toast.success(`Smart saving of ₹${amt} applied!`);
  };

  const applyCoupon = () => {
    if (!coupon.trim()) return toast.error("Enter a valid coupon");
    setDiscount(50);
    toast.success("Coupon applied! ₹50 off");
  };

  return (
    <div className="min-h-screen relative pb-28 lg:pb-0">
      <FloatingOrbs />
      <TopNav />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8">
        <h1 className="text-3xl font-bold mb-6">Your cart <span className="text-muted-foreground text-lg font-normal">· {items.length} items</span></h1>

        <div className="grid lg:grid-cols-[1fr_360px] gap-6">
          <div className="space-y-3">
            {items.map((it) => (
              <div key={it.id} className="glass rounded-2xl p-4 flex items-center gap-4">
                <div className="h-20 w-20 rounded-xl bg-white/5 grid place-items-center text-4xl shrink-0">{it.img}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground">{it.brand}</p>
                  <h3 className="font-semibold truncate">{it.name}</h3>
                  <p className="text-xs text-muted-foreground">{it.unit}</p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-bold">₹{it.price}</span>
                    <span className="text-xs line-through text-muted-foreground">₹{it.mrp}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <button onClick={() => setItems(items.filter(x => x.id !== it.id))} className="text-muted-foreground hover:text-destructive">
                    <X className="h-4 w-4" />
                  </button>
                  <div className="flex items-center glass rounded-lg">
                    <button onClick={() => setItems(items.map(x => x.id === it.id ? { ...x, qty: Math.max(1, x.qty - 1) } : x))} className="h-8 w-8 grid place-items-center"><Minus className="h-3 w-3" /></button>
                    <span className="w-7 text-center text-sm font-semibold">{it.qty}</span>
                    <button onClick={() => setItems(items.map(x => x.id === it.id ? { ...x, qty: x.qty + 1 } : x))} className="h-8 w-8 grid place-items-center"><Plus className="h-3 w-3" /></button>
                  </div>
                </div>
              </div>
            ))}

            {/* AI smart savings */}
            <div className="glass-strong rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-3"><Sparkles className="h-4 w-4 text-neon-pink" /><span className="font-semibold text-sm">AI smart savings</span></div>
              <div className="space-y-2">
                {[
                  { text: "Add 1 more avocado pack to unlock free delivery (save ₹19)", amt: 19 },
                  { text: "Bundle protein bar + greek yogurt to save ₹40", amt: 40 }
                ].map((s, i) => (
                  <div key={i} className="flex items-center justify-between gap-3 rounded-lg bg-white/5 p-3 text-xs">
                    <span>{s.text}</span>
                    <button onClick={() => applySmartSaving(s.amt)} className="px-3 py-1 rounded-md bg-gradient-primary text-primary-foreground font-medium">Apply</button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Summary */}
          <aside className="glass-strong rounded-2xl p-5 h-fit lg:sticky lg:top-24 space-y-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Coupon code" className="w-full h-10 pl-9 pr-3 rounded-lg glass text-sm focus:outline-none" />
              </div>
              <button onClick={applyCoupon} className="h-10 px-4 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-semibold">Apply</button>
            </div>

            <div className="space-y-2 text-sm">
              <Row k="Subtotal" v={`₹${subtotal}`} />
              <Row k="Savings" v={`-₹${savings}`} accent="text-neon-green" />
              <Row k="Delivery" v={fee === 0 ? "FREE" : `₹${fee}`} accent={fee === 0 ? "text-neon-green" : ""} />
              <div className="h-px bg-border my-2" />
              <Row k="Total" v={`₹${total}`} bold />
            </div>

            <Link to="/checkout" className="w-full h-11 rounded-xl bg-gradient-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 glow-purple">
              Checkout <ArrowRight className="h-4 w-4" />
            </Link>
          </aside>
        </div>
      </main>

      <MobileBottomNav />
    </div>
  );
}

function Row({ k, v, accent, bold }: { k: string; v: string; accent?: string; bold?: boolean }) {
  return (
    <div className={`flex justify-between ${bold ? "text-base font-bold" : ""}`}>
      <span className={bold ? "" : "text-muted-foreground"}>{k}</span>
      <span className={accent}>{v}</span>
    </div>
  );
}

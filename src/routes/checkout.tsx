import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { TopNav, MobileBottomNav, FloatingOrbs } from "@/components/layout/Nav";
import { MapPin, CreditCard, Wallet, Smartphone, Clock, Check, Loader2 } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/checkout")({ component: CheckoutPage });

function CheckoutPage() {
  const [pay, setPay] = useState("upi");
  const [addr, setAddr] = useState(0);
  const [loading, setLoading] = useState(false);
  const { items, clearCart } = useCart();
  const navigate = useNavigate();

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const savings = items.reduce((s, i) => s + (i.mrp - i.price) * i.qty, 0);
  const fee = subtotal > 199 ? 0 : 19;
  const total = subtotal + fee;

  const handlePlaceOrder = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (items.length === 0) return toast.error("Your cart is empty");
    
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: order, error: orderErr } = await supabase.from('orders').insert({
          user_id: user.id,
          total_amount: total,
          status: 'Pending',
          eta: '9 min'
        }).select().single();
        
        if (orderErr) throw orderErr;
        
        const orderItems = items.map(it => ({
          order_id: order.id,
          product_id: it.id,
          quantity: it.qty,
          price: it.price
        }));
        
        const { error: itemsErr } = await supabase.from('order_items').insert(orderItems);
        if (itemsErr) throw itemsErr;
      }
      
      clearCart();
      toast.success("Order placed successfully!");
      navigate({ to: "/orders" });
    } catch (err: any) {
      toast.error(err.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative pb-28 lg:pb-0">
      <FloatingOrbs />
      <TopNav />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8">
        <h1 className="text-3xl font-bold mb-6">Checkout</h1>

        <div className="grid lg:grid-cols-[1fr_360px] gap-6">
          <div className="space-y-4">
            {/* Address */}
            <Card title="Delivery address" icon={<MapPin className="h-4 w-4 text-neon-purple" />}>
              <div className="space-y-2">
                {[
                  { l: "Home", a: "B-204, Skyline Apartments, Indiranagar, Bengaluru 560038" },
                  { l: "Work", a: "5th floor, Phoenix Tower, Whitefield, Bengaluru 560066" },
                ].map((opt, i) => (
                  <button key={i} onClick={() => setAddr(i)} className={`w-full text-left rounded-xl p-4 border transition ${addr === i ? "bg-primary/10 border-primary/50" : "border-border bg-white/[0.02]"}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm">{opt.l}</span>
                      {addr === i && <Check className="h-4 w-4 text-primary" />}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{opt.a}</p>
                  </button>
                ))}
                <button className="w-full h-10 rounded-xl glass text-sm">+ Add new address</button>
              </div>
            </Card>

            {/* Payment */}
            <Card title="Payment method" icon={<CreditCard className="h-4 w-4 text-neon-blue" />}>
              <div className="grid sm:grid-cols-3 gap-2">
                {[
                  { id: "upi", l: "UPI", i: Smartphone },
                  { id: "card", l: "Card", i: CreditCard },
                  { id: "wallet", l: "Wallet", i: Wallet },
                ].map((m) => (
                  <button key={m.id} onClick={() => setPay(m.id)} className={`p-4 rounded-xl border transition ${pay === m.id ? "bg-primary/10 border-primary/50" : "border-border bg-white/[0.02]"}`}>
                    <m.i className={`h-5 w-5 mx-auto mb-1 ${pay === m.id ? "text-primary" : "text-muted-foreground"}`} />
                    <div className="text-sm font-medium">{m.l}</div>
                  </button>
                ))}
              </div>
              {pay === "upi" && <input placeholder="yourname@upi" className="mt-3 w-full h-10 rounded-lg glass px-3 text-sm" />}
              {pay === "card" && (
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <input placeholder="Card number" className="col-span-2 h-10 rounded-lg glass px-3 text-sm" />
                  <input placeholder="MM/YY" className="h-10 rounded-lg glass px-3 text-sm" />
                  <input placeholder="CVV" className="h-10 rounded-lg glass px-3 text-sm" />
                </div>
              )}
            </Card>

            {/* ETA preview */}
            <Card title="Delivery preview" icon={<Clock className="h-4 w-4 text-neon-green" />}>
              <div className="rounded-xl bg-gradient-hero p-4 relative overflow-hidden">
                <div className="absolute inset-0 grid-bg opacity-30" />
                <div className="relative flex items-center justify-between">
                  <div>
                    <div className="text-xs text-muted-foreground">Estimated arrival</div>
                    <div className="text-3xl font-bold gradient-text">9 min</div>
                    <div className="text-xs text-muted-foreground mt-1">Rider Arjun is 0.4km away</div>
                  </div>
                  <div className="text-5xl">🛵</div>
                </div>
              </div>
            </Card>
          </div>

          {/* Summary */}
          <aside className="glass-strong rounded-2xl p-5 h-fit lg:sticky lg:top-24 space-y-3 text-sm">
            <h3 className="font-bold text-lg mb-1">Order summary</h3>
            {items.map((it) => (
              <div key={it.id} className="flex justify-between"><span className="text-muted-foreground">{it.name} × {it.qty}</span><span>₹{it.price * it.qty}</span></div>
            ))}
            <div className="h-px bg-border my-2" />
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>₹{subtotal}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Savings</span><span className="text-neon-green">-₹{savings}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span className={fee === 0 ? "text-neon-green" : ""}>{fee === 0 ? "FREE" : `₹${fee}`}</span></div>
            <div className="h-px bg-border my-2" />
            <div className="flex justify-between text-lg font-bold"><span>Total</span><span>₹{total}</span></div>
            <button disabled={loading || items.length === 0} onClick={handlePlaceOrder} className="w-full h-11 rounded-xl bg-gradient-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 glow-purple mt-3 disabled:opacity-50">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Place order"}
            </button>
          </aside>
        </div>
      </main>

      <MobileBottomNav />
    </div>
  );
}

function Card({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="glass-strong rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-3"><span>{icon}</span><h3 className="font-semibold">{title}</h3></div>
      {children}
    </div>
  );
}

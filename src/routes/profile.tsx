import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { TopNav, MobileBottomNav, FloatingOrbs } from "@/components/layout/Nav";
import { User, MapPin, CreditCard, Package, Heart, Settings, LogOut, ChevronRight, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

export const Route = createFileRoute("/profile")({ component: ProfilePage });

function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    toast.success("Signed out successfully");
    navigate({ to: "/" });
  };

  const name = user?.user_metadata?.full_name || "Guest User";
  const email = user?.email || "guest@zeptoai.app";
  const initials = name.substring(0, 2).toUpperCase();

  return (
    <div className="min-h-screen relative pb-28 lg:pb-0">
      <FloatingOrbs />
      <TopNav />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Header */}
        <div className="glass-strong rounded-3xl p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero opacity-50" />
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="h-20 w-20 rounded-2xl bg-gradient-primary grid place-items-center text-3xl font-bold glow-purple text-white">{initials}</div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">{name}</h1>
              <p className="text-sm text-muted-foreground">{email} {user && "· +91 98765 43210"}</p>
              <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neon-pink/15 border border-neon-pink/30 text-[11px] font-medium text-neon-pink">
                <Star className="h-3 w-3" /> {user ? "ZeptoAI Plus member" : "Sign in to unlock Plus"}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 w-full sm:w-auto">
              {[["1", "Orders"], ["₹0", "Saved"], ["₹0", "Wallet"]].map(([v, l]) => (
                <div key={l} className="glass rounded-xl px-4 py-2 text-center">
                  <div className="text-lg font-bold gradient-text">{v}</div>
                  <div className="text-[10px] text-muted-foreground">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {[
            { i: Package, t: "Order history", d: "View past orders", to: "/orders" },
            { i: MapPin, t: "Saved addresses", d: "2 saved · Home, Work", to: "/profile" },
            { i: CreditCard, t: "Payment methods", d: "UPI · 2 cards · Wallet", to: "/profile" },
            { i: Heart, t: "Wishlist", d: "Items waiting for restock", to: "/home" },
            { i: User, t: "Personal info", d: "Update name, phone, email", to: "/profile" },
            { i: Settings, t: "Settings & privacy", d: "Notifications, AI preferences", to: "/profile" },
          ].map((it) => (
            <Link key={it.t} to={it.to} className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-primary/40 transition group">
              <div className="h-11 w-11 rounded-xl bg-gradient-primary/20 border border-primary/30 grid place-items-center"><it.i className="h-5 w-5 text-primary" /></div>
              <div className="flex-1">
                <div className="font-semibold text-sm">{it.t}</div>
                <div className="text-xs text-muted-foreground">{it.d}</div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition" />
            </Link>
          ))}
        </div>

        <button onClick={user ? handleSignOut : () => navigate({ to: "/login" })} className={`w-full sm:w-auto h-11 px-6 rounded-xl glass flex items-center justify-center gap-2 transition ${user ? "text-destructive hover:bg-destructive/10" : "text-primary hover:bg-primary/10"}`}>
          {user ? <LogOut className="h-4 w-4" /> : <User className="h-4 w-4" />} {user ? "Sign out" : "Sign in"}
        </button>
      </main>

      <MobileBottomNav />
    </div>
  );
}

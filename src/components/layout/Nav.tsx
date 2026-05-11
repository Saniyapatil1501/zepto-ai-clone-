import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Home, ShoppingCart, User, Bot, LayoutDashboard, Truck, Package, Search, Zap } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { products } from "@/lib/data";

const navLinks = [
  { to: "/home", label: "Shop", icon: Home },
  { to: "/cart", label: "Cart", icon: ShoppingCart },
  { to: "/orders", label: "Track", icon: Package },
  { to: "/ai", label: "AI", icon: Bot },
  { to: "/profile", label: "Profile", icon: User },
];

const adminLinks = [
  { to: "/admin", label: "Admin", icon: LayoutDashboard },
  { to: "/delivery", label: "Delivery", icon: Truck },
];

export function TopNav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [search, setSearch] = useState("");
  const [showResults, setShowResults] = useState(false);
  const navigate = useNavigate();
  const searchRef = useRef<HTMLDivElement>(null);

  const results = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.category.toLowerCase().includes(search.toLowerCase())
  ).slice(0, 5);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowResults(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header className="sticky top-0 z-50 glass-strong border-b border-border/50">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="relative h-9 w-9 rounded-xl bg-gradient-primary glow-purple flex items-center justify-center">
            <Zap className="h-5 w-5 text-white" fill="currentColor" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight">
            Zepto<span className="gradient-text">AI</span>
          </span>
        </Link>

        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div ref={searchRef} className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => { setSearch(e.target.value); setShowResults(true); }}
              onFocus={() => setShowResults(true)}
              placeholder="Search 10,000+ products with AI…"
              className="w-full h-10 pl-10 pr-4 rounded-full glass text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
            <AnimatePresence>
              {showResults && search.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                  className="absolute top-12 left-0 right-0 glass-strong rounded-2xl shadow-card overflow-hidden z-50">
                  {results.length > 0 ? (
                    results.map(p => (
                      <button key={p.id} onClick={() => { setShowResults(false); setSearch(""); navigate({ to: `/product/${p.id}` }); }}
                        className="w-full flex items-center gap-3 p-3 hover:bg-white/5 transition border-b border-border/50 last:border-0 text-left">
                        <div className="h-10 w-10 rounded-lg bg-white/5 flex items-center justify-center text-2xl">{p.img}</div>
                        <div>
                          <div className="text-sm font-semibold">{p.name}</div>
                          <div className="text-xs text-muted-foreground">₹{p.price} · {p.unit}</div>
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="p-4 text-sm text-center text-muted-foreground">No products found</div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-1">
          {[...navLinks, ...adminLinks].map((l) => {
            const active = path.startsWith(l.to);
            const Icon = l.icon;
            return (
              <Link key={l.to} to={l.to} className="relative px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                <span className="flex items-center gap-1.5"><Icon className="h-4 w-4" />{l.label}</span>
                {active && (
                  <motion.div layoutId="nav-active" className="absolute inset-0 rounded-lg bg-gradient-primary/20 border border-primary/30 -z-10" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/login" className="hidden sm:inline-flex h-9 items-center px-3 text-sm rounded-lg glass hover:bg-white/10 transition">Sign in</Link>
          <Link to="/signup" className="inline-flex h-9 items-center px-4 text-sm font-medium rounded-lg bg-gradient-primary text-primary-foreground glow-purple hover:opacity-90 transition">Get app</Link>
        </div>
      </div>
    </header>
  );
}

export function MobileBottomNav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav className="lg:hidden fixed bottom-3 left-3 right-3 z-50 glass-strong rounded-2xl p-1.5 shadow-card">
      <div className="grid grid-cols-5 gap-1">
        {navLinks.map((l) => {
          const active = path.startsWith(l.to);
          const Icon = l.icon;
          return (
            <Link key={l.to} to={l.to} className="relative flex flex-col items-center gap-0.5 py-2 rounded-xl text-xs">
              {active && <motion.div layoutId="mob-active" className="absolute inset-0 rounded-xl bg-gradient-primary/30 border border-primary/40" />}
              <Icon className={`h-5 w-5 relative ${active ? "text-primary" : "text-muted-foreground"}`} />
              <span className={`relative ${active ? "text-foreground font-medium" : "text-muted-foreground"}`}>{l.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function FloatingOrbs() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-neon-purple/30 blur-[120px] animate-pulse-glow" />
      <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-neon-pink/20 blur-[120px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
      <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-neon-blue/20 blur-[120px] animate-pulse-glow" style={{ animationDelay: "4s" }} />
    </div>
  );
}

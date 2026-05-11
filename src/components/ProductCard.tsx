import { motion } from "framer-motion";
import { Star, Plus, Clock } from "lucide-react";
import { Link } from "@tanstack/react-router";

type Product = {
  id: string;
  name: string;
  brand: string;
  price: number;
  mrp: number;
  unit: string;
  img: string;
  rating: number;
  reviews: number;
  tag?: string;
};

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const off = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.04, duration: 0.4 }}
      whileHover={{ y: -4 }}
      className="group relative"
    >
      <Link to="/product/$id" params={{ id: product.id }} className="block">
        <div className="glass rounded-2xl p-3 sm:p-4 transition-all hover:border-primary/40 hover:shadow-card relative overflow-hidden">
          {product.tag && (
            <span className="absolute top-2 left-2 z-10 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gradient-primary text-primary-foreground">
              {product.tag}
            </span>
          )}
          {off > 0 && (
            <span className="absolute top-2 right-2 z-10 text-[10px] font-bold px-2 py-0.5 rounded-full bg-neon-green/20 text-neon-green border border-neon-green/30">
              {off}% OFF
            </span>
          )}
          <div className="aspect-square rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] flex items-center justify-center text-6xl sm:text-7xl mb-3 group-hover:scale-105 transition-transform">
            {product.img}
          </div>
          <div className="flex items-center gap-1 text-[11px] text-muted-foreground mb-1">
            <Clock className="h-3 w-3" /> 10 min
          </div>
          <h3 className="text-sm font-semibold line-clamp-2 mb-0.5">{product.name}</h3>
          <p className="text-xs text-muted-foreground mb-2">{product.unit}</p>
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-bold">₹{product.price}</span>
                <span className="text-xs line-through text-muted-foreground">₹{product.mrp}</span>
              </div>
              <div className="flex items-center gap-1 text-[11px]">
                <Star className="h-3 w-3 fill-neon-green text-neon-green" />
                <span className="font-medium">{product.rating}</span>
                <span className="text-muted-foreground">({product.reviews})</span>
              </div>
            </div>
            <button
              onClick={(e) => { e.preventDefault(); }}
              className="h-9 w-9 rounded-full bg-gradient-primary glow-purple flex items-center justify-center shrink-0 hover:scale-105 transition"
              aria-label="Add to cart"
            >
              <Plus className="h-4 w-4 text-white" />
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

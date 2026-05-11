import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { TopNav, MobileBottomNav, FloatingOrbs } from "@/components/layout/Nav";
import { motion } from "framer-motion";
import { Send, Sparkles, Bot, Loader2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { createServerFn } from "@tanstack/react-start";
import { supabase } from "@/lib/supabase";
import { useCart } from "@/hooks/useCart";
import { products } from "@/lib/data";
import { toast } from "sonner";

const chatWithGroq = createServerFn({ method: "POST" })
  .handler(async ({ data }: { data: { messages: any[], userName: string } }) => {
    const Groq = (await import("groq-sdk")).default;
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
    const systemPrompt = {
      role: "system",
      content: `You are ZeptoAI Assistant, an AI personal shopper for ${data.userName}. Be helpful, concise, and futuristic. Use short sentences and bullet points. IMPORTANT: If the user asks to add an item to their cart, reply with confirmation AND append exactly this text at the very end: [ADD:productId:quantity] where productId is one of [p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12]. Example: [ADD:p1:1]. If they want to checkout, append [CHECKOUT].`
    };
    const response = await groq.chat.completions.create({
      messages: [systemPrompt, ...data.messages.map(m => ({ role: m.role === 'ai' ? 'assistant' : 'user', content: m.text }))],
      model: "llama-3.1-8b-instant",
    });
    return response.choices[0]?.message?.content || "I'm sorry, I couldn't process that.";
  });

export const Route = createFileRoute("/ai")({ component: AIChat });

type Msg = { role: "user" | "ai"; text: string; chips?: string[] };

function AIChat() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [userName, setUserName] = useState("Guest");
  const scrollRef = useRef<HTMLDivElement>(null);
  const { setItems } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      const name = data.user?.user_metadata?.full_name || "Guest";
      setUserName(name);
      if (msgs.length === 0) {
        setMsgs([{ role: "ai", text: `Hi ${name} 👋 I'm your ZeptoAI assistant. I can plan groceries, suggest bundles, answer delivery questions, and reorder for you.`, chips: ["Plan a week", "Reorder essentials", "Healthy snacks"] }]);
      }
    });
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [msgs, loading]);

  const send = async (txt: string) => {
    if (!txt.trim() || loading) return;
    const newMsgs = [...msgs, { role: "user" as const, text: txt }];
    setMsgs(newMsgs);
    setInput("");
    setLoading(true);
    
    try {
      const response = await chatWithGroq({ data: { messages: newMsgs, userName } });
      let text = response;
      
      const addMatch = text.match(/\[ADD:(.*?):(\d+)\]/);
      if (addMatch) {
        const pid = addMatch[1];
        const qty = parseInt(addMatch[2]);
        const product = products.find(p => p.id === pid);
        if (product) {
          setItems(prev => {
            const existing = prev.find(i => i.id === pid);
            if (existing) return prev.map(i => i.id === pid ? { ...i, qty: i.qty + qty } : i);
            return [...prev, { ...product, qty }];
          });
          toast.success(`Added ${product.name} to cart via AI`);
        }
        text = text.replace(addMatch[0], "").trim();
      }

      if (text.includes("[CHECKOUT]")) {
        text = text.replace("[CHECKOUT]", "").trim();
        toast("Navigating to checkout...");
        navigate({ to: "/checkout" });
      }

      setMsgs([...newMsgs, { role: "ai", text }]);
    } catch (err) {
      console.error(err);
      setMsgs([...newMsgs, { role: "ai", text: "Sorry, I am having trouble connecting right now." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative pb-28 lg:pb-0 flex flex-col">
      <FloatingOrbs />
      <TopNav />

      <main className="flex-1 mx-auto max-w-3xl w-full px-4 sm:px-6 py-6 flex flex-col">
        <div className="glass-strong rounded-3xl p-4 mb-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-primary glow-purple grid place-items-center">
            <Bot className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="font-semibold flex items-center gap-2">ZeptoAI Assistant <span className="h-2 w-2 rounded-full bg-neon-green animate-pulse" /></div>
            <div className="text-xs text-muted-foreground">Personal shopper · Online</div>
          </div>
          <Sparkles className="ml-auto h-5 w-5 text-neon-pink" />
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-4 px-1 pb-4">
          {msgs.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${m.role === "user" ? "bg-gradient-primary text-primary-foreground" : "glass-strong"}`}>
                <div className="prose prose-sm prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: m.text.replace(/\n/g, '<br/>') }} />
                {m.chips && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {m.chips.map((c) => (
                      <button key={c} onClick={() => send(c)} className="px-3 py-1 rounded-full glass text-xs hover:bg-white/10">{c}</button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
              <div className="max-w-[85%] rounded-2xl px-4 py-3 text-sm glass-strong flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-neon-pink" />
                <span>Thinking...</span>
              </div>
            </motion.div>
          )}
        </div>

        <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="mt-4 glass-strong rounded-2xl p-2 flex items-center gap-2">
          <input
            value={input} onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything · plan meals, reorder, find deals…"
            className="flex-1 bg-transparent px-3 h-10 text-sm focus:outline-none"
          />
          <button type="submit" className="h-10 w-10 rounded-xl bg-gradient-primary grid place-items-center glow-purple">
            <Send className="h-4 w-4 text-white" />
          </button>
        </form>
      </main>

      <MobileBottomNav />
    </div>
  );
}

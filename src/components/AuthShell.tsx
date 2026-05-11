import { motion } from "framer-motion";
import { Link, useNavigate } from "@tanstack/react-router";
import { Zap, Mail, Lock, User, ArrowRight } from "lucide-react";
import { FloatingOrbs } from "@/components/layout/Nav";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

type Mode = "login" | "signup" | "forgot";

export function AuthShell({ mode }: { mode: Mode }) {
  const titles: Record<Mode, { t: string; s: string; cta: string; alt: string; altLink: string; altLabel: string }> = {
    login: { t: "Welcome back", s: "Sign in to continue your shopping streak.", cta: "Sign in", alt: "New here?", altLink: "/signup", altLabel: "Create account" },
    signup: { t: "Join ZeptoAI", s: "Create your account in seconds.", cta: "Create account", alt: "Have an account?", altLink: "/login", altLabel: "Sign in" },
    forgot: { t: "Reset password", s: "We'll email you a magic link to recover your account.", cta: "Send reset link", alt: "Remembered?", altLink: "/login", altLabel: "Back to sign in" },
  };
  const c = titles[mode];

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);

  const validatePassword = (pwd: string) => {
    const minLength = pwd.length >= 8;
    const hasUpper = /[A-Z]/.test(pwd);
    const hasLower = /[a-z]/.test(pwd);
    const hasNumber = /[0-9]/.test(pwd);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(pwd);
    if (!minLength) return "Password must be at least 8 characters.";
    if (!hasUpper) return "Password must contain an uppercase letter.";
    if (!hasLower) return "Password must contain a lowercase letter.";
    if (!hasNumber) return "Password must contain a number.";
    if (!hasSpecial) return "Password must contain a special character.";
    return null;
  };

  const handleGoogleLogin = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin + '/',
        }
      });
      if (error) throw error;
    } catch (error: any) {
      toast.error(error.message || "Failed to sign in with Google");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (mode === "signup") {
        const passError = validatePassword(password);
        if (passError) throw new Error(passError);
        
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName }
          }
        });
        if (error) throw error;
        toast.success("Account created successfully! You can now log in.");
        navigate({ to: "/login" });
      } else if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        toast.success("Logged in successfully!");
        navigate({ to: "/" });
      } else if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin + '/reset-password',
        });
        if (error) throw error;
        toast.success("Password reset link sent to your email!");
      }
    } catch (error: any) {
      toast.error(error.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center px-4 py-12">
      <FloatingOrbs />
      <div className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="h-10 w-10 rounded-xl bg-gradient-primary glow-purple flex items-center justify-center">
            <Zap className="h-5 w-5 text-white" fill="currentColor" />
          </div>
          <span className="font-display text-2xl font-bold">Zepto<span className="gradient-text">AI</span></span>
        </Link>

        <div className="glass-strong rounded-3xl p-8 shadow-card">
          <h1 className="text-2xl sm:text-3xl font-bold">{c.t}</h1>
          <p className="text-sm text-muted-foreground mt-1.5">{c.s}</p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <button type="button" onClick={handleGoogleLogin} className="h-10 rounded-xl glass hover:bg-white/10 transition flex items-center justify-center gap-2 text-sm">
              <span>🇬</span> Google
            </button>
            <button type="button" className="h-10 rounded-xl glass hover:bg-white/10 transition flex items-center justify-center gap-2 text-sm">
              <span></span> Apple
            </button>
          </div>

          <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="flex-1 h-px bg-border" /> OR <div className="flex-1 h-px bg-border" />
          </div>

          <form className="space-y-3" onSubmit={handleSubmit}>
            {mode === "signup" && (
              <Field icon={User} placeholder="Full name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
            )}
            <Field icon={Mail} placeholder="Email address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            {mode !== "forgot" && <Field icon={Lock} placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />}

            {mode === "login" && (
              <div className="flex justify-end">
                <Link to="/forgot-password" className="text-xs text-muted-foreground hover:text-primary">Forgot password?</Link>
              </div>
            )}

            <button disabled={loading} type="submit" className="w-full h-11 rounded-xl bg-gradient-primary text-primary-foreground font-semibold glow-purple hover:opacity-90 transition flex items-center justify-center gap-2 disabled:opacity-50">
              {loading ? "Please wait..." : c.cta} {!loading && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-muted-foreground">
            {c.alt} <Link to={c.altLink} className="text-primary font-medium hover:underline">{c.altLabel}</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

function Field({ icon: Icon, ...props }: { icon: any } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="relative">
      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <input
        {...props}
        className="w-full h-11 pl-10 pr-4 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 placeholder:text-muted-foreground"
      />
    </div>
  );
}

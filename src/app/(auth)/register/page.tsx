"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useAuthStore } from "@/lib/store/authStore";
import api from "@/lib/api";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Mail, LockKeyhole, ArrowRight, Loader2, User, Sparkles } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const { setAuth } = useAuthStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await api.post('/auth/register', { name, email, password });
      setAuth(res.data.user, res.data.token);
      toast.success("Account created successfully");
      router.push('/dashboard');
    } catch (err: any) {
      toast.error(err.response?.data?.error || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-base">
      {/* Left Pane - Visual */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-12 overflow-hidden bg-[#050811] border-r border-white/5">
        {/* Advanced Background Grid & Glows */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)] z-0" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-primary/20 blur-[120px] rounded-full pointer-events-none z-0" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/10 blur-[120px] rounded-full pointer-events-none z-0" />

        <div className="relative z-10 flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 group">
            <Image src="/logo.png" alt="ToolRadar Logo" width={32} height={32} className="rounded-lg object-contain" />
            <span className="font-display font-semibold text-xl tracking-tight text-white">
              ToolRadar <span className="text-primary">AI</span>
            </span>
          </Link>
        </div>

        {/* Floating Mock Elements */}
        <div className="relative z-10 flex-1 flex items-center justify-center pointer-events-none">
          <div className="relative w-full max-w-sm">
            {/* Main abstract card */}
            <div className="bg-surface/80 border border-white/10 rounded-2xl p-6 backdrop-blur-xl shadow-2xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full">
              <div className="flex items-center justify-between mb-6">
                <div className="w-24 h-4 bg-white/10 rounded-full" />
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-white/20 rounded-full" />
                  <div className="w-2 h-2 bg-white/20 rounded-full" />
                  <div className="w-2 h-2 bg-white/20 rounded-full" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="h-16 bg-white/5 rounded-xl" />
                <div className="h-16 bg-white/5 rounded-xl border border-primary/20 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-full bg-primary/10" />
                  <div className="absolute bottom-0 left-0 w-3/4 h-1 bg-primary rounded-r-full" />
                </div>
              </div>
              <div className="w-full h-24 bg-white/5 rounded-xl" />
            </div>

            {/* Floating badge */}
            <div className="absolute -left-8 -bottom-16 bg-surface border border-white/10 rounded-xl p-4 shadow-xl backdrop-blur-md animate-[bounce_5s_infinite]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Integration Ready</div>
                  <div className="text-xs text-muted-foreground">API Keys generated</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-lg mt-auto border-t border-white/10 pt-8">
          <h2 className="text-2xl font-bold leading-tight text-white mb-3 font-display">
            Stop searching. Start building.
          </h2>
          <p className="text-base text-white/60">
            Join thousands of developers using ToolRadar to discover, track, and integrate the exact AI tools they need to scale their products.
          </p>
        </div>
      </div>

      {/* Right Pane - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 lg:p-6 relative bg-[#050811]">
        {/* Primary Colored Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,theme(colors.primary.DEFAULT/0.05)_1px,transparent_1px),linear-gradient(to_bottom,theme(colors.primary.DEFAULT/0.05)_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_30%,transparent_100%)] z-0" />
        {/* Subtle primary glow behind the form */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/10 blur-[100px] rounded-full pointer-events-none z-0" />

        <Link href="/" className="lg:hidden absolute top-6 left-6 text-white/50 hover:text-white flex items-center gap-2 transition-colors z-20 text-sm font-medium">
          <ArrowRight className="w-4 h-4 rotate-180" /> Back
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-[360px] relative z-10"
        >
          {/* Form Container with Effect */}
          <div className="bg-black/60 backdrop-blur-2xl border border-white/10 rounded-xl p-6 shadow-2xl relative overflow-hidden">
            {/* Subtle Dotted Background inside container */}
            <div className="absolute inset-0 bg-[radial-gradient(theme(colors.white/0.05)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
            
            {/* Inner Corner Glows */}
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/20 blur-[50px] rounded-full pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-purple-500/10 blur-[50px] rounded-full pointer-events-none" />

            <div className="relative z-10 mb-5 text-center">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 border border-white/10 mb-4 backdrop-blur-sm">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <h1 className="font-display font-semibold text-xl mb-1 text-white tracking-tight">Create an account</h1>
              <p className="text-white/50 text-xs">Setup your free command center today.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 relative z-10">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-white/70 uppercase tracking-wider">Full Name</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-white/40">
                    <User className="w-3.5 h-3.5" />
                  </div>
                  <Input
                    type="text"
                    placeholder="Zohaib Khan"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-9 bg-black/50 border-white/10 focus:border-white/30 hover:border-white/20 transition-all h-9 rounded-md text-sm text-white placeholder:text-white/30"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-white/70 uppercase tracking-wider">Email</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-white/40">
                    <Mail className="w-3.5 h-3.5" />
                  </div>
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-9 bg-black/50 border-white/10 focus:border-white/30 hover:border-white/20 transition-all h-9 rounded-md text-sm text-white placeholder:text-white/30"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-white/70 uppercase tracking-wider">Password</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-white/40">
                    <LockKeyhole className="w-3.5 h-3.5" />
                  </div>
                  <Input
                    type="password"
                    placeholder="Create password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-9 bg-black/50 border-white/10 focus:border-white/30 hover:border-white/20 transition-all h-9 rounded-md text-sm text-white placeholder:text-white/30 tracking-widest"
                    minLength={6}
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-white text-black hover:bg-white/90 h-10 text-sm font-semibold rounded-md mt-2 transition-all"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  "Sign Up"
                )}
              </Button>
            </form>
          </div>

          <div className="mt-4 text-center text-xs text-white/50">
            Already have an account?{" "}
            <Link href="/login" className="text-white hover:underline transition-all">
              Sign in
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

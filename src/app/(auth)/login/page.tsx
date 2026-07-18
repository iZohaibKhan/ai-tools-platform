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
import { Mail, LockKeyhole, ArrowRight, Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { setAuth } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await api.post('/auth/login', { email, password });
      setAuth(res.data.user, res.data.token);
      toast.success("Successfully logged in");
      router.push('/dashboard');
    } catch (err: any) {
      toast.error(err.response?.data?.error || "Invalid credentials");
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
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 blur-[120px] rounded-full pointer-events-none z-0" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 blur-[120px] rounded-full pointer-events-none z-0" />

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
                <div className="w-8 h-4 bg-success/20 rounded-full" />
              </div>
              <div className="space-y-3">
                <div className="w-full h-2 bg-white/5 rounded-full" />
                <div className="w-4/5 h-2 bg-white/5 rounded-full" />
                <div className="w-full h-2 bg-white/5 rounded-full" />
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -right-8 -top-16 bg-surface border border-white/10 rounded-xl p-4 shadow-xl backdrop-blur-md animate-[bounce_4s_infinite]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center">
                  <div className="w-3 h-3 bg-success rounded-full animate-pulse" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">System Active</div>
                  <div className="text-xs text-muted-foreground">All nodes online</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-lg mt-auto border-t border-white/10 pt-8">
          <blockquote className="text-xl font-medium leading-relaxed text-white/80 mb-6 font-display">
            "ToolRadar has completely transformed how our team discovers and integrates new models. It’s like having an AI researcher on staff 24/7."
          </blockquote>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-semibold text-sm">
              ZK
            </div>
            <div>
              <div className="font-semibold text-white text-sm">Zohaib Khan</div>
              <div className="text-xs text-muted-foreground">Lead AI Engineer at LiveTalk</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Pane - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 relative bg-[#050811]">
        {/* Primary Colored Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,theme(colors.primary.DEFAULT/0.05)_1px,transparent_1px),linear-gradient(to_bottom,theme(colors.primary.DEFAULT/0.05)_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_30%,transparent_100%)] z-0" />
        {/* Subtle primary glow behind the form */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/10 blur-[100px] rounded-full pointer-events-none z-0" />

        <Link href="/" className="lg:hidden absolute top-8 left-8 text-white/50 hover:text-white flex items-center gap-2 transition-colors z-20 text-sm font-medium">
          <ArrowRight className="w-4 h-4 rotate-180" /> Back
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-[380px] relative z-10"
        >
          {/* Form Container with Effect */}
          <div className="bg-black/60 backdrop-blur-2xl border border-white/10 rounded-xl p-8 shadow-2xl relative overflow-hidden">
            {/* Subtle Dotted Background inside container */}
            <div className="absolute inset-0 bg-[radial-gradient(theme(colors.white/0.05)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
            
            {/* Inner Corner Glows */}
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/20 blur-[50px] rounded-full pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-purple-500/10 blur-[50px] rounded-full pointer-events-none" />

            <div className="relative z-10 mb-8 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-white/5 border border-white/10 mb-6 backdrop-blur-sm">
                <LockKeyhole className="w-5 h-5 text-white" />
              </div>
              <h1 className="font-display font-semibold text-2xl mb-2 text-white tracking-tight">Welcome back</h1>
              <p className="text-white/50 text-sm">Sign in to your ToolRadar account.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-white/70 uppercase tracking-wider">Email</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                    <Mail className="w-4 h-4" />
                  </div>
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 bg-black/50 border-white/10 focus:border-white/30 hover:border-white/20 transition-all h-11 rounded-lg text-sm text-white placeholder:text-white/30"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-medium text-white/70 uppercase tracking-wider">Password</label>
                  <Link href="#" className="text-xs text-white/50 hover:text-white transition-colors">Forgot?</Link>
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                    <LockKeyhole className="w-4 h-4" />
                  </div>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 bg-black/50 border-white/10 focus:border-white/30 hover:border-white/20 transition-all h-11 rounded-lg text-sm text-white placeholder:text-white/30 tracking-widest"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-white text-black hover:bg-white/90 h-11 text-sm font-semibold rounded-lg mt-2 transition-all"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>
          </div>

          <div className="mt-6 text-center text-sm text-white/50">
            Don't have an account?{" "}
            <Link href="/register" className="text-white hover:underline transition-all">
              Create one
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-base/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <Image src="/logo.png" alt="ToolRadar Logo" width={32} height={32} className="rounded-lg object-contain" />
          <span className="font-display font-semibold text-lg tracking-tight text-foreground">
            ToolRadar <span className="text-primary">AI</span>
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-2 bg-surface/50 border border-white/5 p-1 rounded-full backdrop-blur-md">
          <Link href="#features" className="text-muted-foreground hover:text-white px-4 py-1.5 rounded-full text-sm font-medium transition-all hover:bg-white/5">Features</Link>
          <Link href="#how-it-works" className="text-muted-foreground hover:text-white px-4 py-1.5 rounded-full text-sm font-medium transition-all hover:bg-white/5">How it Works</Link>
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center gap-4">
          <Link href="/login" className="hidden sm:block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Sign In
          </Link>
          <Link href="/register">
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-white rounded-full shadow-[0_0_15px_rgba(99,102,241,0.3)] transition-all hover:shadow-[0_0_25px_rgba(99,102,241,0.5)]">
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

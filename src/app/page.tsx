"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-base text-foreground relative overflow-hidden flex flex-col pt-16">
        {/* Background Effects */}
        <div className="absolute top-0 left-0 w-full h-[800px] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none mix-blend-overlay" />
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute top-40 -right-40 w-[500px] h-[500px] bg-accent/10 blur-[150px] rounded-full pointer-events-none" />

        {/* Hero Content */}
        <section className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-12 pb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-center justify-center mb-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-medium text-white/80">ToolRadar AI v2.0 is now live</span>
            </div>
            
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-br from-white via-white/90 to-white/40 bg-clip-text text-transparent max-w-4xl leading-[1.1]">
              The intelligent command center for <span className="text-primary/90">AI Tools</span>.
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-body mb-10 leading-relaxed">
              Discover, track, and securely integrate the world's most powerful models and applications. Stop searching, start building.
            </p>
          </motion.div>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/register">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 h-14 text-lg rounded-full shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] group">
                Start for free
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline" className="px-8 h-14 text-lg rounded-full border-white/10 hover:bg-white/5 bg-glass backdrop-blur-sm text-white/90">
                Explore platform
              </Button>
            </Link>
          </motion.div>
        </section>

        {/* Feature Highlights Grid */}
        <section id="features" className="relative z-10 max-w-7xl mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Everything you need to scale</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">A unified ecosystem designed to eliminate context switching and streamline your AI integration workflow.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="group bg-surface/40 border border-white/5 hover:border-primary/50 p-8 rounded-3xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(99,102,241,0.15)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[40px] group-hover:bg-primary/20 transition-colors" />
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary mb-6 border border-primary/20">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </div>
              <h3 className="font-semibold text-xl mb-3 text-white group-hover:text-primary transition-colors">Smart Discovery</h3>
              <p className="text-muted-foreground leading-relaxed">Our semantic search engine automatically finds AI tools matching your exact use-case, tech stack, and budget constraints.</p>
            </div>
            
            {/* Card 2 */}
            <div className="group bg-surface/40 border border-white/5 hover:border-accent/50 p-8 rounded-3xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(34,211,238,0.15)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-[40px] group-hover:bg-accent/20 transition-colors" />
              <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center text-accent mb-6 border border-accent/20">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="font-semibold text-xl mb-3 text-white group-hover:text-accent transition-colors">Real-time Radar</h3>
              <p className="text-muted-foreground leading-relaxed">Configure custom alerts and get notified the exact second a new game-changing model or tool drops in your category.</p>
            </div>

            {/* Card 3 */}
            <div className="group bg-surface/40 border border-white/5 hover:border-success/50 p-8 rounded-3xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(16,185,129,0.15)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-success/10 rounded-full blur-[40px] group-hover:bg-success/20 transition-colors" />
              <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center text-success mb-6 border border-success/20">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              </div>
              <h3 className="font-semibold text-xl mb-3 text-white group-hover:text-success transition-colors">Secure Vault</h3>
              <p className="text-muted-foreground leading-relaxed">Manage API keys, environment variables, and access permissions securely in one centralized, encrypted location.</p>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="relative z-10 max-w-7xl mx-auto px-6 py-24 border-t border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Built for speed and precision</h2>
              <p className="text-lg text-muted-foreground mb-8">Stop wasting hours browsing fragmented directories. ToolRadar acts as your automated research assistant.</p>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm">1</div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-1">Define your stack</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">Tell Radar what languages and frameworks you use, and what problems you're trying to solve.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm">2</div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-1">Review matches</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">Get a curated list of tools with exact pricing, integration difficulty, and community sentiment.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm">3</div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-1">Integrate instantly</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">Access official SDKs, community wrappers, and boilerplate code directly from the dashboard.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-accent/30 rounded-3xl blur-[80px]" />
              <div className="relative bg-surface/80 border border-white/20 rounded-3xl overflow-hidden shadow-2xl aspect-square flex items-center justify-center p-8 backdrop-blur-xl">
                <div className="w-full h-full border border-white/10 rounded-2xl bg-base flex flex-col p-6 shadow-inner relative overflow-hidden">
                  
                  {/* Subtle Grid Background for the mock UI */}
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 mix-blend-overlay z-0" />
                  
                  {/* Mock UI Header */}
                  <div className="w-full flex items-center justify-between mb-8 relative z-10">
                    <div className="w-32 h-6 bg-white/10 rounded-full" />
                    <div className="flex gap-2">
                      <div className="w-6 h-6 bg-primary/20 rounded-full" />
                      <div className="w-6 h-6 bg-white/10 rounded-full" />
                    </div>
                  </div>

                  {/* Mock UI Cards */}
                  <div className="flex gap-4 mb-6 relative z-10">
                    <div className="w-1/3 h-28 bg-white/5 border border-white/10 rounded-xl flex flex-col p-3 justify-between">
                      <div className="w-8 h-8 bg-white/10 rounded-md" />
                      <div className="w-full h-2 bg-white/10 rounded-full" />
                    </div>
                    <div className="w-1/3 h-28 bg-primary/10 border border-primary/30 rounded-xl flex flex-col p-3 justify-between relative shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                      <div className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
                      <div className="w-8 h-8 bg-primary/20 rounded-md flex items-center justify-center text-primary text-xs font-bold">AI</div>
                      <div className="w-full h-2 bg-primary/40 rounded-full" />
                    </div>
                    <div className="w-1/3 h-28 bg-white/5 border border-white/10 rounded-xl flex flex-col p-3 justify-between">
                      <div className="w-8 h-8 bg-white/10 rounded-md" />
                      <div className="w-full h-2 bg-white/10 rounded-full" />
                    </div>
                  </div>

                  {/* Mock UI Main Area with Radar */}
                  <div className="w-full flex-1 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center relative overflow-hidden z-10">
                    <div className="w-24 h-24 rounded-full border border-primary/20 flex items-center justify-center relative">
                       <div className="absolute inset-0 border border-primary/40 animate-radar-ping rounded-full" />
                       <div className="w-4 h-4 bg-primary rounded-full shadow-[0_0_10px_rgba(99,102,241,1)]" />
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="relative z-10 max-w-5xl mx-auto px-6 py-24 text-center">
          <div className="bg-gradient-to-br from-surface to-surface/40 border border-white/10 rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Ready to upgrade your stack?</h2>
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">Join thousands of developers building the future faster with ToolRadar AI.</p>
              <Link href="/register">
                <Button size="lg" className="bg-primary text-white hover:bg-primary/90 px-10 h-14 text-lg rounded-full shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all hover:shadow-[0_0_40px_rgba(99,102,241,0.6)]">
                  Create your free account
                </Button>
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

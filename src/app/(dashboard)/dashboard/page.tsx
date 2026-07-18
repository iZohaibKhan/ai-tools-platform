"use client";

import { useState } from "react";
import { CategoryFilterBar } from "@/components/tools/CategoryFilterBar";
import { ToolGrid } from "@/components/tools/ToolGrid";
import { AIRecommendations } from "@/components/ai/AIRecommendations";
import { AutoAddToolModal } from "@/components/tools/AutoAddToolModal";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { Sparkles, ListFilter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function DashboardPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sort, setSort] = useState("newest");
  const [isAutoAddOpen, setIsAutoAddOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: totalTools } = useQuery({
    queryKey: ['tools-count'],
    queryFn: async () => {
      const res = await api.get('/tools', { params: { limit: 1 } });
      return res.data.total;
    }
  });

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative py-8 px-6 md:px-8 rounded-3xl overflow-hidden border border-white/10 bg-black/40 shadow-2xl">
        {/* Animated Background Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent opacity-60" />
        <div className="absolute -top-[500px] -left-[500px] w-[1000px] h-[1000px] bg-primary/20 rounded-full blur-[120px] opacity-30 mix-blend-screen animate-pulse" />
        <div className="absolute -bottom-[500px] -right-[500px] w-[1000px] h-[1000px] bg-accent/20 rounded-full blur-[120px] opacity-30 mix-blend-screen animate-pulse" style={{ animationDelay: '2s' }} />

        <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none overflow-hidden mix-blend-overlay">
          <div className="w-[150%] md:w-[600px] aspect-square border-2 border-white/20 rounded-full animate-radar-pulse" />
          <div className="w-[100%] md:w-[400px] aspect-square border border-white/30 rounded-full animate-radar-pulse absolute" style={{ animationDelay: '1s' }} />
          <div className="w-[50%] md:w-[200px] aspect-square border border-white/40 rounded-full animate-radar-pulse absolute" style={{ animationDelay: '2s' }} />
        </div>
        
        <div className="relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-2">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-[10px] font-mono tracking-widest uppercase text-white/70">Live Monitoring</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-xl">
            AI Tool <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-accent animate-gradient-x">Intelligence</span>
          </h1>
          <p className="text-white/60 text-base md:text-lg max-w-2xl mx-auto font-light">
            Continuously analyzing 2,400+ sources to bring you the most accurate and up-to-date AI ecosystem data.
          </p>
          
          <div className="pt-2">
            <button
              onClick={() => setIsAutoAddOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-black hover:bg-white/90 rounded-xl font-medium transition-all hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.2)] group relative overflow-hidden"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm">Automate Tool Extraction</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-700 skew-x-12" />
          </button>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-10">
          {[
            { label: 'Tools Indexed', value: totalTools || 0, color: 'from-blue-600/20 to-cyan-500/5', border: 'border-blue-500/20', text: 'text-blue-400', glow: 'group-hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]' },
            { label: 'New This Week', value: 23, color: 'from-emerald-600/20 to-teal-500/5', border: 'border-emerald-500/20', text: 'text-emerald-400', glow: 'group-hover:shadow-[0_0_30px_rgba(16,185,129,0.3)]' },
            { label: 'Updates Detected', value: 142, color: 'from-purple-600/20 to-pink-500/5', border: 'border-purple-500/20', text: 'text-purple-400', glow: 'group-hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]' },
            { label: 'Accuracy Score', value: '98.7%', color: 'from-amber-600/20 to-orange-500/5', border: 'border-amber-500/20', text: 'text-amber-400', glow: 'group-hover:shadow-[0_0_30px_rgba(245,158,11,0.3)]' }
          ].map((stat, i) => (
            <div key={i} className={`group relative bg-black/50 backdrop-blur-2xl border ${stat.border} rounded-2xl p-6 flex flex-col items-center justify-center hover:-translate-y-1.5 transition-all duration-500 overflow-hidden ${stat.glow}`}>
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-40 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className={`font-display text-4xl md:text-5xl font-black ${stat.text} mb-3 drop-shadow-md z-10 group-hover:scale-110 transition-transform duration-500`}>
                {stat.value}
              </div>
              <div className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/60 font-semibold z-10 group-hover:text-white/90 transition-colors duration-300 text-center">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Grid */}
      <section className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto] items-center gap-4 w-full">
          <div className="min-w-0 w-full">
            <CategoryFilterBar 
              activeCategory={activeCategory} 
              onSelect={setActiveCategory} 
            />
          </div>
          
          <div className="w-full md:w-auto min-w-[160px] shrink-0 z-10">
            <Select value={sort} onValueChange={(val) => setSort(val || "newest")}>
              <SelectTrigger className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-full h-[52px] px-5 hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-2 font-medium">
                  <ListFilter className="w-4 h-4 text-white/60" />
                  <SelectValue placeholder="Sort by" />
                </div>
              </SelectTrigger>
              <SelectContent className="bg-surface/95 backdrop-blur-xl border-white/10 rounded-2xl shadow-2xl">
                <SelectItem value="newest" className="rounded-xl my-1">Newest First</SelectItem>
                <SelectItem value="popular" className="rounded-xl my-1">Most Popular</SelectItem>
                <SelectItem value="alpha" className="rounded-xl my-1">Alphabetical</SelectItem>
                <SelectItem value="free" className="rounded-xl my-1">Free First</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <ToolGrid category={activeCategory} sort={sort} />
      </section>

      {/* AI Recommendations */}
      <section className="pt-12 mt-8 relative">
        <div className="absolute top-0 left-0 right-0 flex items-center justify-center">
          <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute w-1/2 h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent blur-[2px]" />
        </div>
        <AIRecommendations />
      </section>

      <AutoAddToolModal 
        isOpen={isAutoAddOpen} 
        onClose={() => setIsAutoAddOpen(false)} 
        onSuccess={(tool) => {
          queryClient.invalidateQueries({ queryKey: ['tools'] });
          queryClient.invalidateQueries({ queryKey: ['tools-count'] });
        }}
      />
    </div>
  );
}

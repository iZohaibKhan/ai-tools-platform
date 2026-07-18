"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { Tool } from "@/types";
import { ToolDetailTabs } from "@/components/tools/ToolDetailTabs";
import { AISummaryCard } from "@/components/ai/AISummaryCard";
import { QuickAsk } from "@/components/ai/QuickAsk";
import { CATEGORY_COLORS } from "@/components/tools/ToolCard";
import { Star, ExternalLink, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ToolCard } from "@/components/tools/ToolCard";

export default function ToolDetailPage({ params }: { params: { id: string } }) {
  const [isFav, setIsFav] = useState(false);

  // Fetch tool details
  const { data: tool, isLoading } = useQuery<Tool>({
    queryKey: ['tool', params.id],
    queryFn: async () => {
      const res = await api.get(`/tools/${params.id}`);
      return res.data;
    }
  });

  // Record history visit on mount
  useEffect(() => {
    if (params.id) {
      api.post(`/history/${params.id}`).catch(() => { });
    }
  }, [params.id]);

  // Sync initial favorite status
  useEffect(() => {
    if (tool) {
      setIsFav(tool.isFavorited || false);
    }
  }, [tool]);

  // Fetch Similar Tools (mocking by passing current tool to recommendation)
  const { data: similarTools } = useQuery({
    queryKey: ['similar-tools', params.id],
    queryFn: async () => {
      const res = await api.post('/ai/recommend', { historyToolIds: [params.id] });
      return res.data;
    },
    enabled: !!tool
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!tool) {
    return (
      <div className="text-center py-24">
        <h2 className="text-2xl font-bold mb-4">Tool not found</h2>
        <Link href="/dashboard" className="text-primary hover:underline">Return to Dashboard</Link>
      </div>
    );
  }

  const catColor = CATEGORY_COLORS[tool.category] || '#6366F1';

  const toggleFavorite = async () => {
    try {
      if (isFav) {
        await api.delete(`/favorites/${tool.id}`);
        setIsFav(false);
        toast.success(`Removed from favorites`);
      } else {
        await api.post(`/favorites/${tool.id}`);
        setIsFav(true);
        toast.success(`Added to favorites`);
      }
    } catch {
      toast.error('Failed to update favorites.');
    }
  };

  return (
    <div className="pb-24 w-full">
      {/* Edge-to-Edge Background Banner */}
      <div
        className="h-48 md:h-64 w-full relative"
        style={{
          background: `linear-gradient(to bottom, ${catColor}40, ${catColor}10)`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-base to-transparent" />
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 h-full relative">
          <Link href="/dashboard" className="absolute top-6 left-4 sm:left-6 lg:left-8 inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors group bg-black/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back
          </Link>
        </div>
      </div>

      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 relative -mt-16 sm:-mt-20">

        {/* Floating Profile Header */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start md:items-end mb-12">
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 shrink-0 rounded-3xl shadow-2xl border-4 border-base overflow-hidden bg-base">
            <div 
              className="absolute inset-0 flex items-center justify-center font-display font-bold text-6xl" 
              style={{ backgroundColor: `${catColor}15`, color: catColor }}
            >
              {tool.name.charAt(0)}
            </div>
          </div>

          <div className="flex-1 space-y-4 md:mb-2 w-full">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold px-3 py-1 rounded-full border border-white/10 bg-white/10 backdrop-blur-md text-foreground">
                {tool.category}
              </span>
              <span className={`text-xs font-semibold px-3 py-1 rounded-full border backdrop-blur-md ${tool.pricingModel === 'Free' ? 'bg-success/20 border-success/30 text-success' : 'bg-white/5 border-white/10 text-muted-foreground'}`}>
                {tool.pricingModel}
              </span>
              {tool.isNew && (
                <span className="text-xs font-semibold px-3 py-1 rounded-full border border-accent/30 bg-accent/20 backdrop-blur-md text-accent">
                  New Release
                </span>
              )}
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h1 className="font-display font-bold text-4xl sm:text-5xl text-foreground tracking-tight mb-2">
                  {tool.name}
                </h1>
                <div className="text-sm text-muted-foreground flex flex-wrap items-center gap-3 font-medium">
                  <span>By <span className="text-foreground">{tool.company}</span></span>
                  <span className="w-1 h-1 rounded-full bg-border" />
                  <span>Updated {new Date(tool.lastUpdated).toLocaleDateString()}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 shrink-0">
                <Button
                  variant="outline"
                  size="lg"
                  className={`rounded-xl font-semibold transition-colors h-12 ${isFav ? 'bg-warning/10 border-warning/30 text-warning hover:bg-warning/20' : 'bg-surface border-white/10 hover:bg-white/5 text-foreground'}`}
                  onClick={toggleFavorite}
                >
                  <Star className={`w-5 h-5 mr-2 ${isFav ? "fill-warning" : ""}`} />
                  {isFav ? "Saved" : "Save"}
                </Button>
                <a
                  href={tool.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25"
                >
                  Visit Website <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Content Area */}
        <ToolDetailTabs tool={tool} />

        {/* Similar Tools - Full Width Bottom Row */}
        {similarTools && similarTools.length > 0 && (
          <div className="mt-24 pt-12 relative">
            <div className="absolute top-0 left-0 right-0 flex items-center justify-center">
              <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              <div className="absolute w-1/2 h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent blur-[2px]" />
            </div>
            <h3 className="font-semibold text-2xl mb-8 text-foreground flex items-center gap-3">
              More like this
            </h3>
            <div className="flex flex-col">
              {Array.from({ length: Math.ceil(similarTools.length / 3) }).map((_, rowIdx) => {
                const rowTools = similarTools.slice(rowIdx * 3, (rowIdx + 1) * 3);
                return (
                  <div key={rowIdx} className="flex flex-col">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {rowTools.map((st: Tool) => (
                        <ToolCard key={st.id} tool={st} />
                      ))}
                    </div>
                    {rowIdx < Math.ceil(similarTools.length / 3) - 1 && (
                      <div className="w-full flex items-center justify-center my-10 relative">
                        <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                        <div className="absolute w-1/2 h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent blur-[2px]" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

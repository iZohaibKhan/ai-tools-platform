import { Tool } from "@/types";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Star, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import api from "@/lib/api";
import { useState } from "react";
import { toast } from "sonner";

export const CATEGORY_COLORS: Record<string, string> = {
  'LLMs': '#6366F1',
  'Image Gen': '#EC4899',
  'Code Tools': '#22D3EE',
  'Audio/Video': '#F59E0B',
  'Productivity': '#10B981',
  'Research': '#8B5CF6',
  'Data & Analytics': '#F97316',
  'Writing': '#14B8A6',
  'Agent Frameworks': '#EF4444',
};

export function ToolCard({ tool, index = 0 }: { tool: Tool; index?: number }) {
  const [isFav, setIsFav] = useState(tool.isFavorited || false);
  const catColor = CATEGORY_COLORS[tool.category] || '#6366F1';

  const toggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault(); // prevent Link click
    try {
      if (isFav) {
        await api.delete(`/favorites/${tool.id}`);
        setIsFav(false);
        toast.success(`Removed ${tool.name} from favorites`);
      } else {
        await api.post(`/favorites/${tool.id}`);
        setIsFav(true);
        toast.success(`Added ${tool.name} to favorites`);
      }
    } catch (error) {
      toast.error('Failed to update favorites. Are you logged in?');
    }
  };

  const pricingColor =
    tool.pricingModel === 'Free' ? 'bg-success/10 text-success border-success/20' :
      tool.pricingModel === 'Freemium' ? 'bg-accent/10 text-accent border-accent/20' :
        tool.pricingModel === 'Paid' ? 'bg-warning/10 text-warning border-warning/20' :
          'bg-white/5 text-muted-foreground border-white/10';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: "easeOut" }}
      className="h-full"
    >
      <Link href={`/tools/${tool.id}`} className="block h-full">
        <Card className="group bg-surface border border-white/10 rounded-2xl h-full flex flex-col hover:border-white/20 transition-all duration-300 shadow-sm hover:shadow-md relative overflow-hidden">

          {/* Grid Background (Appears on Hover) */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-all duration-700 pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(to right, ${catColor} 1px, transparent 1px), linear-gradient(to bottom, ${catColor} 1px, transparent 1px)`,
              backgroundSize: `${24 + (index % 4) * 8}px ${24 + (index % 4) * 8}px`,
              backgroundPosition: `${(index * 12) % 30}px ${(index * 8) % 30}px`,
              maskImage: 'radial-gradient(circle at top left, black, transparent 80%)',
              WebkitMaskImage: 'radial-gradient(circle at top left, black, transparent 80%)'
            }}
          />

          {/* Subtle Hover Glow */}
          <div
            className="absolute -top-12 -right-12 w-32 h-32 blur-[40px] opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
            style={{ backgroundColor: catColor }}
          />

          <CardHeader className="flex flex-row items-start justify-between pb-3 pt-5 px-5 relative z-10">
            <div className="flex flex-col gap-3 flex-1 min-w-0 pr-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className="text-[10px] uppercase tracking-widest font-semibold px-2.5 py-0.5 rounded-full border w-fit"
                  style={{ color: catColor, backgroundColor: `${catColor}10`, borderColor: `${catColor}20` }}
                >
                  {tool.category}
                </span>
                {tool.isNew && (
                  <span className="bg-accent/10 border border-accent/20 text-accent text-[10px] uppercase tracking-widest font-semibold px-2 py-0.5 rounded-full shrink-0">
                    NEW
                  </span>
                )}
              </div>
              <div className="flex gap-3 items-center min-w-0">
                <div
                  className="h-10 w-10 rounded-xl flex items-center justify-center font-display font-bold text-lg border transition-transform duration-300 group-hover:scale-105 shadow-sm shrink-0"
                  style={{
                    backgroundColor: `${catColor}15`,
                    borderColor: `${catColor}20`,
                    color: catColor
                  }}
                >
                  {tool.name.charAt(0)}
                </div>
                <div className="flex flex-col min-w-0">
                  <h3 className="font-semibold text-foreground text-base truncate transition-colors" title={tool.name}>
                    {tool.name}
                  </h3>
                  <span className="text-muted-foreground text-xs truncate">by {tool.company}</span>
                </div>
              </div>
            </div>

            <button
              onClick={toggleFavorite}
              className="mt-1 p-1.5 rounded-md hover:bg-white/5 border border-transparent hover:border-white/10 transition-all z-20 shrink-0"
              aria-label="Favorite"
            >
              <Star className={`w-4 h-4 transition-colors ${isFav ? 'fill-warning text-warning' : 'text-muted-foreground group-hover:text-foreground'}`} />
            </button>
          </CardHeader>

          <CardContent className="flex-1 pt-1 px-5 relative z-10">
            <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
              {tool.shortDescription}
            </p>
          </CardContent>

          <CardFooter className="pt-4 pb-5 px-5 border-t border-white/5 flex justify-between items-center text-xs relative z-10 mt-auto bg-white/[0.02]">
            <span className={`px-2 py-1 rounded-md font-medium border ${pricingColor}`}>
              {tool.pricingModel}
            </span>
            <div className="flex items-center text-muted-foreground font-medium group-hover:text-foreground transition-colors">
              <span className="mr-1">Explore</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </CardFooter>
        </Card>
      </Link>
    </motion.div>
  );
}

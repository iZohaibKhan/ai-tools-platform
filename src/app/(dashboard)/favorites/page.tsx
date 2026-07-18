"use client";

import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { ToolCard } from "@/components/tools/ToolCard";
import { SkeletonCard } from "@/components/shared/SkeletonCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { Star } from "lucide-react";
import { Tool } from "@/types";

export default function FavoritesPage() {
  const { data: favorites, isLoading } = useQuery<Tool[]>({
    queryKey: ['favorites'],
    queryFn: async () => {
      const res = await api.get('/favorites');
      return res.data;
    }
  });

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl text-muted-foreground">Saved Tools</h2>
          <p className="text-sm text-secondary">Tools you've starred for quick access</p>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : !favorites || favorites.length === 0 ? (
        <EmptyState 
          icon={Star}
          title="No favorites yet"
          description="Star tools from the dashboard or tool details page to save them here for quick access later."
          actionText="Discover Tools"
          actionHref="/dashboard"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((tool, idx) => (
            <ToolCard key={tool.id} tool={tool} index={idx} />
          ))}
        </div>
      )}
    </div>
  );
}

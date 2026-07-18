"use client";

import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { ToolCard } from "@/components/tools/ToolCard";
import { SkeletonCard } from "@/components/shared/SkeletonCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { Clock, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Tool } from "@/types";

export default function HistoryPage() {
  const { data: history, isLoading, refetch } = useQuery<Tool[]>({
    queryKey: ['history'],
    queryFn: async () => {
      const res = await api.get('/history');
      return res.data;
    }
  });

  const handleClearHistory = async () => {
    try {
      await api.delete('/history');
      toast.success("History cleared");
      refetch();
    } catch {
      toast.error("Failed to clear history");
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl text-muted-foreground">Recently Viewed</h2>
          <p className="text-sm text-secondary">Your tool browsing history</p>
        </div>

        {history && history.length > 0 && (
          <Button variant="ghost" className="text-danger hover:text-danger hover:bg-danger/10 gap-2" onClick={handleClearHistory}>
            <Trash2 className="w-4 h-4" /> Clear History
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : !history || history.length === 0 ? (
        <EmptyState 
          icon={Clock}
          title="No history yet"
          description="Tools you view will appear here so you can easily find them again."
          actionText="Discover Tools"
          actionHref="/dashboard"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {history.map((tool, idx) => (
            <ToolCard key={tool.id} tool={tool} index={idx} />
          ))}
        </div>
      )}
    </div>
  );
}

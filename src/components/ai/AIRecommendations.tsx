"use client";

import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { ToolCard } from '../tools/ToolCard';
import { SkeletonCard } from '../shared/SkeletonCard';
import { Sparkles } from 'lucide-react';
import { useAuthStore } from '@/lib/store/authStore';

export function AIRecommendations() {
  const { isAuthenticated } = useAuthStore();

  const { data: tools, isLoading, error } = useQuery({
    queryKey: ['ai-recommendations'],
    queryFn: async () => {
      // Get history first if authenticated
      let historyToolIds: string[] = [];
      if (isAuthenticated) {
        try {
          const historyRes = await api.get('/history');
          historyToolIds = historyRes.data.map((h: any) => h.id).slice(0, 5);
        } catch (e) {
          // ignore
        }
      }

      const res = await api.post('/ai/recommend', { historyToolIds });
      return res.data;
    },
    staleTime: 5 * 60 * 1000, // 5 mins
  });

  if (error) return null; // Silently fail/hide if AI recommendation fails

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles className="w-5 h-5 text-primary" />
        <h2 className="text-xl font-display font-semibold">AI Pick for You</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
        {isLoading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : (
          tools?.map((tool: any, idx: number) => (
            <div key={tool.id} className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent opacity-20 group-hover:opacity-40 rounded-xl blur transition duration-500" />
              <ToolCard tool={tool} index={idx} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

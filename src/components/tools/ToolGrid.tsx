"use client";

import { useInfiniteQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import api from '@/lib/api';
import { ToolCard } from './ToolCard';
import { SkeletonCard } from '../shared/SkeletonCard';
import { ToolsResponse } from '@/types';

interface ToolGridProps {
  category?: string;
  search?: string;
  sort?: string;
}

export function ToolGrid({ category = 'All', search = '', sort = 'newest' }: ToolGridProps) {
  const { data, isLoading, error, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ['tools', { category, search, sort }],
    queryFn: async ({ pageParam }) => {
      const res = await api.get('/tools', {
        params: { category, search, sort, limit: 12, page: pageParam }
      });
      return res.data as ToolsResponse;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.totalPages) {
        return lastPage.page + 1;
      }
      return undefined;
    }
  });

  const tools = data ? data.pages.flatMap((page) => page.tools) : [];

  if (error) {
    return (
      <div className="py-12 text-center text-danger border border-danger/20 bg-danger/5 rounded-xl">
        <p>Failed to load tools. Please try again later.</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (!data || tools.length === 0) {
    return (
      <div className="py-24 text-center border border-white/8 bg-surface rounded-xl flex flex-col items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-glass flex items-center justify-center mb-4">
          <span className="text-2xl">📡</span>
        </div>
        <h3 className="text-xl font-display font-semibold mb-2">No Signal</h3>
        <p className="text-muted-foreground max-w-md">
          No AI tools found matching your criteria. Try adjusting your filters or searching for something else.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col">
        {Array.from({ length: Math.ceil(tools.length / 3) }).map((_, rowIdx) => {
          const rowTools = tools.slice(rowIdx * 3, (rowIdx + 1) * 3);
          return (
            <div key={rowIdx} className="flex flex-col">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rowTools.map((tool, idx) => (
                  <ToolCard key={tool.id} tool={tool} index={rowIdx * 3 + idx} />
                ))}
              </div>
              {rowIdx < Math.ceil(tools.length / 3) - 1 && (
                <div className="w-full flex items-center justify-center my-10 relative">
                  <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  <div className="absolute w-1/2 h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent blur-[2px]" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {hasNextPage && (
        <div className="flex justify-center mt-4">
          <button 
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="px-6 py-2.5 rounded-full bg-glass border border-white/10 hover:bg-white/5 transition-colors text-sm font-medium flex items-center gap-2"
          >
            {isFetchingNextPage ? (
              <div className="flex items-center gap-3 py-0.5">
                <div className="relative flex items-center justify-center w-6 h-6">
                  {/* Spinning Outer Ring */}
                  <motion.div 
                    animate={{ rotate: 360 }} 
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 rounded-full border-2 border-primary/20 border-t-primary"
                  />
                  {/* Application Logo Structure */}
                  <div className="w-4 h-4 rounded-full border-[1.5px] border-primary flex items-center justify-center relative overflow-hidden">
                    <motion.div 
                      animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute inset-0 bg-primary/40 rounded-full" 
                    />
                    <div className="w-1.5 h-1.5 bg-primary rounded-full relative z-10" />
                  </div>
                </div>
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-semibold tracking-wide">
                  Discovering...
                </span>
              </div>
            ) : (
              'Load More Tools'
            )}
          </button>
        </div>
      )}
    </div>
  );
}

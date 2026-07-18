"use client";

import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { Card, CardContent, CardHeader } from '../ui/card';
import { Bot, RefreshCw } from 'lucide-react';
import { Button } from '../ui/button';

interface AISummaryCardProps {
  toolId: string;
}

export function AISummaryCard({ toolId }: AISummaryCardProps) {
  const { data, isLoading, refetch, isFetching } = useQuery({
    queryKey: ['ai-summary', toolId],
    queryFn: async () => {
      const res = await api.post('/ai/summary', { toolId });
      return res.data.summary;
    },
    staleTime: Infinity,
  });

  return (
    <Card className="bg-surface border-white/10 rounded-2xl shadow-sm overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-primary/50 to-primary" />
      <CardHeader className="flex flex-row items-center justify-between pb-2 pt-6 px-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
            <Bot className="w-4 h-4" />
          </div>
          <h3 className="font-semibold text-lg text-foreground">AI Analysis</h3>
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          <RefreshCw className={`w-4 h-4 ${isFetching ? 'animate-spin text-primary' : ''}`} />
        </Button>
      </CardHeader>
      
      <CardContent className="px-6 pb-6 pt-2">
        {isLoading ? (
          <div className="space-y-3">
            <div className="h-3 w-full bg-white/5 rounded-full animate-pulse" />
            <div className="h-3 w-[90%] bg-white/5 rounded-full animate-pulse" style={{ animationDelay: '150ms' }} />
            <div className="h-3 w-[80%] bg-white/5 rounded-full animate-pulse" style={{ animationDelay: '300ms' }} />
          </div>
        ) : (
          <p className="text-sm text-muted-foreground leading-relaxed">
            {data || "Failed to generate AI analysis. Please try again."}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

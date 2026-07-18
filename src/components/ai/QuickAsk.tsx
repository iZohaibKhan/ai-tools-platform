"use client";

import { useState } from "react";
import api from "@/lib/api";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Send, MessageSquare } from "lucide-react";

interface QuickAskProps {
  toolId: string;
}

export function QuickAsk({ toolId }: QuickAskProps) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || isLoading) return;

    setIsLoading(true);
    setAnswer(null);

    try {
      const res = await api.post('/ai/quick-ask', { toolId, question });
      setAnswer(res.data.answer);
    } catch (error) {
      setAnswer("Sorry, I couldn't answer that right now.");
    } finally {
      setIsLoading(false);
      setQuestion("");
    }
  };

  return (
    <Card className="bg-surface border-white/10 rounded-2xl shadow-sm overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-accent/50 to-accent" />
      <CardHeader className="flex flex-row items-center gap-3 pb-2 pt-6 px-6">
        <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
          <MessageSquare className="w-4 h-4" />
        </div>
        <h3 className="font-semibold text-lg text-foreground">Quick Ask</h3>
      </CardHeader>
      
      <CardContent className="px-6 pb-6 pt-2">
        <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
          <Input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g. 'Is this good for beginners?'"
            className="bg-white/5 border-white/10 h-10 rounded-lg text-sm focus-visible:ring-1 focus-visible:ring-accent"
            disabled={isLoading}
          />
          <Button type="submit" disabled={isLoading || !question.trim()} className="h-10 w-10 shrink-0 bg-accent text-accent-foreground hover:bg-accent/90 rounded-lg transition-colors">
            <Send className="w-4 h-4" />
          </Button>
        </form>

        {isLoading && (
          <div className="bg-white/5 p-3 rounded-lg flex items-center gap-2 w-fit">
            <div className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" />
            <div className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
            <div className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
          </div>
        )}

        {answer && !isLoading && (
          <div className="bg-accent/10 p-4 rounded-lg border border-accent/20 text-sm text-foreground leading-relaxed relative mt-2">
            {answer}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

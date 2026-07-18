"use client";

import { Tool } from "@/types";
import { Check, Sparkles, LayoutDashboard, Cpu, CreditCard, History } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AISummaryCard } from "../ai/AISummaryCard";
import { QuickAsk } from "../ai/QuickAsk";

export function ToolDetailTabs({ tool }: { tool: Tool }) {
  return (
    <div className="w-full mt-2">
      {/* Explicitly add flex-col to prevent side-by-side rendering bug if data-horizontal fails */}
      <Tabs defaultValue="overview" className="w-full space-y-8 flex flex-col">
        
        {/* Horizontal Navigation */}
        <div className="border-b border-white/10 pb-px">
          <TabsList variant="line" className="gap-6 justify-start w-full overflow-x-auto overflow-y-hidden px-1">
            <TabsTrigger value="overview" className="text-base h-12 gap-2 data-active:text-primary data-active:after:bg-primary">
              <LayoutDashboard className="w-4 h-4" /> Overview
            </TabsTrigger>
            <TabsTrigger value="ai-insights" className="text-base h-12 gap-2 data-active:text-accent data-active:after:bg-accent">
              <Cpu className="w-4 h-4" /> AI Insights
            </TabsTrigger>
            <TabsTrigger value="pricing" className="text-base h-12 gap-2 data-active:text-success data-active:after:bg-success">
              <CreditCard className="w-4 h-4" /> Pricing
            </TabsTrigger>
            <TabsTrigger value="changelog" className="text-base h-12 gap-2 data-active:text-warning data-active:after:bg-warning">
              <History className="w-4 h-4" /> Changelog
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Tab 1: Overview */}
        <TabsContent value="overview" className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <section className="bg-surface border border-white/10 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h3 className="font-semibold text-xl mb-4 text-foreground">About {tool.name}</h3>
            <p className="text-muted-foreground leading-relaxed text-base whitespace-pre-wrap">
              {tool.fullDescription}
            </p>
          </section>

          <section>
            <h3 className="font-semibold text-xl mb-6 text-foreground flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Key Features
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tool.features.map((feat, i) => (
                <div key={i} className="flex items-start gap-3 p-5 rounded-xl border border-white/5 bg-white/5 shadow-sm">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground leading-relaxed">{feat}</span>
                </div>
              ))}
            </div>
          </section>
        </TabsContent>

        {/* Tab 2: AI Insights */}
        <TabsContent value="ai-insights" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="font-semibold text-xl text-foreground">Intelligent Analysis</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Our AI has analyzed {tool.name} based on internet trends, feature depth, and community feedback. Read the summary or ask a direct question below.
              </p>
              <QuickAsk toolId={tool.id} />
            </div>
            <div className="pt-2 lg:pt-0">
              <AISummaryCard toolId={tool.id} />
            </div>
          </div>
        </TabsContent>

        {/* Tab 3: Pricing */}
        <TabsContent value="pricing" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tool.pricingTiers.map((tier, i) => {
              const isFree = tier.price.includes('$0') || tier.name.toLowerCase() === 'free';
              return (
                <div 
                  key={i} 
                  className={`rounded-2xl p-8 flex flex-col border shadow-sm ${isFree ? 'border-success/30 bg-success/5' : 'border-white/10 bg-surface'}`}
                >
                  <div className="mb-6 pb-6 border-b border-white/10">
                    <h4 className="font-medium text-lg text-foreground">{tier.name}</h4>
                    <div className="text-4xl font-bold mt-2 text-foreground tracking-tight">{tier.price}</div>
                  </div>
                  
                  <ul className="space-y-4 flex-1">
                    {tier.features.map((feat, j) => (
                      <li key={j} className="text-sm flex items-start gap-3">
                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isFree ? 'text-success' : 'text-primary'}`} />
                        <span className="text-muted-foreground leading-relaxed">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </TabsContent>

        {/* Tab 4: Changelog */}
        <TabsContent value="changelog" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-surface border border-white/10 rounded-2xl p-6 sm:p-10 shadow-sm">
            <div className="space-y-12 relative before:absolute before:inset-0 before:ml-[11px] md:before:ml-[11px] before:-translate-x-px before:h-full before:w-[2px] before:bg-white/10">
              {tool.updates.map((update, i) => {
                const colorClass = 
                  update.type === 'feature' ? 'border-success text-success bg-success/10' :
                  update.type === 'improvement' ? 'border-warning text-warning bg-warning/10' :
                  'border-danger text-danger bg-danger/10';

                return (
                  <div key={i} className="relative flex items-start gap-8">
                    <div className={`flex items-center justify-center w-6 h-6 rounded-full border-2 shrink-0 z-10 mt-1 bg-surface ${colorClass}`}>
                      <div className="w-1.5 h-1.5 rounded-full bg-current" />
                    </div>
                    <div className="flex-1 bg-white/5 p-6 rounded-xl border border-white/5 shadow-sm">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
                        <h4 className="font-bold text-foreground text-lg">{update.version}</h4>
                        <time className="text-sm font-medium text-muted-foreground bg-black/20 px-3 py-1 rounded-full">{update.date}</time>
                      </div>
                      <div className="text-base text-muted-foreground leading-relaxed">{update.note}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </TabsContent>

      </Tabs>
    </div>
  );
}

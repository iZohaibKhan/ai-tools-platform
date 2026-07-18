"use client";

import { useState, useEffect } from "react";
import { SearchBar } from "@/components/tools/SearchBar";
import { CategoryFilterBar } from "@/components/tools/CategoryFilterBar";
import { ToolGrid } from "@/components/tools/ToolGrid";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";
import { ListFilter } from "lucide-react";
import api from "@/lib/api";

function useDebounce<T>(value: T, delay?: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay || 500);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debouncedValue;
}

export default function SearchPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sort, setSort] = useState("newest");

  const debouncedSearch = useDebounce(search, 300);
  const debouncedSuggestSearch = useDebounce(search, 1000);

  const { data: suggestions, isLoading: isSuggestionsLoading } = useQuery({
    queryKey: ['search-suggestions', debouncedSuggestSearch],
    queryFn: async () => {
      if (debouncedSuggestSearch.length < 3) return [];
      const res = await api.post('/ai/search-suggest', { query: debouncedSuggestSearch });
      return res.data;
    },
    enabled: debouncedSuggestSearch.length >= 3,
  });

  return (
    <div className="space-y-8 pb-12">
      <div className="space-y-4">
        <SearchBar value={search} onChange={setSearch} />

        {/* AI Suggestions Strip */}
        {debouncedSuggestSearch.length >= 3 && (
          <div className="flex items-center gap-2 min-h-8">
            <span className="text-sm font-medium text-accent">🤖 AI suggests:</span>
            {isSuggestionsLoading ? (
              <div className="h-6 w-48 bg-glass rounded animate-pulse" />
            ) : (
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {suggestions?.map((term: string, i: number) => (
                  <button
                    key={i}
                    onClick={() => setSearch(term)}
                    className="px-3 py-1 bg-surface border border-accent/20 rounded-full text-xs text-foreground hover:bg-accent/10 transition-colors whitespace-nowrap"
                  >
                    {term}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto] items-center gap-4 w-full">
        <div className="min-w-0 w-full">
          <CategoryFilterBar activeCategory={activeCategory} onSelect={setActiveCategory} />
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

      <ToolGrid category={activeCategory} search={debouncedSearch} sort={sort} />
    </div>
  );
}

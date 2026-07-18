"use client";

import { CATEGORY_COLORS } from "./ToolCard";
import { motion } from "framer-motion";

interface CategoryFilterBarProps {
  activeCategory: string;
  onSelect: (category: string) => void;
}

const CATEGORIES = [
  'All',
  'LLMs',
  'Image Gen',
  'Code Tools',
  'Audio/Video',
  'Productivity',
  'Research',
  'Data & Analytics',
  'Writing',
  'Agent Frameworks'
];

export function CategoryFilterBar({ activeCategory, onSelect }: CategoryFilterBarProps) {
  return (
    <div className="relative flex items-center p-1.5 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full overflow-x-auto shadow-inner w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      <div className="flex items-center gap-1 min-w-max px-1">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          
          return (
            <button
              key={cat}
              onClick={() => onSelect(cat)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-300 z-10 ${
                isActive 
                  ? 'text-white' 
                  : 'text-white/50 hover:text-white/90'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute inset-0 bg-primary rounded-full -z-10 shadow-[0_0_15px_rgba(99,102,241,0.5)] border border-primary/50"
                  initial={false}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

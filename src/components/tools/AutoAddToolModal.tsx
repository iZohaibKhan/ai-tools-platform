"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Link as LinkIcon, AlertCircle, CheckCircle2 } from "lucide-react";
import api from "@/lib/api";
import { Tool } from "@/types";

interface AutoAddToolModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (tool: Tool) => void;
}

export function AutoAddToolModal({ isOpen, onClose, onSuccess }: AutoAddToolModalProps) {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<"idle" | "scraping" | "analyzing" | "saving" | "success">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setIsLoading(true);
    setError(null);
    setStep("scraping");

    const isUrl = input.includes("http://") || input.includes("https://");
    const payload = isUrl ? { url: input } : { name: input };

    try {
      // Simulate steps for better UX
      setTimeout(() => setStep("analyzing"), 1500);
      setTimeout(() => setStep("saving"), 3500);

      const response = await api.post("/ai/auto-add", payload);
      
      setStep("success");
      setTimeout(() => {
        onSuccess(response.data);
        onClose();
        setInput("");
        setStep("idle");
        setIsLoading(false);
      }, 1500);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to automate tool extraction.");
      setIsLoading(false);
      setStep("idle");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-base/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-surface border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Glowing Top Border */}
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />

            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-display font-semibold text-xl">Auto-Add Tool</h2>
                    <p className="text-sm text-muted-foreground">Let AI scrape and populate the database</p>
                  </div>
                </div>
                <button 
                  onClick={onClose}
                  disabled={isLoading}
                  className="p-2 text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-lg transition-colors disabled:opacity-50"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {step === "success" ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-12 flex flex-col items-center justify-center text-center space-y-4"
                >
                  <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center text-success mb-2">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold">Tool Added Successfully!</h3>
                  <p className="text-muted-foreground text-sm">The database has been updated.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/80">Tool Name or Website URL</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground">
                        <LinkIcon className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="e.g. https://cursor.sh or 'Cursor AI'"
                        className="w-full bg-base border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all placeholder:text-white/20"
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 p-3 bg-danger/10 border border-danger/20 rounded-lg text-danger text-sm">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <p>{error}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    className="w-full py-3 px-4 bg-primary hover:bg-primary-hover text-white rounded-xl font-medium transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
                        <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        {step === "scraping" && "Scraping Website..."}
                        {step === "analyzing" && "Structuring JSON..."}
                        {step === "saving" && "Saving to Database..."}
                      </span>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Automate Magic ✨</span>
                        <div className="absolute inset-0 bg-white/20 -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-700 skew-x-12" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

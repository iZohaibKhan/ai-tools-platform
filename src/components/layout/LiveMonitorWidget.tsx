"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp, ChevronDown, Activity, Clock, Zap } from "lucide-react";
import api from "@/lib/api";
import { MonitorLog } from "@/types";

export function LiveMonitorWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [countdown, setCountdown] = useState(18 * 60); // 18 minutes in seconds
  const [logs, setLogs] = useState<MonitorLog[]>([]);

  // Simulate countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 30 * 60));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Format time
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  // Just mock some initial logs for UI since we haven't built the GET /monitor API yet
  useEffect(() => {
    setLogs([
      { id: '1', event: 'update', description: 'Detected update: Midjourney v6 pricing change', createdAt: new Date().toISOString() },
      { id: '2', event: 'new_tool', description: 'New tool indexed: Devin AI', createdAt: new Date(Date.now() - 50000).toISOString() },
      { id: '3', event: 'update', description: 'Feature update: GitHub Copilot Workspace released', createdAt: new Date(Date.now() - 120000).toISOString() },
    ]);
  }, []);

  return (
    <div className="fixed bottom-6 left-6 md:left-[280px] z-50 flex flex-col items-start">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95, originX: 0 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="w-80 bg-surface border border-white/10 shadow-2xl rounded-2xl mb-4 overflow-hidden"
          >
            <div className="bg-white/5 px-4 py-3 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-accent" />
                <span className="font-display font-medium text-sm">System Status</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-success animate-blink" />
                <span className="text-xs text-success font-mono">LIVE</span>
              </div>
            </div>
            
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-glass rounded-lg p-3 border border-white/5">
                  <div className="text-xs text-muted-foreground flex items-center gap-1.5 mb-1">
                    <Clock className="w-3 h-3" /> Last scan
                  </div>
                  <div className="font-mono text-sm">2 mins ago</div>
                </div>
                <div className="bg-glass rounded-lg p-3 border border-white/5">
                  <div className="text-xs text-muted-foreground flex items-center gap-1.5 mb-1">
                    <Zap className="w-3 h-3" /> Next scan
                  </div>
                  <div className="font-mono text-sm text-accent">{formatTime(countdown)}</div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <h4 className="text-xs font-medium text-white/70 mb-2 uppercase tracking-wider">Activity Feed</h4>
                <div className="space-y-3 relative before:absolute before:inset-0 before:ml-[5px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
                  {logs.map((log) => (
                    <div key={log.id} className="text-xs flex items-start gap-2 bg-glass p-2 rounded border border-white/5">
                      <span className="text-accent mt-0.5">↳</span>
                      <span className="text-muted-foreground leading-snug">{log.description}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-3 bg-surface border border-white/10 rounded-full shadow-xl hover:bg-white/5 transition-colors group"
      >
        <div className="w-2 h-2 rounded-full bg-success group-hover:animate-blink" />
        <span className="font-mono text-xs font-medium uppercase tracking-widest text-white/70 group-hover:text-white transition-colors">Monitor</span>
        {isOpen ? <ChevronDown className="w-4 h-4 text-white/70" /> : <ChevronUp className="w-4 h-4 text-white/70" />}
      </button>
    </div>
  );
}

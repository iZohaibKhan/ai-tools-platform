"use client";

import { usePathname } from "next/navigation";
import { Search, Menu, X, LayoutDashboard, Star, Clock, Settings, LogOut } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useAuthStore } from "@/lib/store/authStore";

const ROUTE_NAMES: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/search': 'Search Tools',
  '/favorites': 'My Favorites',
  '/history': 'Recently Viewed',
  '/settings': 'Settings',
};

const NAV_LINKS = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Search Tools', path: '/search', icon: Search },
  { name: 'Favorites', path: '/favorites', icon: Star },
  { name: 'History', path: '/history', icon: Clock },
  { name: 'Settings', path: '/settings', icon: Settings },
];

export function TopBar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  let title = ROUTE_NAMES[pathname] || 'Tool Details';
  if (pathname.startsWith('/tools/')) title = 'Tool Intelligence';

  return (
    <>
      <header className="h-20 border-b border-white/8 bg-base/80 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-4">
          <button
            className="md:hidden p-2 text-muted-foreground hover:text-foreground"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="font-display font-semibold text-xl md:text-2xl tracking-tight">{title}</h1>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <Link href="/search" className="text-muted-foreground hover:text-foreground transition-colors hidden md:block" aria-label="Search shortcut">
            <Search className="w-5 h-5" />
          </Link>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-success/30 bg-success/10 cursor-pointer hover:bg-success/20 transition-colors">
            <div className="w-2 h-2 rounded-full bg-success animate-blink" />
            <span className="font-mono text-[10px] md:text-xs text-success tracking-wide uppercase font-medium">Monitoring Active</span>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-50 bg-base/95 backdrop-blur-xl flex flex-col md:hidden"
          >
            <div className="h-20 flex items-center justify-between px-4 border-b border-white/8">
              <Link href="/dashboard" className="flex items-center gap-3">
                <Image src="/logo.png" alt="ToolRadar Logo" width={32} height={32} className="rounded-lg object-contain" />
                <span className="font-display font-bold text-xl tracking-tight">ToolRadar AI</span>
              </Link>
              <button
                className="p-2 text-muted-foreground hover:text-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col gap-2 p-4 mt-4">
              {NAV_LINKS.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-4 px-4 py-4 rounded-xl text-lg font-medium transition-colors ${isActive ? 'bg-primary/20 text-primary border border-primary/30' : 'text-muted-foreground hover:bg-white/5'
                      }`}
                  >
                    <Icon className="w-6 h-6" />
                    {item.name}
                  </Link>
                );
              })}

              <div className="w-full h-px bg-white/10 my-2" />

              <button
                onClick={() => {
                  useAuthStore.getState().clearAuth();
                  window.location.href = '/login';
                }}
                className="flex items-center gap-4 px-4 py-4 rounded-xl text-lg font-medium transition-colors text-danger hover:bg-danger/10"
              >
                <LogOut className="w-6 h-6" />
                Sign Out
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

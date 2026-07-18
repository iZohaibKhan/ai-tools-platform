"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Search, Star, Clock, Settings, LogOut } from "lucide-react";
import { motion } from "framer-motion";
import { useAuthStore } from "@/lib/store/authStore";

const NAV_ITEMS = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Search Tools', path: '/search', icon: Search },
  { name: 'Favorites', path: '/favorites', icon: Star },
  { name: 'History', path: '/history', icon: Clock },
  { name: 'Settings', path: '/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, clearAuth } = useAuthStore();

  return (
    <aside className="w-64 fixed inset-y-0 left-0 bg-surface border-r border-white/8 hidden md:flex flex-col z-40">
      {/* Logo */}
      <div className="h-20 flex items-center px-6 border-b border-white/8">
        <Link href="/dashboard" className="flex items-center gap-3">
          <Image src="/logo.png" alt="ToolRadar Logo" width={32} height={32} className="rounded-lg object-contain" />
          <span className="font-display font-bold text-xl tracking-tight">ToolRadar AI</span>
        </Link>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 py-8 px-4 flex flex-col gap-2">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.path;
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`relative flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                }`}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 bg-primary/10 border-l-2 border-primary rounded-r-lg"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <Icon className="w-5 h-5 relative z-10" />
              <span className="relative z-10">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-white/8 mt-auto">
        <div className="flex items-center gap-3 px-2 py-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div className="flex flex-col flex-1 min-w-0">
            <span className="text-sm font-medium truncate">{user?.name || 'User'}</span>
            <span className="text-xs text-muted-foreground truncate">{user?.email || 'user@example.com'}</span>
          </div>
          <button
            onClick={() => {
              clearAuth();
              window.location.href = '/login';
            }}
            className="p-2 text-muted-foreground hover:text-danger transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}

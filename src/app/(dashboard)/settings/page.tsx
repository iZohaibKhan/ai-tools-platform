"use client";

import { useAuthStore } from "@/lib/store/authStore";
import { Settings, Bell, Shield, Key } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SettingsPage() {
  const { user } = useAuthStore();

  return (
    <div className="max-w-3xl space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl text-muted-foreground">Account Settings</h2>
          <p className="text-sm text-secondary">Manage your preferences and profile</p>
        </div>
      </div>

      <div className="bg-surface border border-white/8 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-white/5 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white text-2xl font-bold">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <h3 className="font-display font-medium text-lg">{user?.name}</h3>
            <p className="text-muted-foreground">{user?.email}</p>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-4">
            <h4 className="flex items-center gap-2 font-medium text-secondary border-b border-white/5 pb-2">
              <Shield className="w-4 h-4" /> Security
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Current Password</label>
                <Input type="password" placeholder="••••••••" className="bg-glass border-white/10" disabled />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">New Password</label>
                <Input type="password" placeholder="••••••••" className="bg-glass border-white/10" disabled />
              </div>
            </div>
            <Button variant="outline" className="bg-glass border-white/10" disabled>Update Password</Button>
          </div>

          <div className="space-y-4">
            <h4 className="flex items-center gap-2 font-medium text-secondary border-b border-white/5 pb-2">
              <Bell className="w-4 h-4" /> Notifications
            </h4>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="rounded border-white/20 bg-glass text-primary focus:ring-primary" defaultChecked />
                <span className="text-sm">Email me about new AI tools in my favorite categories</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="rounded border-white/20 bg-glass text-primary focus:ring-primary" defaultChecked />
                <span className="text-sm">Weekly intelligence digest</span>
              </label>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="flex items-center gap-2 font-medium text-secondary border-b border-white/5 pb-2">
              <Key className="w-4 h-4" /> API Access
            </h4>
            <div className="bg-glass p-4 rounded-lg border border-white/10 flex items-center justify-between">
              <div>
                <p className="font-medium text-sm">Personal Access Token</p>
                <p className="text-xs text-muted-foreground mt-1">Use this to access the ToolRadar API programmatically.</p>
              </div>
              <Button variant="secondary" size="sm" disabled>Generate Token</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

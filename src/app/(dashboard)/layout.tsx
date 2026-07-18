import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { LiveMonitorWidget } from "@/components/layout/LiveMonitorWidget";
import { ChatWidget } from "@/components/chat/ChatWidget";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen relative">
      {/* Global Background Grid */}
      <div 
        className="fixed inset-0 pointer-events-none z-[-1]" 
        style={{
          backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />
      <Sidebar />
      <div className="flex-1 md:pl-64 flex flex-col min-h-screen bg-base/50">
        <TopBar />
        <main className="flex-1 p-6 md:p-8 max-w-[1200px] w-full mx-auto relative">
          {children}
        </main>
      </div>
      <LiveMonitorWidget />
      <ChatWidget />
    </div>
  );
}

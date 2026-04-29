'use client';

import Sidebar from "@/components/ui/sidebar";
import { SidebarProvider, useSidebar } from "@/components/dashboard/sidebar-context";

function DashboardLayoutContent({ children }: { children: React.ReactNode }) {
  const { isOpen, close } = useSidebar();
  
  return (
    <div className="flex min-h-screen bg-surface overflow-x-hidden">
      <Sidebar isOpen={isOpen} onClose={close} />
      <main className={`
        flex-1 min-h-screen transition-all duration-300 ease-in-out
        lg:ml-64 p-4 md:p-8
      `}>
        {children}
      </main>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider>
      <DashboardLayoutContent>
        {children}
      </DashboardLayoutContent>
    </SidebarProvider>
  );
}
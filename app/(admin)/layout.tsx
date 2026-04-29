'use client';

import AdminSidebar from "@/components/admin/sidebar";
import { AdminSidebarProvider, useAdminSidebar } from "@/components/admin/sidebar-context";

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const { isOpen, close } = useAdminSidebar();
  
  return (
    <div className="flex bg-surface min-h-screen overflow-x-hidden">
      <AdminSidebar isOpen={isOpen} onClose={close} />
      <main className={`
        flex-1 transition-all duration-300 ease-in-out
        lg:ml-72 min-h-screen p-4 md:p-8
      `}>
        {children}
      </main>
    </div>
  );
}

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AdminSidebarProvider>
      <AdminLayoutContent>
        {children}
      </AdminLayoutContent>
    </AdminSidebarProvider>
  );
}

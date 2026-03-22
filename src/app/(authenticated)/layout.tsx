"use client";

import type { ReactNode } from "react";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/ui/app-sidebar";
import { Toolbar } from "@/components/shared/toolbar";

export default function AuthenticatedLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex w-full min-h-screen">
        <AppSidebar className="peer" />
        <SidebarInset className="flex-1 md:peer-data-[variant=inset]:rounded-none overflow-hidden">
          <Toolbar />
          <main className="flex-grow w-full md:w-[90%] mx-auto px-2 sm:px-4 pt-2 sm:pt-4 md:pt-8 mb-8">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}

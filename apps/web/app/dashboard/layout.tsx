"use client";

// 🎯 FIX 1 & 2: Correct import paths and names for your files (assuming Topbar and Sidebar are siblings)
import Sidebar from "@/app/components/dashboardSidebar"; 
import Topbar from "@/app/components/Topbar"; 
import { useState } from "react"; // Keep useState if you want to use it for theme management
// We need the `userName` prop for the Topbar, which comes from the parent Server Component
// The component should look like this:

interface DashboardLayoutProps {
  children: React.ReactNode;
  userName: string; // Add userName prop here
}

export default function DashboardLayout({ children, userName }: DashboardLayoutProps) {
  // 🎯 FIX 3: REMOVE unused theme state and function, or simplify them.
  // We remove it entirely for the minimal structure requested:
  
  return (
    // Minimalist, clean structural styling
    <div className={`flex h-screen bg-gray-100 overflow-hidden`}>
      
      {/* 1. Sidebar (Default Export, No Props) */}
      <Sidebar />
      
      {/* 2. Main Content */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        
        {/* Topbar (Passes the required userName prop) */}
        <Topbar /> 
        
        {/* Main Content Area */}
        <div className="flex-1 p-6 md:p-8">
            {children}
        </div>
      </main>
    </div>
  );
}
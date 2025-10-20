"use client";

import React from "react";
import { signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import Link from "next/link";

// --- Types ---
type SidebarLink = {
  href: string;
  label: string;
  // NOTE: Icon property removed
};

type LinkComponentType = React.ComponentType<{
  href: string;
  className?: string;
  children: React.ReactNode;
}>;

type SidebarProps = {
  links: SidebarLink[];
  pathname: string;
  LinkComponent: LinkComponentType;
  onSignOut?: () => void;
  // NOTE: All extra props (onRefresh, onToggleTheme, theme) removed
};

// Helper function for utility classes (kept for clean concatenation)
function cn(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

// Fixed color definition
const FIXED_BG = "bg-gray-800";
const FIXED_ACTIVE_BG = "bg-blue-600";
const FIXED_INACTIVE_TEXT = "text-gray-300";
const FIXED_LOGOUT_BG = "bg-red-600 hover:bg-red-700";

// Define the structure for navigation items within the component file
const navItems: SidebarLink[] = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/dashboard/tasks", label: "Tasks" },
  { href: "/dashboard/profile", label: "Profile" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const handleSignOut = () => signOut({ callbackUrl: "/login" });
  


  return (
    // Fixed width, full height, dark background
    <aside className={cn("w-64 min-h-screen flex flex-col p-4 shadow-2xl transition-all duration-300", FIXED_BG)}>
      
      {/* Header/App Title */}
      <div className="text-2xl font-extrabold mb-8 text-blue-400 border-b border-gray-700 pb-4">
        PracSphere
      </div>
      
      {/* Navigation Links */}
      <nav className="flex-grow space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex items-center p-3 rounded-lg font-medium transition-colors duration-200",
                // Active vs. Inactive styling
                isActive
                  ? cn(FIXED_ACTIVE_BG, "text-white shadow-md")
                  : cn(FIXED_INACTIVE_TEXT, "hover:bg-gray-700")
              )}
            >
              {/* Icon removed - text only */}
              {item.label}
            </Link>
          );
        })}
      </nav>
      
      {/* Logout Button (Task 2 Requirement) */}
      <div className="mt-auto pt-4 border-t border-gray-700">
        <button
          onClick={handleSignOut}
          className={cn("w-full p-3 rounded-lg text-white font-medium transition-colors duration-200", FIXED_LOGOUT_BG)}
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
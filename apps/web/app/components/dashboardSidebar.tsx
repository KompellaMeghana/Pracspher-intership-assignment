"use client";
import { signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, CheckSquare, User, LogOut } from "lucide-react";

// Define the structure for navigation items OUTSIDE the component
const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  // 🎯 Task Requirement: Link to the Tasks Manager page
  { href: "/dashboard/tasks", label: "Tasks" }, 
  { href: "/dashboard/profile", label: "Profile" },
];

export default function Sidebar() {
  const pathname = usePathname();

  // Handle the logout action required by the assignment
  const handleSignOut = () => signOut({ callbackUrl: "/login" });

  return (
    // Standard Tailwind Sidebar structure: Fixed width, full height, dark background
    <aside className="w-64 min-h-screen bg-gray-800 text-white flex flex-col p-4 shadow-2xl transition-all duration-300">
      
      {/* Header/App Title */}
      <div className="text-2xl font-extrabold mb-10 text-blue-400 border-b border-gray-700 pb-4">
        PracSphere
      </div>
      
      {/* Navigation Links */}
      <nav className="flex-grow space-y-2">
        {navItems.map((item) => { // 🎯 Use the correctly named variable: navItems
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              // Active vs. Inactive styling
              className={`flex items-center p-3 rounded-lg font-medium transition-colors duration-200 ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-300 hover:bg-gray-700'
              }`}
            >
              
              {item.label}
            </Link>
          );
        })}
      </nav>
      
      {/* Logout Button (Task 2 Requirement) */}
      <div className="mt-auto pt-4 border-t border-gray-700">
        <button
          onClick={handleSignOut}
          className="flex items-center w-full p-3 rounded-lg text-red-400 font-medium hover:bg-gray-700 transition-colors duration-200"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Logout
        </button>
      </div>
    </aside>
  );
}
"use client";
import { useSession, signOut } from "next-auth/react";
import { LogOut, ChevronDown } from "lucide-react";
import Link from "next/link"; // For the Profile link in the dropdown

export default function Topbar() {
  const { data: session, status } = useSession();
  
  // Display loading state or default if session is not ready
  if (status === "loading") {
    return (
        <header className="h-16 bg-white shadow-md flex items-center justify-between px-6 border-b border-gray-200">
            <div className="text-2xl font-bold text-gray-800">PracSphere</div>
            <div className="w-24 h-6 bg-gray-200 animate-pulse rounded-full"></div>
        </header>
    );
  }

  // Fallback values for required display fields
  const userName = session?.user?.name || session?.user?.email || "Guest";
  const userInitial = userName?.[0]?.toUpperCase() || "U";

  // Function to handle the sign-out action (Task 2 Requirement)
  const handleSignOut = () => {
    signOut({ callbackUrl: "/login" });
  };

  return (
    // Standard Header Structure
    <header className="h-16 bg-white shadow-md flex items-center justify-between px-6 border-b border-gray-200 z-20">
      
      {/* App Title (Task 2 Requirement) */}
      <div className="text-2xl font-bold text-gray-800">
        PracSphere
      </div>
      
      {/* User Menu (Avatar, Name, Logout) */}
      <div className="relative group">
        
        {/* Dropdown Trigger Button */}
        <button 
          className="flex items-center space-x-2 bg-gray-50 text-gray-800 p-2 rounded-full hover:bg-gray-200 transition"
        >
          {/* Avatar Initials (Task 2 Requirement) */}
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-sm shadow-inner">
            {userInitial}
          </div>
          <span className="hidden sm:inline font-medium text-gray-700">{userName}</span>
          <ChevronDown size={16} className="text-gray-500" />
        </button>
        
        {/* Profile Dropdown Content (Bonus) */}
        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50 pointer-events-none group-hover:pointer-events-auto">
          
          {/* User Info Header */}
          <div className="p-3 text-sm font-medium border-b border-gray-100 text-gray-800 truncate">
            {session?.user?.email}
          </div>
          
          {/* Profile Link (Bonus) */}
          <Link href="/dashboard/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition">
            <span className="flex items-center gap-2">
                <LogOut size={16} className="rotate-180" />
                Profile
            </span>
          </Link>

          {/* Logout Action (Task 2 Requirement) */}
          <button
            onClick={handleSignOut}
            className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition border-t border-gray-100"
          >
            <LogOut size={16} className="mr-2" />
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
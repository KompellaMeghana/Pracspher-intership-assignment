// apps/web/components/ProfileClient.tsx
"use client";
import { useState, FormEvent } from "react";
import { Mail, UserCircle, CheckCircle, AlertCircle, Loader2, User as UserIcon } from "lucide-react";
// Assuming you have a basic Card component in @repo/ui
// import { Card, Button, Input } from "@repo/ui"; 

type User = {
  name?: string | null;
  email?: string | null;
  id: string; // The user ID is crucial
};

type ProfileClientProps = {
  user: User;
};

// This component is designed to fit inside the main Dashboard content area.
export function ProfileClient({ user }: ProfileClientProps) {
  const [name, setName] = useState(user.name || "");
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Determine if the form should be disabled (no changes, empty name, or loading)
  const isButtonDisabled = isLoading || name === user.name || name.trim() === "";

  // --- API Submission Logic ---

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    try {
      // 🎯 API Call to update user data (Task requirement)
      const res = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      
      const data = await res.json();

      if (res.ok) {
        setMessage({ type: "success", text: data.message || "Profile updated successfully!" });
        // NOTE: In a complete project, you'd trigger a session update here.
      } else {
        setMessage({ type: "error", text: data.message || "Failed to update profile." });
      }
    } catch (err) {
      setMessage({ type: "error", text: "A network error occurred." });
    }
    setIsLoading(false);
  };

  return (
    // 🎯 REFACTORED LAYOUT: Now centered and uses a simpler card structure, fitting into the main layout
    <div className="w-full max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
             <UserIcon size={28} className="text-blue-600" /> Profile Settings
        </h1>
        
        {/* Main Card Wrapper (Replaces the complex background logic) */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Column 1: Avatar and Quick Info */}
            <div className="lg:col-span-1 border-r lg:border-r-gray-200 pr-0 lg:pr-6 flex flex-col items-center justify-center text-center">
                
                {/* Simple Avatar Display (Initials) */}
                <div className="w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold bg-blue-600 text-white shadow-xl mb-4">
                    {user.name?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase() || 'U'}
                </div>
                
                <h2 className="text-xl mt-2 font-semibold text-gray-800">{user.name || 'Anonymous User'}</h2>
                <p className="text-sm flex items-center gap-1 mt-1 text-gray-500">
                    <Mail size={14} />
                    {user.email}
                </p>
                <p className="text-xs mt-3 text-gray-400">Account ID: {user.id.substring(0, 8)}...</p>
            </div>

            {/* Column 2: Form and Notifications */}
            <div className="lg:col-span-2 pt-6 lg:pt-0">
                <h2 className="text-2xl font-semibold text-gray-700 mb-6 border-b pb-3">Update Details</h2>

                {/* Success/Error Message */}
                {message && (
                    <div
                        className={`p-3 rounded-lg text-sm font-medium flex items-center gap-3 mb-6 ${
                            message.type === "success"
                                ? "bg-green-100 text-green-700 border border-green-400"
                                : "bg-red-100 text-red-700 border border-red-400"
                        }`}
                    >
                        {message.type === 'success' ? <CheckCircle size={20} className="flex-shrink-0" /> : <AlertCircle size={20} className="flex-shrink-0" />}
                        {message.text}
                    </div>
                )}
                
                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    
                    {/* Full Name Input */}
                    <div>
                        <label className="text-sm font-medium mb-2 flex items-center gap-2 text-gray-700">
                            <UserCircle size={16} />
                            Full Name
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter your full name..."
                            required
                        />
                    </div>

                    {/* Email Input (Disabled for security) */}
                    <div>
                        <label className="text-sm font-medium mb-2 flex items-center gap-2 text-gray-500">
                            <Mail size={16} />
                            Email Address (Read Only)
                        </label>
                        <input
                            type="email"
                            value={user.email || ""}
                            disabled
                            className="w-full px-4 py-2 rounded-lg cursor-not-allowed bg-gray-100 border border-gray-300 text-gray-500"
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-end pt-4">
                        <button
                            type="submit"
                            disabled={isButtonDisabled}
                            className={`px-8 py-2.5 rounded-lg font-semibold text-white transition-all duration-300 shadow-md bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed`}
                        >
                            {isLoading ? (
                                <span className="flex items-center gap-2">
                                    <Loader2 size={20} className="animate-spin" />
                                    Saving...
                                </span>
                            ) : (
                                "Save Changes"
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
  );
}

// apps/web/app/login/page.tsx
"use client";

import { useState, useEffect } from "react";
import { signIn } from "next-auth/react";
// 🎯 CRITICAL FIX: Import useSearchParams for App Router query access
import { useRouter, useSearchParams } from "next/navigation"; 
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false); // New state for success message
  
  // Retaining isDark for the theme bonus, but setting default to light for basic styles
  const [isDark] = useState(false); 
  const router = useRouter();
  const searchParams = useSearchParams(); // 🎯 NEW: Hook to read URL parameters

  useEffect(() => {
    // Check if the URL contains the 'signupSuccess=true' parameter
    if (searchParams.get('signupSuccess') === 'true') {
      setShowSuccess(true);
      
      // OPTIONAL: Clean the URL so the message doesn't persist on refresh
      // router.replace('/login', { shallow: true }); 
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // 🎯 NextAuth signIn logic
    const result = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    if (result?.error) {
      setError("Invalid email or password.");
    } else if (result?.ok) {
      // 🎯 Redirect to /dashboard on successful login
      router.push("/dashboard");
    }

    setIsLoading(false);
  };

  return (
    // BASIC STYLES: Simple light layout
    <div className={`min-h-screen flex items-center justify-center p-4 bg-gray-100`}>
      <div className="w-full max-w-md relative z-10">
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
          
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-lg mb-4 text-white">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold mb-2 text-gray-800">
              Welcome Back
            </h2>
            <p className="text-sm text-gray-500">
              Sign in to manage your tasks
            </p>
          </div>
          
          {/* 🎯 Success Message */}
          {showSuccess && (
            <div className="bg-green-100 border border-green-400 text-green-700 p-3 rounded mb-4 text-sm">
              Account created successfully! Please sign in.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2 text-gray-700">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@example.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2 text-black-700">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 p-3 rounded text-sm">
                {error}
              </div>
            )}

            <div className="flex items-center justify-end">
              <a href="/login" className="text-sm font-medium text-blue-600 hover:underline">
                Forgot password?
              </a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 text-white font-semibold py-2.5 rounded-lg hover:bg-blue-700 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">...</svg>
                  Signing in...
                </span>
              ) : (
                "Sign in"
              )}
            </button>
          </form>

          {/* Signup Link */}
          <p className="text-center text-sm mt-6 text-gray-600">
            Don't have an account?{" "}
            <Link href="/signup" className="font-medium text-blue-600 hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
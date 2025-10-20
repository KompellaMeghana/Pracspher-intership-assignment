'use client';
import Link from 'next/link';
import { CheckSquare, Users, TrendingUp } from 'lucide-react';
import { useState } from 'react';

// --- Main Landing Page Component (Fixed Light Mode) ---

export default function LandingPage() {
  // Use minimal state just to keep the component a client component if needed later
  const [isReady, setIsReady] = useState(true); 

  // Function to simulate utility classes without the cn() helper
  const classNames = (...classes: (string | boolean)[]) => {
    return classes.filter(Boolean).join(' ');
  };

  return (
    // FIXED STYLING: Simple light gray background
    <div className="flex flex-col min-h-screen bg-gray-100 text-gray-900">
      
      {/* Navbar: Standard App Bar */}
      <header className="fixed top-0 left-0 right-0 z-30 h-16 bg-white shadow-md border-b border-gray-200">
        <nav className="container mx-auto px-6 h-full flex justify-between items-center">
          
          {/* 🎯 App Name Only (No Logo) */}
          <div className="text-xl font-bold text-gray-800">PracSphere</div>
          
          <div className="flex items-center gap-4">
            <Link 
              href="/login" 
              className="px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-800 transition"
            >
              Log In
            </Link>
            <Link 
              href="/signup" 
              className="px-4 py-2 text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors shadow-md"
            >
              Sign Up
            </Link>
          </div>
        </nav>
      </header>

      <main className="flex-grow relative z-10 pt-16">
        
        {/* 🎯 NEW LAYOUT: Centered Utility Block */}
        <section className="min-h-[calc(100vh-64px)] flex items-center justify-center py-20">
          <div className="container mx-auto px-6 max-w-4xl">
            
            {/* Main Content Block */}
            <div className="bg-white p-10 md:p-12 rounded-xl shadow-2xl border border-gray-200 text-center">
              
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-800">
                The Simple Solution to Task Management
              </h1>
              
              <p className="text-xl max-w-3xl mx-auto mb-8 leading-relaxed text-gray-600">
                PracSphere provides a focused, AI-driven ERP experience—starting with a secure dashboard to manage your personal tasks.
              </p>
              
              {/* Call to Action */}
              <Link 
                href="/signup" 
                className="px-8 py-3 font-bold text-lg text-white bg-green-600 rounded-lg transition-colors hover:bg-green-700 inline-block shadow-lg"
              >
                Start Organizing Today
              </Link>
              
              <div className="mt-12 pt-8 border-t border-gray-100 grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Feature Cards (Used as simple benefits list) */}
                <FeatureCard
                  icon={CheckSquare}
                  title="Task CRUD"
                  description="Full control over creating, reading, updating, and deleting your personal tasks."
                />
                <FeatureCard
                  icon={Users}
                  title="Secure Access"
                  description="Protected dashboard routes using NextAuth and hashed passwords stored in MongoDB."
                />
                <FeatureCard
                  icon={TrendingUp}
                  title="Monorepo Structure"
                  description="Built on TurboRepo and pnpm workspaces for scale and code reusability."
                />
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="py-6 border-t bg-gray-50 border-gray-200">
        <div className="container mx-auto px-6 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} PracSphere by Shel-B Technologies. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}

// --- Helper Component (Minimalist, Fixed Color) ---
function FeatureCard({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) {
  return (
    <div className="group p-4 rounded-lg text-center bg-gray-50 hover:bg-gray-100 transition-colors duration-200 border border-gray-200">
      
      <div className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3 bg-blue-100 text-blue-600">
        <Icon className="w-5 h-5" />
      </div>
      
      <h3 className="text-lg font-bold mb-1 text-gray-800">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-gray-600">
        {description}
      </p>
    </div>
  );
}

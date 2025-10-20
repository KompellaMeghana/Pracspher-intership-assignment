"use client";

import { CheckSquare, ListTodo, ClipboardList, Percent, Activity, ArrowRight } from "lucide-react";
import React from "react";

type DashboardClientProps = {
  userName: string;
  stats: {
    total: number;
    completed: number;
    pending: number;
    completionRate: number;
  };
  chartData: { name: string; count: number }[]; // Placeholder for chart data if needed
};

// --- Helper: Progress Wheel (Aesthetic difference) ---
const ProgressWheel = ({ rate }: { rate: number }) => {
  // SVG trick to draw a circle progress bar using stroke-dasharray/offset
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (rate / 100) * circumference;

  return (
    <div className="relative w-28 h-28">
      <svg className="w-full h-full transform -rotate-90">
        {/* Background Circle */}
        <circle
          cx="50%"
          cy="50%"
          r="45"
          strokeWidth="10"
          className="text-gray-200"
          fill="transparent"
        />
        {/* Progress Circle */}
        <circle
          cx="50%"
          cy="50%"
          r="45"
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="text-green-500 transition-all duration-700"
          fill="transparent"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xl font-bold text-gray-800">{rate.toFixed(0)}%</span>
      </div>
    </div>
  );
};

// --- Main Dashboard Component ---

export function DashboardClient({ userName, stats, chartData }: DashboardClientProps) {
  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 min-h-full">
      
      {/* HEADER: Focus on Personal Welcome */}
      <div className="mb-8 border-b pb-4">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
          <Activity size={30} className="text-gray-500" />
          Productivity Summary
        </h1>
        <p className="mt-1 text-xl font-medium text-gray-600">Good to see you, {userName}!</p>
      </div>

      {/* NEW LAYOUT: Two Columns with Focus on Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* COLUMN 1 (Lg: 2/3 width): Primary Status Card */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-lg border border-gray-200 p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 border-b pb-3">
            Current Workload Status
          </h2>
          
          <div className="flex flex-col sm:flex-row items-center gap-8">
            
            {/* Feature 1: Progress Wheel */}
            <ProgressWheel rate={stats.completionRate} />

            {/* Feature 2: Stacked Numeric Stats */}
            <div className="flex-1 space-y-3">
              <SummaryStat title="Total Tasks Assigned" value={stats.total} icon={ClipboardList} color="blue" />
              <SummaryStat title="Tasks Needing Attention" value={stats.pending} icon={ListTodo} color="red" />
              <SummaryStat title="Tasks Completed" value={stats.completed} icon={CheckSquare} color="green" />
            </div>

          </div>
          
          <div className="mt-8 pt-4 border-t border-gray-100 flex justify-end">
             {/* Feature 3: Quick Action Link */}
            <a href="/dashboard/tasks" 
               className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-800 transition">
                View All Tasks
                <ArrowRight size={18} />
            </a>
          </div>
        </div>
        
        {/* COLUMN 2 (Lg: 1/3 width): Quick Analytics */}
        <div className="lg:col-span-1 space-y-6">
            
            {/* Feature 4: Completion Rate Card */}
            <SmallStatCard 
                title="Success Rate" 
                value={`${stats.completionRate.toFixed(1)}%`} 
                description="Overall completion percentage."
                color="green"
            />
            
            

        </div>
      </div>
    </div>
  );
}

// --- Component Helpers ---

// A different style of stat card for the primary view
function SummaryStat({ icon: Icon, title, value, color }: any) {
  const colorMap: { [key: string]: { border: string; text: string } } = {
    blue: { border: "border-blue-500", text: "text-blue-600" },
    red: { border: "border-red-500", text: "text-red-600" },
    green: { border: "border-green-500", text: "text-green-600" },
  };
  const styles = colorMap[color] || colorMap.blue;

  return (
    <div className="flex items-center justify-between p-3 border-l-4 rounded-r-lg bg-gray-50/50" style={{ borderColor: styles.border }}>
      <div className="flex items-center gap-3">
        <Icon className={`w-5 h-5 ${styles.text}`} />
        <span className="text-sm font-medium text-gray-700">{title}</span>
      </div>
      <span className="text-xl font-bold text-gray-900">{value}</span>
    </div>
  );
}

// A compact card for the side column
function SmallStatCard({ title, value, description, color }: any) {
  const colorMap: { [key: string]: string } = {
    green: "bg-green-100 text-green-700 border-green-300",
    red: "bg-red-100 text-red-700 border-red-300",
  };
  const styles = colorMap[color] || colorMap.green;
  
  return (
      <div className={`p-4 rounded-xl shadow-sm border ${styles}`}>
          <h3 className="text-lg font-bold">{value}</h3>
          <p className="text-sm font-medium">{title}</p>
          <p className="text-xs mt-1 opacity-75">{description}</p>
      </div>
  );
}
"use client";

import React, { useState, useEffect, FormEvent, useMemo } from 'react';
import { Calendar, Plus, Trash2, Check, Filter, Loader2, X } from 'lucide-react';

// --- Types (Essential for TypeScript compliance) ---
type Task = {
  _id: string;
  title: string;
  description?: string;
  status: "pending" | "complete";
  dueDate?: string;
  createdAt: string;
};

type FilterType = "all" | "pending" | "complete";

// --- Main Component ---

export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // State for new task creation
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskDescription, setNewTaskDescription] = useState("");
  const [newTaskDueDate, setNewTaskDueDate] = useState("");
  
  const [currentFilter, setCurrentFilter] = useState<FilterType>("all");

  // --- Data Fetching and CRUD Operations ---

  // Read: Fetch tasks on component mount (User-scoped via server session)
  useEffect(() => {
    const fetchTasks = async () => {
      setIsLoading(true);
      try {
        const res = await fetch("/api/tasks");
        if (!res.ok) throw new Error("Failed to fetch tasks.");
        const data = await res.json();
        // Simple sorting by creation date for stability
        setTasks(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An unknown error occurred.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchTasks();
  }, []);

  // Create: Add a new task
  const handleAddTask = async (e: FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: newTaskTitle,
        description: newTaskDescription,
        dueDate: newTaskDueDate || null, // Ensure empty date is null/undefined
      }),
    });

    if (res.ok) {
      const newTask = await res.json();
      setTasks(prev => [newTask, ...prev]);
      // Reset form fields
      setNewTaskTitle("");
      setNewTaskDescription("");
      setNewTaskDueDate("");
      setIsModalOpen(false);
    } else {
      setError("Failed to add task.");
    }
  };

  // Delete: Delete a task
  const handleDeleteTask = async (taskId: string) => {
    if (!confirm("Are you sure you want to delete this task?")) return;

    const res = await fetch(`/api/tasks/${taskId}`, { method: 'DELETE' });
    if (res.ok) {
      setTasks(prev => prev.filter(task => task._id !== taskId));
    } else {
      setError("Failed to delete task.");
    }
  };

  // Update: Toggle task status (Complete / Pending)
  const handleUpdateStatus = async (taskId: string, currentStatus: "pending" | "complete") => {
    const newStatus = currentStatus === "pending" ? "complete" : "pending";
    
    // Use PATCH to update only the status field
    const res = await fetch(`/api/tasks/${taskId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    });

    if (res.ok) {
      setTasks(prev => prev.map(task =>
        task._id === taskId ? { ...task, status: newStatus } : task
      ));
    } else {
      setError("Failed to update status.");
    }
  };

  // --- Filtering Logic (Filter) ---
  const filteredTasks = useMemo(() => {
    if (currentFilter === "all") {
      // Bonus: Sort overdue tasks to the top, then by due date
      const now = new Date().setHours(0, 0, 0, 0);
      return tasks.slice().sort((a, b) => {
          const aDue = a.dueDate ? new Date(a.dueDate).setHours(0, 0, 0, 0) : Infinity;
          const bDue = b.dueDate ? new Date(b.dueDate).setHours(0, 0, 0, 0) : Infinity;
          
          const aOverdue = aDue < now && a.status === 'pending';
          const bOverdue = bDue < now && b.status === 'pending';
          
          if (aOverdue && !bOverdue) return -1;
          if (!aOverdue && bOverdue) return 1;
          
          return aDue - bDue; // Sort by closest due date
      });
    }
    // Filter logic matches required status strings
    const statusToFilter = currentFilter === "complete" ? "complete" : "pending";
    return tasks.filter(task => task.status === statusToFilter);
  }, [tasks, currentFilter]);

  // --- Helper for Bonus: Overdue Check ---
  const isOverdue = (dueDate?: string, status?: 'pending' | 'complete') => {
    if (!dueDate || status === 'complete') return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    return due < today;
  };


  // --- Rendered JSX ---

  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">

      {/* Header and Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b pb-4">
        <h1 className="text-2xl font-bold text-gray-800">Task Manager</h1>
        
        {/* New Task Button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold flex items-center gap-2 hover:bg-blue-700"
        >
          <Plus size={18} />
          Add New
        </button>
      </div>

      {/* Filter Buttons */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center gap-2 text-gray-600">
          <Filter size={16} />
          <span className="text-sm font-medium">View:</span>
        </div>
        
        {["all", "pending", "complete"].map((filterKey) => (
          <button
            key={filterKey}
            onClick={() => setCurrentFilter(filterKey as FilterType)}
            className={`px-3 py-1.5 text-sm rounded-lg font-medium border ${
              currentFilter === filterKey
                ? 'bg-gray-800 text-white border-gray-800'
                : 'bg-white text-gray-600 hover:bg-gray-100 border-gray-300'
            }`}
          >
            {filterKey.charAt(0).toUpperCase() + filterKey.slice(1)}
          </button>
        ))}
      </div>

      {error && (
        <div className="text-red-700 bg-red-100 border border-red-400 p-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      {/* Task List */}
      <div className="space-y-3">
        {isLoading ? (
          <div className="text-center py-8 text-gray-500">
            <Loader2 size={32} className="mx-auto animate-spin mb-3" />
            <p>Loading tasks...</p>
          </div>
        ) : filteredTasks.map((task) => {
            const overdue = isOverdue(task.dueDate, task.status);

            return (
                <div
                    key={task._id}
                    // Minimal styling for card/item
                    className={`p-4 border rounded-lg flex items-start gap-3 transition-colors ${
                      task.status === 'complete' 
                        ? 'bg-green-50 border-green-200' 
                        : overdue 
                            ? 'bg-red-50 border-red-400' // Bonus highlight
                            : 'bg-white border-gray-200'
                    }`}
                >
                    {/* Status Toggle Button */}
                    <button
                        onClick={() => handleUpdateStatus(task._id, task.status)}
                        className={`w-6 h-6 flex-shrink-0 mt-1 rounded-full flex items-center justify-center border transition-colors ${
                            task.status === 'complete'
                                ? 'bg-green-600 border-green-600 text-white'
                                : 'bg-white border-gray-400 hover:bg-gray-100'
                        }`}
                    >
                        {task.status === 'complete' && <Check size={14} />}
                    </button>

                    {/* Task Content */}
                    <div className="flex-1 min-w-0">
                        <h3 className={`text-base font-semibold ${
                            task.status === 'complete' 
                                ? 'line-through text-gray-500' 
                                : 'text-gray-800'
                        }`}>
                            {task.title}
                        </h3>
                        
                        {task.description && (
                            <p className="text-sm text-gray-600 mt-1">
                                {task.description}
                            </p>
                        )}

                        {task.dueDate && (
                            <div className={`flex items-center gap-1 text-xs mt-2 ${overdue ? 'text-red-600 font-semibold' : 'text-gray-500'}`}>
                                <Calendar size={12} />
                                <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                                {overdue && <span className="ml-2 text-red-600">(Overdue)</span>}
                            </div>
                        )}
                    </div>

                    {/* Delete Button */}
                    <button
                        onClick={() => handleDeleteTask(task._id)}
                        className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-100 rounded-lg flex-shrink-0"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            );
        })}

        {!isLoading && filteredTasks.length === 0 && (
          <div className="text-center py-10 bg-gray-50 rounded-lg border text-gray-500">
            <h3 className="text-lg font-semibold">No tasks found.</h3>
            <p className="text-sm">Time to relax or add a new task!</p>
          </div>
        )}
      </div>

      {/* "New Task" Modal (Simplified) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <form onSubmit={handleAddTask} className="bg-white p-6 rounded-xl w-full max-w-lg shadow-2xl relative">
            
            <h2 className="text-xl font-bold mb-5 text-gray-800 border-b pb-3 flex justify-between items-center">
              Create New Task
              <button type="button" onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-gray-800">
                <X size={20} />
              </button>
            </h2>
            
            <div className="space-y-4">
              
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 outline-none"
                  placeholder="Task title..."
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description (Optional)</label>
                <textarea
                  value={newTaskDescription}
                  onChange={(e) => setNewTaskDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 outline-none h-20 resize-none"
                  placeholder="Add details..."
                />
              </div>

              {/* Due Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Due Date (Optional)</label>
                <input
                  type="date"
                  value={newTaskDueDate}
                  onChange={(e) => setNewTaskDueDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium"
                >
                  Create Task
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import type { Task, TaskInput } from '../types';
import { fetchTasks, createTask, updateTask, deleteTask } from '../services/api';
import TaskForm from '../components/TaskFormComp/TaskForm';
import CategorySection from '../components/TaskFormComp/CategorySection';
import { motion } from 'framer-motion';
import { Plus, ClipboardList, CheckCircle2, Clock, ArrowUp, Sparkles } from 'lucide-react';

export const MyTaskPage: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const loadTasks = async () => {
    setLoading(true);
    const data = await fetchTasks();
    setTasks(data);
    setLoading(false);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleAddNew = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  const handleSubmit = async (taskData: TaskInput) => {
    try {
      if (editingTask) {
        await updateTask(editingTask._id, taskData);
      } else {
        await createTask(taskData);
      }
      setShowForm(false);
      setEditingTask(null);
      await loadTasks();
    } catch (err) {
      console.error('Failed to save task', err);
      alert('Failed to save task. Please try again.');
    }
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete this task?')) {
      await deleteTask(id);
      loadTasks();
    }
  };

  const handleToggleComplete = async (id: string, completed: boolean) => {
    await updateTask(id, { completed });
    loadTasks();
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Group tasks by category (show only categories that have tasks)
  // Use lowercase to match backend data
  const categoryOrder = ['urgent', 'important', 'work', 'personal'];
  const groupedTasks = categoryOrder.reduce((acc, cat) => {
    acc[cat] = tasks.filter(t => t.category.toLowerCase() === cat);
    return acc;
  }, {} as Record<string, Task[]>);

  // Live stats from real tasks
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const activeTasks = totalTasks - completedTasks;

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#FCFAFF] via-white to-[#F9F5FF]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-10 h-10 border-4 border-[#E9D8FD] border-t-[#974FD0] rounded-full mb-4"
        />
        <p className="font-[Poppins] text-[#974FD0] font-medium">Loading tasks...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FCFAFF] via-white to-[#F9F5FF] px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-between items-center mb-8 flex-wrap gap-4"
        >
          <div>
            <h1 className="text-2xl sm:text-3xl font-[Poppins] font-bold text-[#292929] flex items-center gap-2">
              My Tasks
              <Sparkles className="w-6 h-6 text-[#974FD0]" />
            </h1>
            <p className="font-[Poppins] text-sm text-[#737171] mt-1">
              Organize, track, and finish what matters most.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0px 8px 20px rgba(151, 79, 208, 0.35)' }}
            whileTap={{ scale: 0.96 }}
            onClick={handleAddNew}
            className="inline-flex w-full sm:w-auto justify-center items-center gap-2 bg-[#974FD0] hover:bg-[#843eb8] text-[#FAF9FB] font-[Poppins] font-medium px-6 py-3 sm:py-2.5 rounded-xl shadow-md transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add New Task
          </motion.button>
        </motion.div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8">
          {[
            { label: 'Total Tasks', value: totalTasks, icon: ClipboardList, color: 'text-[#974FD0]', bg: 'bg-[#F5EEFC]' },
            { label: 'Active', value: activeTasks, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Completed', value: completedTasks, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + idx * 0.1, duration: 0.4 }}
              className="bg-white/90 backdrop-blur-sm p-5 rounded-2xl border border-[#F0E4FA] shadow-sm shadow-[#974FD0]/5 flex items-center gap-4"
            >
              <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm text-[#737171] font-[Poppins]">{stat.label}</p>
                <p className="text-2xl font-bold text-[#292929] font-[Poppins]">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Task Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 shadow-2xl shadow-[#974FD0]/20 border border-[#F0E4FA]"
            >
              <TaskForm
                onSubmit={handleSubmit}
                editingTask={editingTask}
                onCancel={() => {
                  setShowForm(false);
                  setEditingTask(null);
                }}
              />
            </motion.div>
          </div>
        )}

        {/* Empty State or Category Sections */}
        {tasks.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="relative bg-white/90 backdrop-blur-sm rounded-3xl border-2 border-dashed border-[#E9D8FD] p-6 sm:p-12 text-center shadow-lg shadow-[#974FD0]/5 overflow-hidden mt-6"
          >
            {/* Soft corner glows */}
            <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#974FD0]/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-[#E9D8FD]/30 blur-3xl" />

            {/* Floating icon */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 w-20 h-20 mx-auto mb-6 rounded-2xl bg-[#F5EEFC] border border-[#E9D8FD] flex items-center justify-center"
            >
              <ClipboardList className="w-10 h-10 text-[#974FD0]" />
            </motion.div>

            <h2 className="font-[Poppins] text-2xl font-semibold text-[#292929] mb-2 relative z-10">
              No tasks yet
            </h2>
            <p className="font-[Poppins] text-[#737171] max-w-md mx-auto mb-7 relative z-10">
              Your workspace is clear. Create your first task to start tracking your goals and progress.
            </p>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0px 10px 24px rgba(151, 79, 208, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddNew}
              className="relative z-10 inline-flex items-center gap-2 bg-[#974FD0] hover:bg-[#843eb8] text-[#FAF9FB] font-[Poppins] font-medium px-8 py-3 rounded-xl shadow-md transition-colors"
            >
              <Plus className="w-5 h-5" />
              Create Your First Task
            </motion.button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {categoryOrder.map((cat, idx) => (
              <motion.div
                key={cat}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08, duration: 0.4 }}
              >
                <CategorySection
                  title={cat}
                  tasks={groupedTasks[cat]}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onToggleComplete={handleToggleComplete}
                />
              </motion.div>
            ))}
          </div>
        )}

        {/* Back to Top */}
        <div className="flex justify-center mt-12">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-sm font-[Poppins] font-medium text-[#974FD0] bg-[#F5EEFC] hover:bg-[#E9D8FD] px-5 py-2 rounded-full transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
            Back to Top
          </motion.button>
        </div>

      </div>
    </div>
  );
};
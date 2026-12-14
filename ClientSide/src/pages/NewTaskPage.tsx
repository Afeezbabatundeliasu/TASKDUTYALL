import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTask } from '../services/api';
import type { TaskInput } from '../types';
import { motion } from 'framer-motion';
import { Calendar, Tag, CheckCircle2, ArrowUp, Sparkles, FileText, AlertCircle } from 'lucide-react';

interface NewTaskPageProps {
  onTaskCreated?: () => void;
}

export const NewTaskPage: React.FC<NewTaskPageProps> = ({ onTaskCreated }) => {
  const navigate = useNavigate();
  const today = new Date().toISOString().split('T')[0];
  const [form, setForm] = useState<Omit<TaskInput, '_id'>>({
    title: '',
    description: '',
    category: 'Personal',
    completed: false,
    dueDate: new Date().toISOString().split('T')[0],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setError('');
  };

  const handleCategorySelect = (category: TaskInput['category']) => {
    setForm(prev => ({ ...prev, category }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Task title is required');
      return;
    }
    if (!form.dueDate) {
      setError('Due date is required');
      return;
    }
    if (form.dueDate < today) {
      setError('Due date cannot be in the past');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await createTask(form as TaskInput);
      setForm({
        title: '',
        description: '',
        category: 'Personal',
        completed: false,
        dueDate: new Date().toISOString().split('T')[0],
      });
      onTaskCreated?.();
      navigate('/my-tasks');
    } catch (err) {
      setError('Failed to create task. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categories: TaskInput['category'][] = ['Work', 'Personal', 'Urgent', 'Important'];

  const categoryBadgeColor: Record<string, string> = {
    Work: 'bg-blue-100 text-blue-700',
    Personal: 'bg-[#F5EEFC] text-[#974FD0]',
    Urgent: 'bg-red-100 text-red-600',
    Important: 'bg-amber-100 text-amber-700',
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#FCFAFF] via-[#F9F5FF] to-[#F3EAFC] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      
      {/* Decorative animated background dots */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-20 left-10 w-40 h-40 rounded-full bg-[#974FD0]/[0.06] blur-2xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-20 right-10 w-56 h-56 rounded-full bg-[#E9D8FD]/40 blur-3xl"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Page Heading */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-[Poppins] font-bold text-[#292929] flex items-center gap-2">
            New Task
            <Sparkles className="w-7 h-7 text-[#974FD0]" />
          </h1>
          <p className="text-[#737171] font-[Poppins] mt-1">
            Create a new task to stay organized
          </p>
        </motion.div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          
          {/* LEFT: Live Preview Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-2 lg:sticky lg:top-8"
          >
            <div className="relative bg-white rounded-3xl p-5 sm:p-6 shadow-xl shadow-[#974FD0]/10 border border-[#F0E4FA] overflow-hidden">
              {/* Top purple accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#974FD0] via-[#B27AE8] to-[#E9D8FD]" />
              
              <p className="text-xs font-[Poppins] font-semibold uppercase tracking-wider text-[#974FD0] mb-4 flex items-center gap-1.5">
                <FileText className="w-4 h-4" />
                Live Preview
              </p>

              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <h3 className="font-[Poppins] font-bold text-[#292929] text-xl mb-2 break-words">
                  {form.title.trim() || 'Your task title...'}
                </h3>
                <p className="font-[Poppins] text-sm text-[#737171] mb-5 break-words whitespace-pre-wrap">
                  {(form.description ?? '').trim() || 'Your task description will appear here as you type.'}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-[Poppins] font-medium ${categoryBadgeColor[form.category] || 'bg-[#F5EEFC] text-[#974FD0]'}`}>
                    <Tag className="w-3.5 h-3.5" />
                    {form.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-[Poppins] font-medium bg-[#FAF7FE] text-[#737171] border border-[#E9D8FD]">
                    <Calendar className="w-3.5 h-3.5" />
                    {form.dueDate}
                  </span>
                </div>

                <div className={`inline-flex items-center gap-2 text-sm font-[Poppins] font-medium ${form.completed ? 'text-emerald-600' : 'text-[#974FD0]'}`}>
                  <CheckCircle2 className="w-4 h-4" />
                  {form.completed ? 'Marked as completed' : 'In progress / Not completed'}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT: Form Card */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 bg-white p-5 sm:p-8 rounded-3xl shadow-xl shadow-[#974FD0]/10 border border-[#F0E4FA] space-y-6"
          >
            {/* Task Title */}
            <div>
              <label className="block text-[#292929] font-[Poppins] font-semibold mb-2">Task Title</label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="E.g. Project Defense, Assignment ..."
                className="w-full p-3 border-2 border-[#E9D8FD] bg-[#FAF7FE] rounded-xl text-[#292929] placeholder-[#9CA3AF] focus:outline-none focus:border-[#974FD0] focus:ring-2 focus:ring-[#974FD0]/25 transition"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-[#292929] font-[Poppins] font-semibold mb-2">Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Briefly describe your task..."
                rows={4}
                className="w-full p-3 border-2 border-[#E9D8FD] bg-[#FAF7FE] rounded-xl text-[#292929] placeholder-[#9CA3AF] focus:outline-none focus:border-[#974FD0] focus:ring-2 focus:ring-[#974FD0]/25 transition resize-none"
              />
            </div>

            {/* Due Date */}
            <div>
              <label className="block text-[#292929] font-[Poppins] font-semibold mb-2">Due Date</label>
              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                min={today}
                onChange={handleChange}
                className="w-full p-3 border-2 border-[#E9D8FD] bg-[#FAF7FE] rounded-xl text-[#292929] focus:outline-none focus:border-[#974FD0] focus:ring-2 focus:ring-[#974FD0]/25 transition"
                required
              />
            </div>

            {/* Tags / Category */}
            <div>
              <label className="block text-[#292929] font-[Poppins] font-semibold mb-2">Tags (Category)</label>
              <div className="flex flex-wrap gap-3">
                {categories.map(cat => (
                  <motion.button
                    key={cat}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    onClick={() => handleCategorySelect(cat)}
                    className={`px-5 py-2 rounded-full border-2 font-[Poppins] text-sm font-medium transition-all ${
                      form.category === cat
                        ? 'bg-[#974FD0] text-white border-[#974FD0] shadow-md shadow-[#974FD0]/30'
                        : 'bg-white text-[#737171] border-[#E9D8FD] hover:border-[#974FD0] hover:text-[#974FD0]'
                    }`}
                  >
                    {cat}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Done checkbox */}
            <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl bg-[#FAF7FE] border border-[#F0E4FA] hover:border-[#E9D8FD] transition">
              <input
                type="checkbox"
                name="completed"
                checked={form.completed}
                onChange={handleChange}
                className="w-5 h-5 accent-[#974FD0] rounded cursor-pointer"
              />
              <span className="text-[#292929] font-[Poppins] font-medium text-sm">
                Done (Mark as completed)
              </span>
            </label>

            {/* Error */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-red-600 bg-red-50 border border-red-200 p-3 rounded-xl text-sm font-[Poppins]"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </motion.div>
            )}

            {/* Submit */}
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: '0px 10px 24px rgba(151, 79, 208, 0.35)' }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full bg-[#974FD0] hover:bg-[#843eb8] text-[#FAF9FB] font-[Poppins] font-semibold py-3 rounded-xl transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Creating...
                </>
              ) : (
                'Create Task'
              )}
            </motion.button>
          </motion.form>
        </div>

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
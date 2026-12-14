import React, { useEffect, useState } from 'react';
import type { Task } from '../types';
import { fetchTrashedTasks, restoreTask, permanentDeleteTask } from '../services/api';
import { motion } from 'framer-motion';
import { Trash2, RotateCcw, Clock, AlertTriangle, RefreshCw, AlertCircle } from 'lucide-react';

const BinPage: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTrashedTasks();
      console.log('Trashed tasks:', data);
      setTasks(data);
    } catch (err: any) {
      console.error('Error loading trash:', err);
      setError(err.response?.data?.error || err.message || 'Failed to load trash');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleRestore = async (id: string) => {
    try {
      await restoreTask(id);
      loadTasks();
    } catch (err: any) {
      console.error('Error restoring task:', err);
      alert('Failed to restore task. Please try again.');
    }
  };

  const handlePermanentDelete = async (id: string) => {
    if (window.confirm('Permanently delete this task? This cannot be undone.')) {
      try {
        await permanentDeleteTask(id);
        loadTasks();
      } catch (err: any) {
        console.error('Error deleting task:', err);
        alert('Failed to delete task. Please try again.');
      }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#FCFAFF] via-white to-[#F9F5FF]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-10 h-10 border-4 border-[#E9D8FD] border-t-[#974FD0] rounded-full mb-4"
        />
        <p className="font-[Poppins] text-[#974FD0] font-medium">Loading bin...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#FCFAFF] via-white to-[#F9F5FF] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#F5EEFC] border border-[#E9D8FD] flex items-center justify-center">
              <Trash2 className="w-7 h-7 text-[#974FD0]" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-[Poppins] font-bold text-[#292929]">Bin</h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-red-50 border border-red-200 text-red-700 p-6 rounded-2xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
              <p className="font-[Poppins] text-sm">Error loading trash: {error}</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={loadTasks}
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-[Poppins] font-medium text-sm px-5 py-2.5 rounded-xl transition-colors shrink-0"
            >
              <RefreshCw className="w-4 h-4" />
              Retry
            </motion.button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FCFAFF] via-white to-[#F9F5FF] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between flex-wrap gap-4 mb-8"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#F5EEFC] border border-[#E9D8FD] flex items-center justify-center shadow-sm shadow-[#974FD0]/10">
              <Trash2 className="w-7 h-7 text-[#974FD0]" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-[Poppins] font-bold text-[#292929] flex items-center gap-2">
                Bin
                {tasks.length > 0 && (
                  <span className="text-sm font-semibold bg-[#F5EEFC] text-[#974FD0] px-3 py-1 rounded-full">
                    {tasks.length}
                  </span>
                )}
              </h1>
              <p className="font-[Poppins] text-sm text-[#737171] mt-0.5">
                Deleted tasks stay here until you restore or remove them.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Empty State */}
        {tasks.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="relative bg-white/90 backdrop-blur-sm rounded-3xl border-2 border-dashed border-[#E9D8FD] p-6 sm:p-12 text-center shadow-lg shadow-[#974FD0]/5 overflow-hidden"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#974FD0]/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-[#E9D8FD]/30 blur-3xl" />

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 w-20 h-20 mx-auto mb-6 rounded-2xl bg-[#F5EEFC] border border-[#E9D8FD] flex items-center justify-center"
            >
              <Trash2 className="w-10 h-10 text-[#974FD0]" />
            </motion.div>

            <h2 className="font-[Poppins] text-2xl font-semibold text-[#292929] mb-2 relative z-10">
              Your bin is empty
            </h2>
            <p className="font-[Poppins] text-[#737171] max-w-md mx-auto relative z-10">
              Nothing to clean up right now. Deleted tasks will appear here.
            </p>
          </motion.div>
        ) : (
          /* Deleted Tasks Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
            {tasks.map((task, idx) => (
              <motion.div
                key={task._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.07, duration: 0.4 }}
                className="relative bg-white rounded-2xl p-5 shadow-md shadow-[#974FD0]/5 border border-[#F0E4FA] hover:shadow-lg hover:shadow-[#974FD0]/10 hover:border-[#974FD0]/30 transition-all overflow-hidden"
              >
                {/* Left purple accent */}
                <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-gradient-to-b from-[#974FD0] to-[#E9D8FD]" />

                <div className="pl-3">
                  <h3 className="font-[Poppins] font-semibold text-lg text-[#292929] break-words">
                    {task.title}
                  </h3>
                  <p className="font-[Poppins] text-sm text-[#737171] mt-1 break-words whitespace-pre-wrap">
                    {task.description || 'No description'}
                  </p>

                  {/* Deleted timestamp pill */}
                  <div className="inline-flex items-center gap-1.5 mt-3 text-xs font-[Poppins] text-[#737171] bg-[#FAF7FE] border border-[#F0E4FA] px-3 py-1 rounded-full">
                    <Clock className="w-3.5 h-3.5 text-[#974FD0]" />
                    Deleted at:{' '}
                    {(task as Task & { deletedAt?: string }).deletedAt
                      ? new Date((task as Task & { deletedAt?: string }).deletedAt as string).toLocaleString()
                      : 'Unknown time'}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3 mt-5">
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => handleRestore(task._id)}
                      className="inline-flex items-center gap-1.5 bg-[#F5EEFC] hover:bg-[#E9D8FD] text-[#974FD0] font-[Poppins] font-medium text-sm px-4 py-2 rounded-xl transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Restore
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => handlePermanentDelete(task._id)}
                      className="inline-flex items-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 font-[Poppins] font-medium text-sm px-4 py-2 rounded-xl transition-colors"
                    >
                      <AlertTriangle className="w-4 h-4" />
                      Delete Permanently
                    </motion.button>
                  </div>
                </div>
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
            // className="inline-flex items-center gap-2 text-sm font-[Poppins] font-medium text-[#974FD0] bg-[#F5EEFC] hover:bg-[#E9D8FD] px-5 py-2 rounded-full transition-colors"
          >
          </motion.button>
        </div>

      </div>
    </div>
  );
};

export default BinPage;
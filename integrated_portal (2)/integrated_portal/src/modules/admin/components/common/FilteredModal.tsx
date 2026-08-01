import React from 'react';
import { useApp } from '../../context/AppContext';
import { StatusPill } from './StatusPill';
import { X, Eye, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const FilteredModal: React.FC = () => {
  const { filteredModalState, closeFilteredModal, complaints, navigateToTimeline } = useApp();
  const filteredModal = filteredModalState;

  if (!filteredModal?.isOpen) return null;

  // Filter complaints based on modal trigger condition
  const matchingComplaints = complaints.filter(c => {
    if (filteredModal.filterType === 'status') {
      if (filteredModal.filterValue === 'All') return true;
      if (filteredModal.filterValue === 'Pending' || filteredModal.filterValue === 'Submitted') {
        return c.status === 'Submitted' || c.status === 'Assigned' || c.status === 'Approved' || c.status === 'Under Investigation';
      }
      if (filteredModal.filterValue === 'In Progress') {
        return c.status === 'Work In Progress' || c.status === 'Solution Uploaded';
      }
      if (filteredModal.filterValue === 'Solved' || filteredModal.filterValue === 'Resolved') {
        return c.status === 'Resolved';
      }
      return c.status === filteredModal.filterValue;
    }

    if (filteredModal.filterType === 'category') {
      return c.category === filteredModal.filterValue;
    }

    if (filteredModal.filterType === 'moderator') {
      return c.moderatorName.includes(filteredModal.filterValue);
    }

    if (filteredModal.filterType === 'day') {
      return true; // demo match
    }

    return true;
  });

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-[#0F172A] w-full max-w-4xl p-6 card-20 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 max-h-[85vh] flex flex-col justify-between"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white font-['Plus_Jakarta_Sans']">
                {filteredModal.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Found {matchingComplaints.length} matching grievances. Click any row to view timeline.
              </p>
            </div>
            <button
              onClick={closeFilteredModal}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Table Container */}
          <div className="overflow-y-auto flex-1 rounded-xl border border-slate-200/80 dark:border-slate-800">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 sticky top-0">
                  <th className="py-3 px-4">Grievance ID</th>
                  <th className="py-3 px-4">Student</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Priority</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-xs font-medium">
                {matchingComplaints.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-slate-400">
                      No matching grievances found for this filter.
                    </td>
                  </tr>
                ) : (
                  matchingComplaints.map(c => (
                    <tr
                      key={c.id}
                      className="hover:bg-purple-50/40 dark:hover:bg-purple-950/20 transition-colors cursor-pointer"
                      onClick={() => {
                        closeFilteredModal();
                        navigateToTimeline(c.id);
                      }}
                    >
                      <td className="py-3 px-4 font-bold text-purple-700 dark:text-purple-400 font-mono">
                        {c.id}
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                        {c.studentName}
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">
                        {c.category}
                      </td>
                      <td className="py-3 px-4">
                        <StatusPill priority={c.priority} size="sm" />
                      </td>
                      <td className="py-3 px-4">
                        <StatusPill status={c.status} size="sm" />
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button className="p-1.5 rounded-lg text-purple-600 bg-purple-50 dark:bg-purple-950 font-bold text-xs flex items-center gap-1 ml-auto">
                          <Eye className="w-3.5 h-3.5" />
                          <span>View</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="flex justify-end pt-2">
            <button
              onClick={closeFilteredModal}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-purple-600 text-white hover:bg-purple-700 shadow-md shadow-purple-600/20"
            >
              Close Window
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

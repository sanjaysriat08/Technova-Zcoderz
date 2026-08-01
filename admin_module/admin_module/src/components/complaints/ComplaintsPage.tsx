import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StatusPill } from '../common/StatusPill';
import {
  Search,
  Eye,
  AlertCircle,
} from 'lucide-react';

export const ComplaintsPage: React.FC = () => {
  const {
    complaints,
    departments,
    navigateToTimeline,
  } = useApp();

  // Filters state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [selectedPriority, setSelectedPriority] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');

  const filteredComplaints = complaints.filter(c => {
    if (selectedCategory !== 'All' && c.category !== selectedCategory) return false;
    if (selectedDept !== 'All' && c.department !== selectedDept) return false;
    if (selectedPriority !== 'All' && c.priority !== selectedPriority) return false;
    if (selectedStatus !== 'All' && c.status !== selectedStatus) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        c.id.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.studentName.toLowerCase().includes(q) ||
        c.moderatorName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6 pb-12 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Header Banner - White & Violet styling */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-purple-600" />
            <span>Complaints Management</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Filter, inspect, and track end-to-end status lifecycle for every campus ticket.
          </p>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          {/* Search */}
          <div className="lg:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search complaint ID, student, keyword..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-600 font-medium"
            />
          </div>

          {/* Category Filter */}
          <div>
            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 font-bold"
            >
              <option value="All">Category: All</option>
              <option value="Hostel & Housing">Hostel & Housing</option>
              <option value="Network & Wi-Fi">Network & Wi-Fi</option>
              <option value="Mess Hygiene & Food">Mess Hygiene & Food</option>
              <option value="Academic & Examination">Academic & Examination</option>
              <option value="Campus Shuttle & Parking">Campus Shuttle & Parking</option>
              <option value="Sanitation & Hygiene">Sanitation & Hygiene</option>
            </select>
          </div>

          {/* Department Filter */}
          <div>
            <select
              value={selectedDept}
              onChange={e => setSelectedDept(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 font-bold"
            >
              <option value="All">Department: All</option>
              {departments.map(d => (
                <option key={d.id} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          {/* Priority Filter */}
          <div>
            <select
              value={selectedPriority}
              onChange={e => setSelectedPriority(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 font-bold"
            >
              <option value="All">Priority: All</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={selectedStatus}
              onChange={e => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 font-bold"
            >
              <option value="All">Status: All</option>
              <option value="Submitted">Submitted</option>
              <option value="Assigned">Assigned</option>
              <option value="Under Investigation">Under Investigation</option>
              <option value="Work In Progress">Work In Progress</option>
              <option value="Solution Uploaded">Solution Uploaded</option>
              <option value="Resolved">Resolved</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        </div>

        {/* Complaints Data Table - Fully Scrollable for Mobile & Tablet */}
        <div className="overflow-x-auto rounded-xl border border-slate-100">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100">
                <th className="py-3.5 px-4">Complaint ID</th>
                <th className="py-3.5 px-4">Student</th>
                <th className="py-3.5 px-4">Category & Department</th>
                <th className="py-3.5 px-4">Moderator</th>
                <th className="py-3.5 px-4">Priority</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Created Date</th>
                <th className="py-3.5 px-4 text-right">View Timeline</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-xs font-medium">
              {filteredComplaints.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-8 text-slate-400 font-semibold">
                    No complaints match current filter criteria.
                  </td>
                </tr>
              ) : (
                filteredComplaints.map(c => (
                  <tr
                    key={c.id}
                    className="hover:bg-purple-50/40 transition-colors cursor-pointer group"
                    onClick={() => navigateToTimeline(c.id)}
                  >
                    <td className="py-3.5 px-4 font-bold text-purple-700 font-mono">
                      {c.id}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={c.studentAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150'}
                          alt={c.studentName}
                          className="w-7 h-7 rounded-full object-cover ring-2 ring-purple-600/20"
                        />
                        <div>
                          <p className="font-bold text-slate-900">{c.studentName}</p>
                          <p className="text-[10px] text-slate-400 font-mono">{c.studentRollNo}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-800">{c.title}</p>
                      <p className="text-[11px] text-slate-500">
                        {c.category} • <span className="text-purple-700 font-bold">{c.department}</span>
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 font-medium">
                      👤 {c.moderatorName}
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusPill priority={c.priority} size="sm" />
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusPill status={c.status} size="sm" />
                    </td>
                    <td className="py-3.5 px-4 text-slate-500 font-mono text-[11px]">
                      {c.createdDate}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {/* ONLY View Complaint Timeline button is kept as requested */}
                      <button
                        onClick={e => {
                          e.stopPropagation();
                          navigateToTimeline(c.id);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-purple-50 text-purple-700 hover:bg-purple-600 hover:text-white font-bold text-xs transition-all inline-flex items-center gap-1.5"
                        title="View Complaint Timeline"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Timeline</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

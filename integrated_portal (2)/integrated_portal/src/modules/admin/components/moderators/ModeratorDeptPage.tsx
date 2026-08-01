import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StatusPill } from '../common/StatusPill';
import {
  Users,
  Building2,
  Plus,
  ArrowRightLeft,
  Power,
  BarChart,
  Trash2,
  Search,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ModeratorDeptPage: React.FC = () => {
  const {
    moderators,
    departments,
    toggleModeratorStatus,
    transferModeratorComplaints,
    deleteDepartment,
    addModerator,
    addDepartment,
    openFilteredModal,
  } = useApp();

  const [activeSection, setActiveSection] = useState<'moderators' | 'departments'>('moderators');
  const [modSearch, setModSearch] = useState<string>('');
  const [deptSearch, setDeptSearch] = useState<string>('');

  // Modals state
  const [isAddModOpen, setIsAddModOpen] = useState<boolean>(false);
  const [isTransferOpen, setIsTransferOpen] = useState<boolean>(false);
  const [isAddDeptOpen, setIsAddDeptOpen] = useState<boolean>(false);

  // Transfer state
  const [fromModId, setFromModId] = useState<string>('');
  const [toModId, setToModId] = useState<string>('');

  // New Mod form
  const [newModName, setNewModName] = useState<string>('');
  const [newModEmail, setNewModEmail] = useState<string>('');
  const [newModDept, setNewModDept] = useState<string>(departments[0]?.name || 'Facilities & Maintenance');

  // New Dept form
  const [newDeptName, setNewDeptName] = useState<string>('');
  const [newDeptMod, setNewDeptMod] = useState<string>(moderators[0]?.id || '');

  // Statistics calculation
  const totalModerators = moderators.length;
  const activeModerators = moderators.filter(m => m.status === 'Active').length;
  const disabledModerators = moderators.filter(m => m.status === 'Disabled').length;
  const deptsAssigned = new Set(moderators.map(m => m.department)).size;

  const totalDepartments = departments.length;
  const deptsWithoutMod = departments.filter(d => !d.moderatorId || d.assignedModerator === 'Unassigned').length;
  const avgComplaintsPerDept = (
    departments.reduce((acc, d) => acc + d.totalComplaints, 0) / (departments.length || 1)
  ).toFixed(1);

  const handleCreateModerator = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newModName || !newModEmail) return;
    addModerator({
      name: newModName,
      email: newModEmail,
      department: newModDept,
      status: 'Active',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    });
    setNewModName('');
    setNewModEmail('');
    setIsAddModOpen(false);
  };

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fromModId || !toModId || fromModId === toModId) return;
    transferModeratorComplaints(fromModId, toModId);
    setIsTransferOpen(false);
  };

  const handleCreateDepartment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeptName) return;
    const selectedModObj = moderators.find(m => m.id === newDeptMod);
    addDepartment({
      name: newDeptName,
      assignedModerator: selectedModObj ? selectedModObj.name : 'Unassigned',
      moderatorId: selectedModObj ? selectedModObj.id : '',
      icon: 'Building2',
    });
    setNewDeptName('');
    setIsAddDeptOpen(false);
  };

  return (
    <div className="space-y-6 pb-12 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Header & Section Switcher - Pure White and Violet */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Departments & Moderator Management
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Assign staff leads, manage department queues, and transfer active grievance workloads.
          </p>
        </div>

        {/* Tab switch buttons */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-50 rounded-2xl border border-slate-100">
          <button
            onClick={() => setActiveSection('moderators')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSection === 'moderators'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
                : 'text-slate-600 hover:text-purple-700 hover:bg-white'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Moderators ({totalModerators})</span>
          </button>
          <button
            onClick={() => setActiveSection('departments')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSection === 'departments'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
                : 'text-slate-600 hover:text-purple-700 hover:bg-white'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Departments ({totalDepartments})</span>
          </button>
        </div>
      </div>

      {/* SECTION 1: MODERATOR MANAGEMENT */}
      {activeSection === 'moderators' && (
        <div className="space-y-6">
          {/* Moderator Statistics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Moderators</p>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                {totalModerators}
              </h3>
            </div>
            <div className="bg-emerald-50/60 p-5 rounded-2xl border border-emerald-100 shadow-2xs">
              <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                Active Moderators
              </p>
              <h3 className="text-2xl font-extrabold text-emerald-950 mt-1">
                {activeModerators}
              </h3>
            </div>
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-2xs">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Disabled Moderators
              </p>
              <h3 className="text-2xl font-extrabold text-slate-800 mt-1">
                {disabledModerators}
              </h3>
            </div>
            <div className="bg-purple-50/60 p-5 rounded-2xl border border-purple-100 shadow-2xs">
              <p className="text-xs font-bold text-purple-700 uppercase tracking-wider">
                Departments Assigned
              </p>
              <h3 className="text-2xl font-extrabold text-purple-950 mt-1">
                {deptsAssigned}
              </h3>
            </div>
          </div>

          {/* Action Header & Search */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search moderator name or email..."
                  value={modSearch}
                  onChange={e => setModSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-600 font-medium"
                />
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={() => setIsTransferOpen(true)}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-purple-50 text-purple-700 hover:bg-purple-100 text-xs font-bold transition-all border border-purple-100"
                >
                  <ArrowRightLeft className="w-3.5 h-3.5" />
                  <span>Transfer Complaints</span>
                </button>
                <button
                  onClick={() => setIsAddModOpen(true)}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md shadow-purple-600/20 transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Moderator</span>
                </button>
              </div>
            </div>

            {/* Moderators Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-100">
              <table className="w-full text-left border-collapse min-w-[650px]">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100">
                    <th className="py-3.5 px-4">Moderator Name</th>
                    <th className="py-3.5 px-4">Department</th>
                    <th className="py-3.5 px-4">Assigned Complaints</th>
                    <th className="py-3.5 px-4">Avg Resolution</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-xs font-medium">
                  {moderators
                    .filter(
                      m =>
                        m.name.toLowerCase().includes(modSearch.toLowerCase()) ||
                        m.email.toLowerCase().includes(modSearch.toLowerCase()) ||
                        m.department.toLowerCase().includes(modSearch.toLowerCase())
                    )
                    .map(mod => (
                      <tr key={mod.id} className="hover:bg-purple-50/30 transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={mod.avatar}
                              alt={mod.name}
                              className="w-9 h-9 rounded-full object-cover ring-2 ring-purple-600/20"
                            />
                            <div>
                              <p className="font-bold text-slate-900">{mod.name}</p>
                              <p className="text-[11px] text-slate-500">{mod.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-slate-700">
                          {mod.department}
                        </td>
                        <td className="py-3.5 px-4">
                          <button
                            onClick={() => openFilteredModal(`Complaints for ${mod.name}`, 'moderator', mod.name)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 font-bold hover:underline"
                          >
                            <span>{mod.assignedComplaints} Active</span>
                          </button>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 font-mono">
                          {mod.avgResolutionHours} hrs
                        </td>
                        <td className="py-3.5 px-4">
                          <StatusPill status={mod.status} size="sm" />
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => openFilteredModal(`Performance: ${mod.name}`, 'moderator', mod.name)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-purple-600 hover:bg-purple-50"
                              title="View Performance"
                            >
                              <BarChart className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => toggleModeratorStatus(mod.id)}
                              className={`p-1.5 rounded-lg transition-colors ${
                                mod.status === 'Active'
                                  ? 'text-amber-500 hover:bg-amber-50'
                                  : 'text-emerald-600 hover:bg-emerald-50'
                              }`}
                              title={mod.status === 'Active' ? 'Disable Moderator' : 'Enable Moderator'}
                            >
                              <Power className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: DEPARTMENT MANAGEMENT */}
      {activeSection === 'departments' && (
        <div className="space-y-6">
          {/* Department Statistics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Departments</p>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                {totalDepartments}
              </h3>
            </div>
            <div className="bg-rose-50/60 p-5 rounded-2xl border border-rose-100 shadow-2xs">
              <p className="text-xs font-bold text-rose-700 uppercase tracking-wider">
                Departments Without Moderator
              </p>
              <h3 className="text-2xl font-extrabold text-rose-950 mt-1">
                {deptsWithoutMod}
              </h3>
            </div>
            <div className="bg-purple-50/60 p-5 rounded-2xl border border-purple-100 shadow-2xs">
              <p className="text-xs font-bold text-purple-700 uppercase tracking-wider">
                Average Complaints / Dept
              </p>
              <h3 className="text-2xl font-extrabold text-purple-950 mt-1">
                {avgComplaintsPerDept}
              </h3>
            </div>
          </div>

          {/* Action Header & Search */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search department name..."
                  value={deptSearch}
                  onChange={e => setDeptSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-600 font-medium"
                />
              </div>

              <button
                onClick={() => setIsAddDeptOpen(true)}
                className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md shadow-purple-600/20 transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Create Department</span>
              </button>
            </div>

            {/* Departments Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-100">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100">
                    <th className="py-3.5 px-4">Department</th>
                    <th className="py-3.5 px-4">Assigned Moderator</th>
                    <th className="py-3.5 px-4">Total Complaints</th>
                    <th className="py-3.5 px-4">Pending</th>
                    <th className="py-3.5 px-4">Avg Resolution</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-xs font-medium">
                  {departments
                    .filter(d => d.name.toLowerCase().includes(deptSearch.toLowerCase()))
                    .map(dept => (
                      <tr key={dept.id} className="hover:bg-purple-50/30 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-slate-900 flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-purple-600" />
                          <span>{dept.name}</span>
                        </td>
                        <td className="py-3.5 px-4">
                          {dept.assignedModerator === 'Unassigned' ? (
                            <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold">
                              ⚠️ Unassigned
                            </span>
                          ) : (
                            <span className="font-semibold text-slate-800">
                              👤 {dept.assignedModerator}
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 font-bold text-slate-900">
                          {dept.totalComplaints}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold">
                            {dept.pendingComplaints} Pending
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 font-mono">
                          {dept.avgResolutionDays} days
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => deleteDepartment(dept.id)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                              title="Delete Department"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* CREATE MODERATOR MODAL */}
      <AnimatePresence>
        {isAddModOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white w-full max-w-md p-6 rounded-2xl shadow-2xl border border-slate-100 space-y-4"
            >
              <h3 className="text-lg font-bold text-slate-900">
                Create New Moderator
              </h3>
              <form onSubmit={handleCreateModerator} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Arthur Pendelton"
                    value={newModName}
                    onChange={e => setNewModName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-purple-600 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Campus Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. arthur.p@campus.edu"
                    value={newModEmail}
                    onChange={e => setNewModEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-purple-600 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Department
                  </label>
                  <select
                    value={newModDept}
                    onChange={e => setNewModDept(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-purple-600 font-bold"
                  >
                    {departments.map(d => (
                      <option key={d.id} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsAddModOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-purple-600 text-white hover:bg-purple-700 shadow-md shadow-purple-600/20"
                  >
                    Create Moderator
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* TRANSFER COMPLAINTS MODAL */}
      <AnimatePresence>
        {isTransferOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white w-full max-w-md p-6 rounded-2xl shadow-2xl border border-slate-100 space-y-4"
            >
              <h3 className="text-lg font-bold text-slate-900">
                Transfer Complaint Workload
              </h3>
              <p className="text-xs text-slate-500">
                Reassign all active complaints from one moderator to another.
              </p>
              <form onSubmit={handleTransfer} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    From Moderator (Source)
                  </label>
                  <select
                    value={fromModId}
                    onChange={e => setFromModId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 font-bold"
                  >
                    <option value="">Select source moderator...</option>
                    {moderators.map(m => (
                      <option key={m.id} value={m.id}>
                        {m.name} ({m.assignedComplaints} active)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    To Moderator (Destination)
                  </label>
                  <select
                    value={toModId}
                    onChange={e => setToModId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 font-bold"
                  >
                    <option value="">Select target moderator...</option>
                    {moderators.map(m => (
                      <option key={m.id} value={m.id}>
                        {m.name} ({m.department})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsTransferOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-purple-600 text-white hover:bg-purple-700 shadow-md shadow-purple-600/20"
                  >
                    Transfer Complaints Now
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CREATE DEPARTMENT MODAL */}
      <AnimatePresence>
        {isAddDeptOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white w-full max-w-md p-6 rounded-2xl shadow-2xl border border-slate-100 space-y-4"
            >
              <h3 className="text-lg font-bold text-slate-900">
                Create New Department
              </h3>
              <form onSubmit={handleCreateDepartment} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Department Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sports & Recreation Cell"
                    value={newDeptName}
                    onChange={e => setNewDeptName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-purple-600 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Assign Moderator Incharge
                  </label>
                  <select
                    value={newDeptMod}
                    onChange={e => setNewDeptMod(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-purple-600 font-bold"
                  >
                    <option value="">Leave Unassigned</option>
                    {moderators.map(m => (
                      <option key={m.id} value={m.id}>
                        {m.name} ({m.department})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsAddDeptOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-purple-600 text-white hover:bg-purple-700 shadow-md shadow-purple-600/20"
                  >
                    Create Department
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

import React from 'react';
import { useApp } from '../../context/AppContext';
import { Settings, Moon, Sun, Shield, Bell, Database, Mail, Lock } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { isDarkMode, toggleDarkMode, openFilteredModal } = useApp();

  return (
    <div className="space-y-6 pb-12">
      {/* Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#0F172A] p-6 card-20 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white font-['Plus_Jakarta_Sans']">
            Admin System Settings
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Configure portal preferences, SLA auto-escalation rules, security policies, and theme defaults.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Appearance Settings */}
        <div className="bg-white dark:bg-[#0F172A] p-6 card-20 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-600 flex items-center justify-center">
              {isDarkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white font-['Plus_Jakarta_Sans']">
                Appearance & Theme
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Toggle dark mode interface styling.</p>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Dark Mode Enabled
            </span>
            <button
              onClick={toggleDarkMode}
              className={`w-12 h-6 rounded-full transition-colors relative flex items-center px-1 ${
                isDarkMode ? 'bg-purple-600' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform ${
                  isDarkMode ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* SLA Escalation Rules */}
        <div className="bg-white dark:bg-[#0F172A] p-6 card-20 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white font-['Plus_Jakarta_Sans']">
                SLA Auto-Escalation Thresholds
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Set deadline hours for pending complaints.</p>
            </div>
          </div>

          <div className="space-y-2 text-xs font-medium">
            <div className="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <span>Critical Priority Resolution SLA</span>
              <span className="font-bold font-mono text-purple-600">24 Hours</span>
            </div>
            <div className="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <span>High Priority Resolution SLA</span>
              <span className="font-bold font-mono text-purple-600">48 Hours</span>
            </div>
            <div className="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <span>Standard / Low Priority SLA</span>
              <span className="font-bold font-mono text-purple-600">96 Hours</span>
            </div>
          </div>
        </div>

        {/* System Operations */}
        <div className="bg-white dark:bg-[#0F172A] p-6 card-20 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white font-['Plus_Jakarta_Sans']">
                Data Backup & Maintenance
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Export grievance archives & database snapshots.</p>
            </div>
          </div>

          <button
            onClick={() => openFilteredModal('Database Archive Dump', 'status', 'All')}
            className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all shadow-md shadow-purple-600/20"
          >
            Create Backup Snapshot
          </button>
        </div>
      </div>
    </div>
  );
};

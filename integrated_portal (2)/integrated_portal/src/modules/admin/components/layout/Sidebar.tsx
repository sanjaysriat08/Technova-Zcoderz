import React from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../../../context/AuthContext';
import { PageId } from '../../types';
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  AlertCircle,
  BarChart3,
  Bell,
  User,
  LogOut,
  Shield,
  Clock,
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activePage, setActivePage, setSelectedComplaintId, notifications, complaints, isSidebarOpen, setIsSidebarOpen } = useApp();
  const { logout } = useAuth();

  const unreadCount = notifications.filter(n => !n.read).length;
  const pendingCount = complaints.filter(
    c => c.status !== 'Resolved' && c.status !== 'Closed'
  ).length;

  const navItems: { label: PageId; displayLabel: string; icon: React.FC<{ className?: string }>; badge?: number }[] = [
    { label: 'Dashboard', displayLabel: 'Dashboard', icon: LayoutDashboard },
    { label: 'Complaints', displayLabel: 'Complaints', icon: AlertCircle, badge: pendingCount },
    { label: 'Complaint Timeline', displayLabel: 'Status Tracking', icon: Clock },
    { label: 'Moderator & Department', displayLabel: 'Departments', icon: Users },
    { label: 'Categories', displayLabel: 'Categories', icon: FolderKanban },
    { label: 'Analytics', displayLabel: 'Analytics', icon: BarChart3 },
    { label: 'Notifications', displayLabel: 'Notifications', icon: Bell, badge: unreadCount },
    { label: 'Profile', displayLabel: 'Profile', icon: User },
  ];

  return (
    <>
      {/* Mobile & Tablet Backdrop Overlay */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-0 left-0 bottom-0 z-50 lg:z-auto w-64 bg-white border-r border-slate-100 flex flex-col shrink-0 h-screen lg:h-[calc(100vh-4rem)] select-none transition-all duration-300 ease-in-out ${
          isSidebarOpen ? 'translate-x-0 shadow-2xl lg:shadow-none' : '-translate-x-full hidden'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-600 flex items-center justify-center text-white shadow-sm shadow-purple-600/30 shrink-0">
              <Shield className="w-5 h-5 fill-white/20" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-slate-900 text-base tracking-tight font-['Plus_Jakarta_Sans'] leading-tight">
                Campus Voice
              </span>
              <span className="text-[11px] font-medium text-slate-400">
                Grievance Portal
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activePage === item.label;

            return (
              <button
                key={item.label}
                onClick={() => {
                  if (item.label === 'Complaint Timeline') {
                    setSelectedComplaintId(null);
                  }
                  setActivePage(item.label);
                  // Auto-close sidebar on mobile after navigating
                  if (window.innerWidth < 1024) {
                    setIsSidebarOpen(false);
                  }
                }}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-150 relative group ${
                  isActive
                    ? 'bg-purple-50 text-purple-700 font-bold'
                    : 'text-slate-600 hover:text-purple-700 hover:bg-slate-50'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 transition-transform ${
                    isActive ? 'text-purple-600' : 'text-slate-400 group-hover:text-purple-600'
                  }`}
                />
                <span className="truncate text-xs font-semibold">{item.displayLabel}</span>

                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`ml-auto px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive
                        ? 'bg-purple-600 text-white'
                        : 'bg-purple-100 text-purple-700'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Footer / Logout */}
        <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
          <button
            onClick={async () => {
              if (window.innerWidth < 1024) setIsSidebarOpen(false);
              await logout();
              window.location.href = '/login';
            }}
            className="flex items-center gap-2 text-slate-500 hover:text-rose-600 font-bold transition-colors"
          >
            <LogOut className="w-4 h-4 text-slate-400" />
            <span>Log out</span>
          </button>
          <span className="text-[10px] font-mono text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
            JWT Session
          </span>
        </div>
      </aside>
    </>
  );
};

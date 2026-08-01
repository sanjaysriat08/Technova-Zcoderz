import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Menu,
  Bell,
  Shield,
  CheckCheck,
  ChevronDown,
  ExternalLink,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Header: React.FC = () => {
  const {
    toggleSidebar,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    navigateToTimeline,
    setActivePage,
  } = useApp();

  const [showNotifMenu, setShowNotifMenu] = useState<boolean>(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-100 px-4 sm:px-6 flex items-center justify-between transition-colors shadow-2xs">
      {/* Left section: Hamburger (3 lines) + Brand Logo & Name */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-xl text-slate-600 hover:text-purple-600 hover:bg-purple-50 transition-colors"
          title="Toggle Navigation Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div
          onClick={() => setActivePage('Dashboard')}
          className="flex items-center gap-2.5 cursor-pointer select-none"
        >
          <div className="w-9 h-9 rounded-xl bg-purple-600 flex items-center justify-center text-white shadow-sm shadow-purple-600/30">
            <Shield className="w-5 h-5 fill-white/20" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-slate-900 text-base tracking-tight font-['Plus_Jakarta_Sans'] leading-tight">
              Campus Voice
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              Grievance Portal
            </span>
          </div>
        </div>
      </div>

      {/* Right section: Notification & Profile Pill ONLY */}
      <div className="flex items-center gap-3">
        {/* Notifications Icon Button */}
        <div className="relative">
          <button
            onClick={() => setShowNotifMenu(!showNotifMenu)}
            className="p-2.5 rounded-full text-slate-500 hover:text-purple-600 hover:bg-purple-50 transition-all relative border border-slate-100"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-purple-600 text-white text-[9px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          <AnimatePresence>
            {showNotifMenu && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2 w-80 sm:w-88 bg-white rounded-2xl shadow-xl border border-slate-100 z-50 overflow-hidden"
              >
                <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-900 text-sm">
                      Notifications
                    </h3>
                    {unreadCount > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 text-xs font-bold">
                        {unreadCount} new
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllNotificationsRead}
                      className="text-xs text-purple-600 hover:underline flex items-center gap-1 font-semibold"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-slate-400 text-xs">
                      No notifications at this time.
                    </div>
                  ) : (
                    notifications.map(n => (
                      <div
                        key={n.id}
                        onClick={() => {
                          markNotificationRead(n.id);
                          if (n.linkComplaintId) {
                            navigateToTimeline(n.linkComplaintId);
                            setShowNotifMenu(false);
                          }
                        }}
                        className={`p-3.5 hover:bg-purple-50/50 transition-colors cursor-pointer flex gap-3 ${
                          !n.read ? 'bg-purple-50/30' : ''
                        }`}
                      >
                        <div
                          className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                            !n.read ? 'bg-purple-600' : 'bg-transparent'
                          }`}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-slate-900 truncate">
                            {n.title}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                            {n.message}
                          </p>
                          <div className="flex items-center justify-between mt-2 text-[10px] text-slate-400 font-medium">
                            <span>{n.timestamp}</span>
                            {n.linkComplaintId && (
                              <span className="text-purple-600 font-semibold flex items-center gap-0.5 hover:underline">
                                View Ticket <ExternalLink className="w-2.5 h-2.5" />
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="p-2.5 bg-slate-50 text-center border-t border-slate-100">
                  <button
                    onClick={() => {
                      setActivePage('Notifications');
                      setShowNotifMenu(false);
                    }}
                    className="text-xs text-purple-600 font-bold hover:underline"
                  >
                    See all notifications →
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User Profile Pill matching Image 1: SSAT Sanjay Sri A T */}
        <div
          onClick={() => setActivePage('Profile')}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-50/70 border border-purple-100 text-slate-700 hover:bg-purple-100 transition-all cursor-pointer"
        >
          <div className="w-7 h-7 rounded-full bg-purple-200 text-purple-800 text-[11px] font-extrabold flex items-center justify-center shrink-0">
            SSAT
          </div>
          <span className="text-xs font-bold text-slate-800 hidden sm:inline">
            Sanjay Sri A T
          </span>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:inline" />
        </div>
      </div>
    </header>
  );
};

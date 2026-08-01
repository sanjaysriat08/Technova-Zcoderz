import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { NotificationItem } from '../../types';
import {
  Bell,
  Check,
  CheckCheck,
  Clock,
  ExternalLink,
  X,
  ShieldAlert,
  Inbox,
  Sparkles,
  Info,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const NotificationsPage: React.FC = () => {
  const { notifications, markNotificationRead, markAllNotificationsRead, navigateToTimeline } = useApp();

  const [activeTab, setActiveTab] = useState<'unread' | 'all' | 'read'>('unread');
  const [selectedNotif, setSelectedNotif] = useState<NotificationItem | null>(null);

  const unreadCount = notifications.filter(n => !n.read).length;
  const readCount = notifications.filter(n => n.read).length;

  const filteredNotifications = notifications.filter(n => {
    if (activeTab === 'unread') return !n.read;
    if (activeTab === 'read') return n.read;
    return true;
  });

  const handleNotificationClick = (n: NotificationItem) => {
    // 1. Mark as read immediately (moves it to read items)
    markNotificationRead(n.id);
    // 2. Open pop up dialog
    setSelectedNotif({ ...n, read: true });
  };

  return (
    <div className="space-y-6 pb-12 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Banner - Clear All REMOVED, Unread count highlighted */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Notifications Center
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Real-time updates, moderator assignments, SLA alerts, and ticket status changes.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-2 rounded-xl bg-purple-50 text-purple-700 border border-purple-100 font-extrabold text-xs flex items-center gap-2">
            <Bell className="w-4 h-4 text-purple-600" />
            <span>Unread Alerts: {unreadCount}</span>
          </div>

          {unreadCount > 0 && (
            <button
              onClick={markAllNotificationsRead}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition-all shadow-md shadow-purple-600/20"
            >
              <CheckCheck className="w-4 h-4" />
              <span>Mark All Read</span>
            </button>
          )}
        </div>
      </div>

      {/* Tabs Filter (Unread, All, Read) */}
      <div className="flex items-center gap-2 bg-white p-2 rounded-2xl border border-slate-100 shadow-2xs w-fit">
        <button
          onClick={() => setActiveTab('unread')}
          className={`px-4 py-2 rounded-xl font-bold text-xs transition-all flex items-center gap-2 ${
            activeTab === 'unread'
              ? 'bg-purple-600 text-white shadow-sm shadow-purple-600/30'
              : 'text-slate-600 hover:text-purple-700 hover:bg-purple-50'
          }`}
        >
          <span>Unread</span>
          <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px]">
            {unreadCount}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-2 rounded-xl font-bold text-xs transition-all flex items-center gap-2 ${
            activeTab === 'all'
              ? 'bg-purple-600 text-white shadow-sm shadow-purple-600/30'
              : 'text-slate-600 hover:text-purple-700 hover:bg-purple-50'
          }`}
        >
          <span>All</span>
          <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px]">
            {notifications.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('read')}
          className={`px-4 py-2 rounded-xl font-bold text-xs transition-all flex items-center gap-2 ${
            activeTab === 'read'
              ? 'bg-purple-600 text-white shadow-sm shadow-purple-600/30'
              : 'text-slate-600 hover:text-purple-700 hover:bg-purple-50'
          }`}
        >
          <span>Read</span>
          <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px]">
            {readCount}
          </span>
        </button>
      </div>

      {/* Notifications List */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs space-y-3">
        {filteredNotifications.length === 0 ? (
          <div className="text-center py-12 text-slate-400">
            <Inbox className="w-10 h-10 mx-auto opacity-40 mb-2" />
            <p className="font-semibold text-sm">No notifications found in "{activeTab}" filter.</p>
          </div>
        ) : (
          filteredNotifications.map(n => (
            <div
              key={n.id}
              onClick={() => handleNotificationClick(n)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-4 ${
                !n.read
                  ? 'bg-purple-50/60 border-purple-200/80 shadow-xs hover:border-purple-300'
                  : 'bg-slate-50/50 border-slate-100 hover:border-slate-200 opacity-80'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`p-2.5 rounded-xl shrink-0 ${
                    !n.read
                      ? 'bg-purple-600 text-white shadow-sm shadow-purple-600/30'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-extrabold text-slate-900">{n.title}</h4>
                    {!n.read && (
                      <span className="px-2 py-0.5 rounded-full bg-purple-600 text-white text-[9px] font-bold">
                        NEW UNREAD
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">{n.message}</p>
                  <div className="flex items-center gap-3 mt-2 text-[10px] text-slate-400 font-mono">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {n.timestamp}
                    </span>
                    {n.linkComplaintId && (
                      <span className="text-purple-700 font-bold flex items-center gap-1">
                        Ticket ID: {n.linkComplaintId}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-purple-600 hover:underline">
                  View Pop-up Details →
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pop-up Notification Detail Modal */}
      <AnimatePresence>
        {selectedNotif && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 space-y-5 relative overflow-hidden"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-md shadow-purple-600/30">
                    <Bell className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold text-purple-700 uppercase tracking-wider block">
                      Notification Details
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                      {selectedNotif.title}
                    </h3>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedNotif(null)}
                  className="p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Message Content */}
              <div className="bg-purple-50/60 p-4 rounded-2xl border border-purple-100 space-y-2">
                <p className="text-xs text-slate-800 leading-relaxed font-medium">
                  {selectedNotif.message}
                </p>
                <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono pt-2 border-t border-purple-100/60">
                  <span>Timestamp: {selectedNotif.timestamp}</span>
                  <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    ✓ Marked as Read
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-2">
                {selectedNotif.linkComplaintId && (
                  <button
                    onClick={() => {
                      const cid = selectedNotif.linkComplaintId;
                      setSelectedNotif(null);
                      if (cid) navigateToTimeline(cid);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all shadow-md shadow-purple-600/20 flex items-center gap-2"
                  >
                    <span>Track Complaint Ticket</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={() => setSelectedNotif(null)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

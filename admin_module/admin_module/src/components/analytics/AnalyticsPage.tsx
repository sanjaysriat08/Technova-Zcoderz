import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
  AreaChart,
  Area,
} from 'recharts';
import { TrendingUp, Clock, ThumbsUp, AlertTriangle } from 'lucide-react';
import { CountUp } from '../common/CountUp';

const MONTHLY_DATA = [
  { month: 'Jan', logged: 45, resolved: 42, avgDays: 3.2 },
  { month: 'Feb', logged: 52, resolved: 48, avgDays: 3.0 },
  { month: 'Mar', logged: 68, resolved: 60, avgDays: 2.8 },
  { month: 'Apr', logged: 84, resolved: 79, avgDays: 2.5 },
  { month: 'May', logged: 76, resolved: 72, avgDays: 2.6 },
  { month: 'Jun', logged: 95, resolved: 90, avgDays: 2.4 },
];

const DEPT_SLA_DATA = [
  { department: 'Hostel Main', avgDays: 1.8, benchmark: 2.5 },
  { department: 'IT & Wi-Fi', avgDays: 2.4, benchmark: 2.5 },
  { department: 'Mess Cell', avgDays: 1.2, benchmark: 2.0 },
  { department: 'Academics', avgDays: 4.1, benchmark: 3.0 },
  { department: 'Transport', avgDays: 3.0, benchmark: 3.0 },
  { department: 'Sanitation', avgDays: 1.5, benchmark: 2.0 },
];

export const AnalyticsPage: React.FC = () => {
  return (
    <div className="space-y-6 pb-12 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Banner - Export Analytics PDF button REMOVED */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Analytics & Performance Insights
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Real-time tracking of SLA compliance, department turnaround times, and resolution trends.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Grievances</span>
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-3xl font-extrabold text-slate-900 mt-2">
            <CountUp end={420} />
          </h3>
          <p className="text-xs text-emerald-600 mt-1 font-semibold flex items-center gap-1">
            <span>↑ 12% vs last semester</span>
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Avg SLA Turnaround</span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-3xl font-extrabold text-slate-900 mt-2">
            <CountUp end={2.4} decimals={1} /> <span className="text-lg font-semibold text-slate-500">Days</span>
          </h3>
          <p className="text-xs text-emerald-600 mt-1 font-semibold flex items-center gap-1">
            <span>↓ 0.6 days faster</span>
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Student Satisfaction</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ThumbsUp className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-3xl font-extrabold text-emerald-700 mt-2">
            <CountUp end={94.2} decimals={1} />%
          </h3>
          <p className="text-xs text-slate-400 mt-1 font-medium">Based on 310 student reviews</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Escalation Rate</span>
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-3xl font-extrabold text-slate-900 mt-2">
            <CountUp end={4.1} decimals={1} />%
          </h3>
          <p className="text-xs text-emerald-600 mt-1 font-semibold">
            Well below 8.0% target
          </p>
        </div>
      </div>

      {/* Chart 1: Monthly Trend */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Monthly Grievance Logging vs Resolution Rate
            </h3>
            <p className="text-xs text-slate-500">
              Comparing incoming ticket volume with resolved cases across recent months.
            </p>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MONTHLY_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorLogged" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 12 }} />
              <YAxis tick={{ fill: '#64748B', fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#E2E8F0',
                  borderRadius: '12px',
                  color: '#0F172A',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                }}
              />
              <Legend />
              <Area type="monotone" dataKey="logged" name="Logged Grievances" stroke="#8B5CF6" fillOpacity={1} fill="url(#colorLogged)" />
              <Area type="monotone" dataKey="resolved" name="Resolved Grievances" stroke="#10B981" fillOpacity={1} fill="url(#colorResolved)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: SLA Turnaround by Department */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Departmental SLA Performance (Avg Days vs Target Benchmark)
          </h3>
          <p className="text-xs text-slate-500">
            Departments below target line meet campus compliance standard.
          </p>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={DEPT_SLA_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="department" tick={{ fill: '#64748B', fontSize: 12 }} />
              <YAxis tick={{ fill: '#64748B', fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#E2E8F0',
                  borderRadius: '12px',
                  color: '#0F172A',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                }}
              />
              <Legend />
              <Bar dataKey="avgDays" name="Actual Avg Days" fill="#7C3AED" radius={[6, 6, 0, 0]} />
              <Bar dataKey="benchmark" name="Target SLA Benchmark" fill="#E2E8F0" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

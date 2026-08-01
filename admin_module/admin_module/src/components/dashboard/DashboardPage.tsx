import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CountUp } from '../common/CountUp';
import { StatusPill } from '../common/StatusPill';
import {
  FileText,
  Clock,
  CheckCircle2,
  BarChart3,
  ArrowRight,
  TrendingUp,
  HelpCircle,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';

// Data for Problems by Status Pie Chart
const PIE_DATA = [
  { name: 'In Progress', value: 2, color: '#F59E0B', percent: '50%' },
  { name: 'Resolved', value: 1, color: '#10B981', percent: '25%' },
  { name: 'Rejected', value: 1, color: '#EF4444', percent: '25%' },
];

export const DashboardPage: React.FC = () => {
  const { complaints, navigateToTimeline, setActivePage } = useApp();
  const [hoveredBarIndex, setHoveredBarIndex] = useState<number | null>(null);

  const totalFiled = complaints.length;
  const inProgressCount = complaints.filter(
    c => c.status !== 'Resolved' && c.status !== 'Closed'
  ).length;
  const resolvedCount = complaints.filter(c => c.status === 'Resolved').length;

  // Filter current week's complaints for the Complaint Resolution Time chart
  const currentWeekData = complaints.slice(0, 6).map(c => ({
    id: c.id.replace('CMP-2026-', 'CMP-'),
    fullId: c.id,
    title: c.title,
    category: c.category,
    department: c.department,
    priority: c.priority,
    createdDate: c.createdDate.split(' ')[0],
    resolvedDate:
      c.status === 'Resolved' || c.status === 'Closed'
        ? '2026-07-30'
        : c.status === 'Solution Uploaded'
        ? '2026-07-31'
        : 'In Progress',
    daysTaken: c.daysToResolve || 2,
  }));

  // Custom Label Renderer for Pie Chart
  const renderCustomizedLabel = (props: any) => {
    const { cx, cy, midAngle, outerRadius, percent, name } = props;
    const RADIAN = Math.PI / 180;
    const radius = outerRadius + 22;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="#475569"
        textAnchor={x > cx ? 'start' : 'end'}
        dominantBaseline="central"
        className="text-[11px] font-bold fill-slate-700 font-['Plus_Jakarta_Sans',sans-serif]"
      >
        {`${name}: ${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  // Custom Modern Tooltip for Complaint Resolution Time Bar Chart
  const CustomBarTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900/95 backdrop-blur-md text-white p-4 rounded-2xl shadow-xl border border-slate-700/80 space-y-2 text-xs font-['Plus_Jakarta_Sans',sans-serif] min-w-[240px]">
          <div className="flex items-center justify-between border-b border-slate-700/80 pb-2">
            <span className="font-extrabold font-mono text-purple-300 text-sm">
              {data.fullId}
            </span>
            <span className="bg-purple-900/80 text-purple-200 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-purple-700/50">
              {data.priority} Priority
            </span>
          </div>
          <p className="font-extrabold text-slate-100 text-xs leading-snug">
            {data.title}
          </p>
          <div className="space-y-1 text-[11px] text-slate-300 pt-1">
            <p>
              <strong className="text-slate-400 font-bold">Category:</strong>{' '}
              {data.category}
            </p>
            <p>
              <strong className="text-slate-400 font-bold">Department:</strong>{' '}
              {data.department}
            </p>
            <p>
              <strong className="text-slate-400 font-bold">Submitted Date:</strong>{' '}
              {data.createdDate}
            </p>
            <p>
              <strong className="text-slate-400 font-bold">Resolved Date:</strong>{' '}
              {data.resolvedDate}
            </p>
          </div>
          <div className="pt-2 border-t border-slate-700/80 flex items-center justify-between">
            <span className="text-[11px] font-medium text-slate-400">
              Days Taken to Resolve:
            </span>
            <span className="text-sm font-black text-purple-400 font-mono">
              {data.daysTaken} Day{data.daysTaken > 1 ? 's' : ''}
            </span>
          </div>
          <p className="text-[10px] text-purple-300 font-bold text-center pt-1 tracking-tight">
            👉 Click bar to inspect status tracking
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 pb-12 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Header Row */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          Overview
        </h1>
      </div>

      {/* 4 Stat Cards Top Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: TOTAL FILED */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                TOTAL FILED
              </p>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-0.5">
                <CountUp end={totalFiled} duration={800} />
              </h3>
            </div>
          </div>
        </div>

        {/* Card 2: IN PROGRESS */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                IN PROGRESS
              </p>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-0.5">
                <CountUp end={inProgressCount} duration={800} />
              </h3>
            </div>
          </div>
        </div>

        {/* Card 3: RESOLVED */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                RESOLVED
              </p>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-0.5">
                <CountUp end={resolvedCount} duration={800} />
              </h3>
            </div>
          </div>
        </div>

        {/* Card 4: AVERAGE COMPLAINTS PER WEEK */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                AVG COMPLAINTS / WEEK
              </p>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-0.5">
                14.2 <span className="text-xs font-semibold text-slate-400">/ wk</span>
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Enterprise Chart: Complaint Resolution Time */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-50 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-xs">
                <BarChart3 className="w-4 h-4" />
              </div>
              <h2 className="text-base font-extrabold text-slate-900">
                Complaint Resolution Time
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Analyze resolution velocity across tickets logged this week. Click any bar to open full status tracking.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-100">
              <span className="w-2 h-2 rounded-full bg-purple-600 animate-pulse"></span>
              Current Week's Complaints
            </span>
          </div>
        </div>

        {/* Interactive Recharts Vertical Bar Chart */}
        <div className="h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={currentWeekData}
              margin={{ top: 20, right: 20, left: -10, bottom: 25 }}
            >
              <defs>
                <linearGradient id="purpleBarGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8B5CF6" stopOpacity={1} />
                  <stop offset="100%" stopColor="#C084FC" stopOpacity={0.85} />
                </linearGradient>
                <linearGradient id="purpleBarHoverGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6D28D9" stopOpacity={1} />
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity={1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
              <XAxis
                dataKey="id"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748B', fontSize: 11, fontWeight: 700 }}
                label={{
                  value: 'Complaint ID (Click Bar to View Status Tracking)',
                  position: 'insideBottom',
                  offset: -18,
                  fill: '#94A3B8',
                  fontSize: 11,
                  fontWeight: 700,
                }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748B', fontSize: 11, fontWeight: 600 }}
                label={{
                  value: 'Number of Days Taken to Resolve',
                  angle: -90,
                  position: 'insideLeft',
                  offset: 15,
                  fill: '#94A3B8',
                  fontSize: 11,
                  fontWeight: 700,
                }}
              />
              <Tooltip content={<CustomBarTooltip />} cursor={{ fill: 'rgba(243, 232, 255, 0.4)' }} />
              <Bar
                dataKey="daysTaken"
                radius={[8, 8, 0, 0]}
                animationDuration={1000}
                onClick={(entry: any) => {
                  if (entry && entry.fullId) {
                    navigateToTimeline(entry.fullId);
                  }
                }}
                cursor="pointer"
              >
                {currentWeekData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={
                      hoveredBarIndex === index
                        ? 'url(#purpleBarHoverGradient)'
                        : 'url(#purpleBarGradient)'
                    }
                    onMouseEnter={() => setHoveredBarIndex(index)}
                    onMouseLeave={() => setHoveredBarIndex(null)}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Main Grid: Recent Complaints Table (Left 8 cols) & Complaints Breakdown Pie Chart (Right 4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (8 cols): Recent Complaints Table */}
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-slate-900">
              Recent Complaints
            </h2>
            <button
              onClick={() => setActivePage('Complaints')}
              className="text-xs font-bold text-purple-600 hover:text-purple-700 flex items-center gap-1 hover:underline"
            >
              <span>View All Records</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <th className="py-3 px-3">COMPLAINT ID</th>
                  <th className="py-3 px-3">SUBJECT</th>
                  <th className="py-3 px-3">DEPARTMENT</th>
                  <th className="py-3 px-3">STATUS</th>
                  <th className="py-3 px-3 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-xs font-medium">
                {complaints.map(item => (
                  <tr
                    key={item.id}
                    onClick={() => navigateToTimeline(item.id)}
                    className="hover:bg-purple-50/40 transition-colors cursor-pointer group"
                  >
                    <td className="py-3.5 px-3 font-bold text-purple-700 font-mono">
                      {item.id}
                    </td>
                    <td className="py-3.5 px-3 max-w-[180px]">
                      <p className="font-bold text-slate-800 truncate">
                        {item.title}
                      </p>
                    </td>
                    <td className="py-3.5 px-3 text-slate-500 font-medium">
                      {item.department}
                    </td>
                    <td className="py-3.5 px-3">
                      <StatusPill status={item.status} size="sm" />
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <button
                        onClick={e => {
                          e.stopPropagation();
                          navigateToTimeline(item.id);
                        }}
                        className="px-3.5 py-1 rounded-full bg-purple-50 text-purple-700 hover:bg-purple-100 text-xs font-bold transition-all"
                      >
                        Track
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column (4 cols): Pie Chart & Contact Support Desk */}
        <div className="lg:col-span-4 space-y-6">
          {/* Card 1: Pie Chart (Problems by Status with Percentages Outside) */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-purple-600" />
                <span>Complaints Breakdown</span>
              </h3>
            </div>

            <div className="h-56 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={PIE_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={30}
                    outerRadius={65}
                    dataKey="value"
                    label={renderCustomizedLabel}
                    labelLine={{ stroke: '#94A3B8', strokeWidth: 1 }}
                  >
                    {PIE_DATA.map(entry => (
                      <Cell key={entry.name} fill={entry.color} stroke="#ffffff" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-slate-900 text-white text-xs p-2 rounded-xl shadow-lg border border-slate-700">
                            <p className="font-bold">{data.name}</p>
                            <p className="text-purple-300 font-semibold">{data.value} cases ({data.percent})</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Custom Bottom Legend */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-50 text-center">
              {PIE_DATA.map(item => (
                <div key={item.name} className="p-1.5 rounded-xl bg-slate-50">
                  <span className="w-2 h-2 rounded-full inline-block mr-1" style={{ backgroundColor: item.color }} />
                  <span className="text-[10px] font-bold text-slate-700 block mt-0.5">{item.name}</span>
                  <span className="text-[10px] font-extrabold text-slate-900 block">{item.percent}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: Contact Support Desk */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">
                Contact Support Desk
              </h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Reach out directly to campus grievance officers for assistance
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

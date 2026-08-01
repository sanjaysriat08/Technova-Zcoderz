import React from 'react';
import { Priority, ComplaintStatus } from '../../types';

interface StatusPillProps {
  status?: ComplaintStatus | string;
  priority?: Priority | string;
  size?: 'sm' | 'md';
}

export const StatusPill: React.FC<StatusPillProps> = ({ status, priority, size = 'md' }) => {
  const sizeClasses = size === 'sm' ? 'px-2.5 py-1 text-[11px] font-semibold' : 'px-3 py-1 text-xs font-semibold';

  if (priority) {
    let colorClass = 'bg-slate-100 text-slate-700';
    if (priority === 'Critical') {
      colorClass = 'bg-rose-100 text-rose-700';
    } else if (priority === 'High') {
      colorClass = 'bg-amber-100 text-amber-800';
    } else if (priority === 'Medium') {
      colorClass = 'bg-purple-100 text-purple-800';
    } else if (priority === 'Low') {
      colorClass = 'bg-slate-100 text-slate-700';
    }

    return (
      <span className={`inline-flex items-center gap-1.5 rounded-full ${sizeClasses} ${colorClass}`}>
        <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
        {priority}
      </span>
    );
  }

  if (status) {
    let colorClass = 'bg-slate-100 text-slate-700';
    let label = status;

    switch (status) {
      case 'Work In Progress':
      case 'Under Investigation':
      case 'In Progress':
      case 'Assigned':
      case 'Approved':
      case 'Submitted':
      case 'Pending':
        colorClass = 'bg-[#FEF3C7] text-[#B45309]';
        label = status === 'Work In Progress' || status === 'Under Investigation' || status === 'In Progress' ? 'In Progress' : status;
        break;
      case 'Resolved':
      case 'Solution Uploaded':
      case 'Active':
      case 'Solved':
        colorClass = 'bg-[#D1FAE5] text-[#059669]';
        label = status === 'Solution Uploaded' ? 'Resolved' : status;
        break;
      case 'Closed':
      case 'Disabled':
      case 'Rejected':
        colorClass = 'bg-[#FEE2E2] text-[#DC2626]';
        label = status === 'Closed' ? 'Rejected' : status;
        break;
      default:
        colorClass = 'bg-[#FEF3C7] text-[#B45309]';
    }

    return (
      <span className={`inline-flex items-center gap-1.5 rounded-md ${sizeClasses} ${colorClass}`}>
        <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
        {label}
      </span>
    );
  }

  return null;
};

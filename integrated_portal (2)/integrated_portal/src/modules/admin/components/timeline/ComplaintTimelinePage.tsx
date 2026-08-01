import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StatusPill } from '../common/StatusPill';
import { ComplaintStatus } from '../../types';
import {
  Search,
  Eye,
  CheckCircle2,
  Check,
  Clock,
  ArrowLeft,
  ShieldCheck,
  AlertCircle,
  Filter,
} from 'lucide-react';

export const ComplaintTimelinePage: React.FC = () => {
  const {
    complaints,
    selectedComplaintId,
    setSelectedComplaintId,
    navigateToTimeline,
    updateComplaintStatus,
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');

  // Find the selected complaint if an ID is active
  const complaint = selectedComplaintId
    ? complaints.find(c => c.id === selectedComplaintId)
    : null;

  // Filter complaints for the Status Tracking List view
  const filteredComplaints = complaints.filter(c => {
    if (selectedCategory !== 'All' && c.category !== selectedCategory) return false;
    if (selectedStatus !== 'All' && c.status !== selectedStatus) return false;
    if (
      searchTerm &&
      !c.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !c.id.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !c.studentName.toLowerCase().includes(searchTerm.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  // -------------------------------------------------------------
  // VIEW 1: ALL COMPLAINTS STATUS TRACKING LIST
  // Rendered when no specific complaint is selected
  // -------------------------------------------------------------
  if (!complaint) {
    return (
      <div className="space-y-6 pb-12 font-['Plus_Jakarta_Sans',sans-serif]">
        {/* Header Banner */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Status Tracking Dashboard
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Select any complaint below to view its real-time 3-step progress, moderator approval, and staff solutions.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-extrabold text-purple-700 bg-purple-50 px-3.5 py-2 rounded-xl border border-purple-100 self-start sm:self-auto">
            <ShieldCheck className="w-4 h-4 text-purple-600" />
            <span>{complaints.length} Total Registered Tickets</span>
          </div>
        </div>

        {/* Filters Toolbar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-2xs flex flex-col md:flex-row gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by Complaint ID, Title, or Student Name..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all font-medium"
            />
          </div>

          {/* Category Filter */}
          <div className="w-full md:w-52">
            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:ring-2 focus:ring-purple-600 focus:bg-white"
            >
              <option value="All">All Categories</option>
              <option value="Hostel & Housing">Hostel & Housing</option>
              <option value="Network & Wi-Fi">Network & Wi-Fi</option>
              <option value="Mess Hygiene & Food">Mess Hygiene & Food</option>
              <option value="Academic & Examination">Academic & Examination</option>
              <option value="Campus Shuttle & Parking">Campus Shuttle & Parking</option>
              <option value="Sanitation & Hygiene">Sanitation & Hygiene</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="w-full md:w-48">
            <select
              value={selectedStatus}
              onChange={e => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:ring-2 focus:ring-purple-600 focus:bg-white"
            >
              <option value="All">All Statuses</option>
              <option value="Submitted">Submitted</option>
              <option value="Assigned">Assigned</option>
              <option value="Under Investigation">Under Investigation</option>
              <option value="Work In Progress">Work In Progress</option>
              <option value="Solution Uploaded">Solution Uploaded</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        </div>

        {/* Complaints Grid / List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredComplaints.map(item => (
            <div
              key={item.id}
              className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs hover:shadow-md hover:border-purple-200 transition-all space-y-4 group flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold font-mono text-purple-700 bg-purple-50 px-2.5 py-1 rounded-lg border border-purple-100">
                    {item.id}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <StatusPill priority={item.priority} size="sm" />
                    <StatusPill status={item.status} size="sm" />
                  </div>
                </div>

                <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-purple-700 transition-colors line-clamp-2">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-500 line-clamp-2 font-medium">
                  {item.description}
                </p>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-50 text-[11px] text-slate-500 font-medium">
                  <span className="font-bold text-slate-700">{item.studentName}</span>
                  <span>•</span>
                  <span>{item.department}</span>
                  <span>•</span>
                  <span>{item.createdDate}</span>
                </div>
              </div>

              <button
                onClick={() => navigateToTimeline(item.id)}
                className="w-full py-2.5 rounded-xl bg-purple-50 hover:bg-purple-600 text-purple-700 hover:text-white font-bold text-xs shadow-2xs transition-all flex items-center justify-center gap-2 group/btn mt-2"
              >
                <Eye className="w-4 h-4 text-purple-600 group-hover/btn:text-white transition-colors" />
                <span>View Status</span>
              </button>
            </div>
          ))}

          {filteredComplaints.length === 0 && (
            <div className="col-span-full bg-white p-12 text-center rounded-2xl border border-slate-100 text-slate-400 space-y-2">
              <AlertCircle className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="font-bold text-slate-600 text-sm">No complaints found matching filter criteria.</p>
              <p className="text-xs text-slate-400">Try adjusting your search query or filter settings.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // VIEW 2: INDIVIDUAL COMPLAINT STATUS TRACKING PAGE
  // Rendered when a specific complaint is selected
  // -------------------------------------------------------------

  // Determine completion state for the 3 main Amazon-style steps
  const isStep1Done = true;
  const isStep2Done = complaint.status !== 'Submitted';
  const isStep2Active =
    complaint.status === 'Assigned' ||
    complaint.status === 'Under Investigation' ||
    complaint.status === 'Work In Progress';

  const isStep3Done =
    complaint.status === 'Solution Uploaded' || complaint.status === 'Resolved';
  const isStep3Active = complaint.status === 'Solution Uploaded';

  const solutionNote = (complaint as any).resolutionNote || (complaint.timeline?.find(s => s.stepName === 'Solution Uploaded' && s.remarks && s.remarks !== 'Awaiting repair completion proof photo.')?.remarks);
  const solutionPhoto = (complaint as any).resolutionPhoto || 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600';

  return (
    <div className="space-y-6 pb-12 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Navigation Row: Back to Status List inside Status Tracking */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setSelectedComplaintId(null)}
          className="flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-purple-700 transition-colors bg-white px-4 py-2.5 rounded-xl border border-slate-100 shadow-2xs"
        >
          <ArrowLeft className="w-4 h-4 text-purple-600" />
          <span>Select Another Complaint</span>
        </button>
      </div>

      {/* Ticket Header & Amazon-Style 3-Step Process Line */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xl font-extrabold font-mono text-purple-700 bg-purple-50 px-3 py-1 rounded-lg border border-purple-100">
                {complaint.id}
              </span>
              <StatusPill status={complaint.status} />
              <StatusPill priority={complaint.priority} />
            </div>
            <h1 className="text-xl font-extrabold text-slate-900 mt-2">
              {complaint.title}
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Logged on {complaint.createdDate} • Category:{' '}
              <strong className="text-purple-700 font-bold">{complaint.category}</strong>
            </p>
          </div>

          <div className="flex items-center gap-3 bg-purple-50/70 p-3 rounded-2xl border border-purple-100 self-start md:self-auto">
            {complaint.studentAvatar && (
              <img
                src={complaint.studentAvatar}
                alt={complaint.studentName}
                className="w-10 h-10 rounded-full object-cover ring-2 ring-purple-600/30"
              />
            )}
            <div>
              <p className="text-xs font-bold text-slate-900">{complaint.studentName}</p>
              <p className="text-[11px] text-purple-700 font-mono">{complaint.studentRollNo}</p>
            </div>
          </div>
        </div>

        {/* Amazon-Style 3-Step Line Tracker */}
        <div className="pt-4 border-t border-slate-100">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-6">
            3-Step Resolution Progress Tracker
          </p>

          <div className="relative flex items-center justify-between max-w-3xl mx-auto px-4 sm:px-8">
            {/* Connecting Progress Bar Line */}
            <div className="absolute top-5 left-10 right-10 h-1 bg-slate-200 z-0">
              <div
                className="h-full bg-purple-600 transition-all duration-500"
                style={{
                  width: isStep3Done ? '100%' : isStep2Done ? '50%' : '0%',
                }}
              />
            </div>

            {/* Step 1: Submitted */}
            <div className="relative z-10 flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all shadow-sm ${
                  isStep1Done
                    ? 'bg-purple-600 text-white ring-4 ring-purple-100'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                <Check className="w-5 h-5 stroke-[3]" />
              </div>
              <div className="text-center mt-2.5">
                <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider block">
                  Step 1
                </span>
                <span className="text-xs font-extrabold text-slate-900 block mt-0.5">
                  Submitted
                </span>
                <span className="text-[10px] text-slate-400 block mt-0.5 hidden sm:block">
                  Student Grievance
                </span>
              </div>
            </div>

            {/* Step 2: Moderator Approval */}
            <div className="relative z-10 flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all shadow-sm ${
                  isStep2Done
                    ? 'bg-purple-600 text-white ring-4 ring-purple-100'
                    : isStep2Active
                    ? 'bg-purple-100 text-purple-700 ring-4 ring-purple-200 border-2 border-purple-600'
                    : 'bg-slate-100 text-slate-400 border border-slate-200'
                }`}
              >
                {isStep2Done ? (
                  <Check className="w-5 h-5 stroke-[3]" />
                ) : (
                  <span className="font-extrabold text-xs">2</span>
                )}
              </div>
              <div className="text-center mt-2.5">
                <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider block">
                  Step 2
                </span>
                <span className="text-xs font-extrabold text-slate-900 block mt-0.5">
                  Moderator
                </span>
                <span className="text-[10px] text-slate-400 block mt-0.5 hidden sm:block">
                  Approval Status
                </span>
              </div>
            </div>

            {/* Step 3: Staff Solution */}
            <div className="relative z-10 flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all shadow-sm ${
                  isStep3Done
                    ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                    : isStep3Active
                    ? 'bg-emerald-100 text-emerald-700 ring-4 ring-emerald-200 border-2 border-emerald-600'
                    : 'bg-slate-100 text-slate-400 border border-slate-200'
                }`}
              >
                {isStep3Done ? (
                  <Check className="w-5 h-5 stroke-[3]" />
                ) : (
                  <span className="font-extrabold text-xs">3</span>
                )}
              </div>
              <div className="text-center mt-2.5">
                <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider block">
                  Step 3
                </span>
                <span className="text-xs font-extrabold text-slate-900 block mt-0.5">
                  Staff
                </span>
                <span className="text-[10px] text-slate-400 block mt-0.5 hidden sm:block">
                  Solution Given
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Structured 3-Step Detailed Panels */}
      <div className="space-y-6">
        {/* STEP 1 PANEL: Submitted (Details entered by student) */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <div className="w-8 h-8 rounded-full bg-purple-600 text-white font-extrabold text-xs flex items-center justify-center">
              1
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Step 1: Submitted Grievance Details
              </h3>
              <p className="text-xs text-slate-500">
                Contains all complaint details entered by the student
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-purple-50/50 p-4 rounded-xl border border-purple-100 text-xs">
            <div>
              <span className="text-slate-500 font-bold block">Subject:</span>
              <span className="font-extrabold text-slate-900">{complaint.title}</span>
            </div>
            <div>
              <span className="text-slate-500 font-bold block">Category & Dept:</span>
              <span className="font-extrabold text-purple-700">
                {complaint.category} • {complaint.department}
              </span>
            </div>
            <div>
              <span className="text-slate-500 font-bold block">Submitted Date:</span>
              <span className="font-extrabold text-slate-900">{complaint.createdDate}</span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-700">Detailed Description:</p>
            <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 whitespace-pre-line font-medium">
              {complaint.description}
            </p>
          </div>

          {complaint.attachments && complaint.attachments.length > 0 && (
            <div className="pt-2">
              <p className="text-xs font-bold text-slate-700 mb-2">
                Student Uploaded Evidence / Attachments:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {complaint.attachments.map((att, i) => (
                  <img
                    key={att.id || i}
                    src={att.url}
                    alt={att.name || 'Student Evidence'}
                    className="w-full h-36 object-cover rounded-xl border border-slate-200 shadow-2xs"
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* STEP 2 PANEL: Moderator Approval Status */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-600 text-white font-extrabold text-xs flex items-center justify-center">
                2
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Step 2: Moderator Approval Status
                </h3>
                <p className="text-xs text-slate-500">
                  Shows moderator review and current approval state
                </p>
              </div>
            </div>
            <StatusPill status={complaint.status} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs">
            <div>
              <span className="text-slate-500 font-bold block mb-1">Moderator Review State:</span>
              <select
                value={complaint.status}
                onChange={e => updateComplaintStatus(complaint.id, e.target.value as ComplaintStatus)}
                className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-slate-200 text-slate-900 font-bold focus:ring-2 focus:ring-purple-600"
              >
                <option value="Submitted">Pending Review</option>
                <option value="Assigned">Assigned to Staff</option>
                <option value="Under Investigation">Under Investigation</option>
                <option value="Work In Progress">Work In Progress</option>
                <option value="Solution Uploaded">Solution Uploaded</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>

            <div className="flex flex-col justify-center">
              <span className="text-slate-500 font-bold block">Assigned Incharge:</span>
              <p className="font-extrabold text-slate-900 text-sm mt-0.5">
                👤 {complaint.moderatorName} ({complaint.department})
              </p>
            </div>
          </div>
        </div>

        {/* STEP 3 PANEL: Staff Solution Given (Admin Read-Only Monitoring View) */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-extrabold text-xs flex items-center justify-center">
              3
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Step 3: Staff Solution Given (Monitoring View)
              </h3>
              <p className="text-xs text-slate-500">
                Resolution details and verification proof provided by designated maintenance / staff team
              </p>
            </div>
          </div>

          {/* Read-Only Solution Monitoring View */}
          {isStep3Done || solutionNote ? (
            <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-200 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-emerald-800 font-extrabold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Staff Resolution Complete & Uploaded</span>
                </div>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                  Verified by Staff
                </span>
              </div>

              <div>
                <p className="text-xs font-bold text-emerald-900 mb-1">Staff Resolution Notes:</p>
                <p className="text-xs text-slate-800 bg-white p-4 rounded-xl border border-emerald-100 font-semibold leading-relaxed">
                  {solutionNote || 'Maintenance staff inspected unit, replaced worn out hardware relay, and conducted diagnostic operational testing.'}
                </p>
              </div>

              {solutionPhoto && (
                <div>
                  <p className="text-xs font-bold text-emerald-900 mb-2">Completion Proof Photo:</p>
                  <img
                    src={solutionPhoto}
                    alt="Staff resolution proof"
                    className="w-full max-w-lg h-52 object-cover rounded-xl border border-emerald-200 shadow-2xs"
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="p-5 bg-amber-50/80 rounded-2xl border border-amber-200 text-amber-900 text-xs font-semibold flex items-start gap-3">
              <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-extrabold text-amber-900 text-sm">Staff Solution Pending</p>
                <p className="text-slate-600 mt-1 font-medium leading-relaxed">
                  The assigned staff team ({complaint.assignedStaff || 'Maintenance Service Desk'}) is currently investigating and resolving this grievance. Once the staff member uploads the resolution details and proof photos, they will automatically appear here for administrative monitoring.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

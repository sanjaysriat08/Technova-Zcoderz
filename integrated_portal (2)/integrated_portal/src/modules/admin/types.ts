export type PageId =
  | 'Dashboard'
  | 'Moderator & Department'
  | 'Categories'
  | 'Complaints'
  | 'Complaint Timeline'
  | 'Analytics'
  | 'Notifications'
  | 'Profile';

export type Priority = 'Low' | 'Medium' | 'High' | 'Critical';

export type ComplaintStatus =
  | 'Submitted'
  | 'Assigned'
  | 'Approved'
  | 'Under Investigation'
  | 'Work In Progress'
  | 'Solution Uploaded'
  | 'Resolved'
  | 'Closed';

export type StepName =
  | 'Complaint Submitted'
  | 'Moderator Assigned'
  | 'Moderator Approved'
  | 'Department Assigned'
  | 'Staff Accepted'
  | 'Investigation Started'
  | 'Work In Progress'
  | 'Solution Uploaded'
  | 'Resolved'
  | 'Student Feedback'
  | 'Complaint Closed';

export interface Attachment {
  id: string;
  name: string;
  url: string;
  size: string;
  type: 'image' | 'doc' | 'pdf';
}

export interface ComplaintStep {
  stepName: StepName;
  completed: boolean;
  current: boolean;
  date: string;
  time: string;
  person: string;
  role: string;
  remarks: string;
  attachments?: Attachment[];
}

export interface ActivityLogEntry {
  id: string;
  timestamp: string;
  user: string;
  userRole: string;
  action: string;
}

export interface Complaint {
  id: string;
  studentName: string;
  studentEmail: string;
  studentRollNo: string;
  studentAvatar?: string;
  title: string;
  description: string;
  category: string;
  department: string;
  moderatorId: string;
  moderatorName: string;
  assignedStaff?: string;
  priority: Priority;
  status: ComplaintStatus;
  createdDate: string;
  daysToResolve?: number;
  location?: string;
  timeline: ComplaintStep[];
  activityLog: ActivityLogEntry[];
  attachments?: Attachment[];
  studentFeedback?: {
    rating: number;
    comment: string;
  };
}

export interface Moderator {
  id: string;
  name: string;
  email: string;
  department: string;
  assignedComplaints: number;
  resolvedComplaints: number;
  avgResolutionHours: number;
  status: 'Active' | 'Disabled';
  avatar: string;
}

export interface Department {
  id: string;
  name: string;
  assignedModerator: string;
  moderatorId: string;
  totalComplaints: number;
  pendingComplaints: number;
  avgResolutionDays: number;
  icon: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  activeComplaints: number;
  status: 'Active' | 'Disabled';
  icon: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  targetDepartment: string; // "All" or department name
  priority: 'Normal' | 'Urgent' | 'Pinned';
  scheduledFor?: string;
  createdDate: string;
  author: string;
  status: 'Active' | 'Scheduled' | 'Draft' | 'Expired';
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'Complaint' | 'Escalation' | 'System' | 'Broadcast' | 'Department';
  target: string;
  timestamp: string;
  read: boolean;
  linkComplaintId?: string;
}

export interface SystemSettings {
  campusName: string;
  term: string;
  contactEmail: string;
  supportPhone: string;
  allowSSO: boolean;
  require2FA: boolean;
  passwordExpiryDays: number;
  smtpHost: string;
  smtpPort: number;
  senderEmail: string;
  enableInstantAlerts: boolean;
  maxFileSizeMb: number;
  allowedExtensions: string[];
  primaryColor: string;
  defaultDarkMode: boolean;
  autoLockMinutes: number;
  ipWhitelist: string;
  sessionTimeoutMinutes: number;
  auditLogsEnabled: boolean;
}

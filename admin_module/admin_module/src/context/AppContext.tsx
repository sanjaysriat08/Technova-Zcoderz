import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  PageId,
  Complaint,
  Moderator,
  Department,
  Category,
  Announcement,
  NotificationItem,
  SystemSettings,
  ComplaintStatus,
  Priority,
  StepName,
} from '../types';
import {
  INITIAL_COMPLAINTS,
  INITIAL_MODERATORS,
  INITIAL_DEPARTMENTS,
  INITIAL_CATEGORIES,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_SETTINGS,
} from '../data/mockData';

interface FilteredModalState {
  isOpen: boolean;
  title: string;
  filterType: 'day' | 'status' | 'department' | 'category' | 'priority' | 'moderator';
  filterValue: string;
}

interface AppContextType {
  activePage: PageId;
  setActivePage: (page: PageId) => void;
  selectedComplaintId: string | null;
  setSelectedComplaintId: (id: string | null) => void;
  navigateToTimeline: (complaintId: string) => void;
  
  complaints: Complaint[];
  moderators: Moderator[];
  departments: Department[];
  categories: Category[];
  announcements: Announcement[];
  notifications: NotificationItem[];
  settings: SystemSettings;
  
  darkMode: boolean;
  toggleDarkMode: () => void;
  
  // Complaint Actions
  addComplaint: (newComplaint: Partial<Complaint>) => void;
  updateComplaintStatus: (id: string, newStatus: ComplaintStatus, remarks?: string) => void;
  updateComplaintPriority: (id: string, priority: Priority) => void;
  assignModeratorToComplaint: (complaintId: string, moderatorId: string, moderatorName: string) => void;
  reassignDepartmentToComplaint: (complaintId: string, deptName: string) => void;
  addTimelineStepRemark: (complaintId: string, stepName: StepName, remarks: string, person?: string) => void;
  uploadSolutionProof: (complaintId: string, fileName: string, fileUrl: string) => void;
  
  // Moderator Actions
  addModerator: (mod: Omit<Moderator, 'id' | 'assignedComplaints' | 'resolvedComplaints' | 'avgResolutionHours'>) => void;
  updateModerator: (id: string, mod: Partial<Moderator>) => void;
  toggleModeratorStatus: (id: string) => void;
  transferModeratorComplaints: (fromModId: string, toModId: string) => void;
  
  // Department Actions
  addDepartment: (dept: Omit<Department, 'id' | 'totalComplaints' | 'pendingComplaints' | 'avgResolutionDays'>) => void;
  updateDepartment: (id: string, dept: Partial<Department>) => void;
  deleteDepartment: (id: string) => void;
  assignModeratorToDepartment: (deptId: string, moderatorId: string, moderatorName: string) => void;
  
  // Category Actions
  addCategory: (cat: Omit<Category, 'id' | 'activeComplaints'>) => void;
  updateCategory: (id: string, cat: Partial<Category>) => void;
  toggleCategoryStatus: (id: string) => void;
  deleteCategory: (id: string) => void;
  
  // Announcement Actions
  addAnnouncement: (anc: Omit<Announcement, 'id' | 'createdDate' | 'author'>) => void;
  deleteAnnouncement: (id: string) => void;
  
  // Notification Actions
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  broadcastNotification: (title: string, message: string, target: string, type?: NotificationItem['type']) => void;
  
  // Settings Actions
  updateSettings: (newSettings: Partial<SystemSettings>) => void;
  
  // Global Interactive Modals
  filteredModalState: FilteredModalState;
  filteredModal: FilteredModalState;
  openFilteredModal: (title: string, filterType: FilteredModalState['filterType'], filterValue: string) => void;
  closeFilteredModal: () => void;
  
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activePage, setActivePage] = useState<PageId>('Dashboard');
  const [selectedComplaintId, setSelectedComplaintId] = useState<string | null>(null);
  
  const [complaints, setComplaints] = useState<Complaint[]>(INITIAL_COMPLAINTS);
  const [moderators, setModerators] = useState<Moderator[]>(INITIAL_MODERATORS);
  const [departments, setDepartments] = useState<Department[]>(INITIAL_DEPARTMENTS);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [announcements, setAnnouncements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [settings, setSettings] = useState<SystemSettings>(INITIAL_SETTINGS);
  
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);

  const toggleSidebar = () => setIsSidebarOpen(prev => !prev);

  const [filteredModalState, setFilteredModalState] = useState<FilteredModalState>({
    isOpen: false,
    title: '',
    filterType: 'status',
    filterValue: '',
  });

  // Toggle Dark mode class on html document root
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const navigateToTimeline = (complaintId: string) => {
    setSelectedComplaintId(complaintId);
    setActivePage('Complaint Timeline');
  };

  const openFilteredModal = (
    title: string,
    filterType: FilteredModalState['filterType'],
    filterValue: string
  ) => {
    setFilteredModalState({
      isOpen: true,
      title,
      filterType,
      filterValue,
    });
  };

  const closeFilteredModal = () => {
    setFilteredModalState(prev => ({ ...prev, isOpen: false }));
  };

  // Complaint Actions
  const addComplaint = (newComplaintData: Partial<Complaint>) => {
    const newId = `CMP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 16);
    
    const newComplaint: Complaint = {
      id: newId,
      studentName: newComplaintData.studentName || 'Campus Student',
      studentEmail: newComplaintData.studentEmail || 'student@campus.edu',
      studentRollNo: newComplaintData.studentRollNo || 'UG-2026-999',
      studentAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
      title: newComplaintData.title || 'Untitled Grievance',
      description: newComplaintData.description || 'No description provided.',
      category: newComplaintData.category || 'General',
      department: newComplaintData.department || 'Facilities & Maintenance',
      moderatorId: 'MOD-101',
      moderatorName: 'Dr. Robert Vance',
      priority: newComplaintData.priority || 'Medium',
      status: 'Submitted',
      createdDate: nowStr,
      daysToResolve: 2,
      location: newComplaintData.location || 'Main Campus Building',
      attachments: newComplaintData.attachments || [],
      timeline: [
        {
          stepName: 'Complaint Submitted',
          completed: true,
          current: true,
          date: nowStr.split(' ')[0],
          time: nowStr.split(' ')[1] || '09:00 AM',
          person: newComplaintData.studentName || 'Student',
          role: 'Student',
          remarks: 'Submitted via portal.',
        },
        { stepName: 'Moderator Assigned', completed: false, current: false, date: 'Pending', time: '--', person: '--', role: '', remarks: '' },
        { stepName: 'Moderator Approved', completed: false, current: false, date: 'Pending', time: '--', person: '--', role: '', remarks: '' },
        { stepName: 'Department Assigned', completed: false, current: false, date: 'Pending', time: '--', person: '--', role: '', remarks: '' },
        { stepName: 'Staff Accepted', completed: false, current: false, date: 'Pending', time: '--', person: '--', role: '', remarks: '' },
        { stepName: 'Investigation Started', completed: false, current: false, date: 'Pending', time: '--', person: '--', role: '', remarks: '' },
        { stepName: 'Work In Progress', completed: false, current: false, date: 'Pending', time: '--', person: '--', role: '', remarks: '' },
        { stepName: 'Solution Uploaded', completed: false, current: false, date: 'Pending', time: '--', person: '--', role: '', remarks: '' },
        { stepName: 'Resolved', completed: false, current: false, date: 'Pending', time: '--', person: '--', role: '', remarks: '' },
        { stepName: 'Student Feedback', completed: false, current: false, date: 'Pending', time: '--', person: '--', role: '', remarks: '' },
        { stepName: 'Complaint Closed', completed: false, current: false, date: 'Pending', time: '--', person: '--', role: '', remarks: '' },
      ],
      activityLog: [
        {
          id: `ACT-${Date.now()}`,
          timestamp: nowStr,
          user: newComplaintData.studentName || 'Student',
          userRole: 'Student',
          action: `Submitted complaint ${newId}`,
        },
      ],
    };

    setComplaints(prev => [newComplaint, ...prev]);

    // Broadcast notification
    broadcastNotification(
      'New Grievance Submitted',
      `Complaint ${newId} (${newComplaint.title}) has been logged under ${newComplaint.category}.`,
      newComplaint.department,
      'Complaint'
    );
  };

  const updateComplaintStatus = (id: string, newStatus: ComplaintStatus, remarks?: string) => {
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 16);
    
    setComplaints(prev =>
      prev.map(c => {
        if (c.id !== id) return c;

        // Map status to timeline index
        const statusStepMap: Record<ComplaintStatus, StepName> = {
          Submitted: 'Complaint Submitted',
          Assigned: 'Moderator Assigned',
          Approved: 'Moderator Approved',
          'Under Investigation': 'Investigation Started',
          'Work In Progress': 'Work In Progress',
          'Solution Uploaded': 'Solution Uploaded',
          Resolved: 'Resolved',
          Closed: 'Complaint Closed',
        };

        const targetStepName = statusStepMap[newStatus];
        const updatedTimeline = c.timeline.map(step => {
          if (step.stepName === targetStepName) {
            return {
              ...step,
              completed: true,
              current: true,
              date: nowStr.split(' ')[0],
              time: nowStr.split(' ')[1] || '10:00 AM',
              person: 'Admin',
              role: 'Admin',
              remarks: remarks || `Status updated to ${newStatus}.`,
            };
          }
          if (step.current && step.stepName !== targetStepName) {
            return { ...step, current: false, completed: true };
          }
          return step;
        });

        const newLogEntry = {
          id: `ACT-${Date.now()}`,
          timestamp: nowStr,
          user: 'Admin User',
          userRole: 'Administrator',
          action: `Changed status to ${newStatus}${remarks ? `: "${remarks}"` : ''}`,
        };

        return {
          ...c,
          status: newStatus,
          timeline: updatedTimeline,
          activityLog: [newLogEntry, ...c.activityLog],
        };
      })
    );
  };

  const updateComplaintPriority = (id: string, priority: Priority) => {
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 16);
    setComplaints(prev =>
      prev.map(c => {
        if (c.id !== id) return c;
        return {
          ...c,
          priority,
          activityLog: [
            {
              id: `ACT-${Date.now()}`,
              timestamp: nowStr,
              user: 'Admin',
              userRole: 'Administrator',
              action: `Updated priority to ${priority}`,
            },
            ...c.activityLog,
          ],
        };
      })
    );
  };

  const assignModeratorToComplaint = (complaintId: string, moderatorId: string, moderatorName: string) => {
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 16);
    setComplaints(prev =>
      prev.map(c => {
        if (c.id !== complaintId) return c;
        return {
          ...c,
          moderatorId,
          moderatorName,
          status: 'Assigned',
          activityLog: [
            {
              id: `ACT-${Date.now()}`,
              timestamp: nowStr,
              user: 'Admin',
              userRole: 'Administrator',
              action: `Assigned moderator ${moderatorName}`,
            },
            ...c.activityLog,
          ],
        };
      })
    );
  };

  const reassignDepartmentToComplaint = (complaintId: string, deptName: string) => {
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 16);
    setComplaints(prev =>
      prev.map(c => {
        if (c.id !== complaintId) return c;
        return {
          ...c,
          department: deptName,
          activityLog: [
            {
              id: `ACT-${Date.now()}`,
              timestamp: nowStr,
              user: 'Admin',
              userRole: 'Administrator',
              action: `Reassigned department to ${deptName}`,
            },
            ...c.activityLog,
          ],
        };
      })
    );
  };

  const addTimelineStepRemark = (complaintId: string, stepName: StepName, remarks: string, person = 'Admin') => {
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 16);
    setComplaints(prev =>
      prev.map(c => {
        if (c.id !== complaintId) return c;
        const updatedTimeline = c.timeline.map(step => {
          if (step.stepName === stepName) {
            return {
              ...step,
              completed: true,
              remarks: remarks,
              person: person,
              date: nowStr.split(' ')[0],
              time: nowStr.split(' ')[1] || '12:00 PM',
            };
          }
          return step;
        });

        return {
          ...c,
          timeline: updatedTimeline,
          activityLog: [
            {
              id: `ACT-${Date.now()}`,
              timestamp: nowStr,
              user: person,
              userRole: 'Admin / Moderator',
              action: `Added remark on step '${stepName}': ${remarks}`,
            },
            ...c.activityLog,
          ],
        };
      })
    );
  };

  const uploadSolutionProof = (complaintId: string, fileName: string, fileUrl: string) => {
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 16);
    setComplaints(prev =>
      prev.map(c => {
        if (c.id !== complaintId) return c;
        const newAttachment = {
          id: `ATT-${Date.now()}`,
          name: fileName,
          url: fileUrl || 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600',
          size: '1.4 MB',
          type: 'image' as const,
        };

        const updatedTimeline = c.timeline.map(step => {
          if (step.stepName === 'Solution Uploaded') {
            return {
              ...step,
              completed: true,
              current: true,
              date: nowStr.split(' ')[0],
              time: nowStr.split(' ')[1] || '02:00 PM',
              person: c.moderatorName || 'Staff',
              role: 'Moderator',
              remarks: `Uploaded solution proof: ${fileName}`,
              attachments: [...(step.attachments || []), newAttachment],
            };
          }
          if (step.current) {
            return { ...step, current: false };
          }
          return step;
        });

        return {
          ...c,
          status: 'Solution Uploaded',
          timeline: updatedTimeline,
          attachments: [...(c.attachments || []), newAttachment],
          activityLog: [
            {
              id: `ACT-${Date.now()}`,
              timestamp: nowStr,
              user: c.moderatorName || 'Staff',
              userRole: 'Moderator',
              action: `Uploaded solution file ${fileName}`,
            },
            ...c.activityLog,
          ],
        };
      })
    );
  };

  // Moderator Actions
  const addModerator = (mod: Omit<Moderator, 'id' | 'assignedComplaints' | 'resolvedComplaints' | 'avgResolutionHours'>) => {
    const newId = `MOD-${100 + moderators.length + 1}`;
    const newMod: Moderator = {
      ...mod,
      id: newId,
      assignedComplaints: 0,
      resolvedComplaints: 0,
      avgResolutionHours: 24,
    };
    setModerators(prev => [...prev, newMod]);
  };

  const updateModerator = (id: string, mod: Partial<Moderator>) => {
    setModerators(prev => prev.map(m => (m.id === id ? { ...m, ...mod } : m)));
  };

  const toggleModeratorStatus = (id: string) => {
    setModerators(prev =>
      prev.map(m => (m.id === id ? { ...m, status: m.status === 'Active' ? 'Disabled' : 'Active' } : m))
    );
  };

  const transferModeratorComplaints = (fromModId: string, toModId: string) => {
    const targetMod = moderators.find(m => m.id === toModId);
    if (!targetMod) return;

    setComplaints(prev =>
      prev.map(c => {
        if (c.moderatorId === fromModId) {
          return {
            ...c,
            moderatorId: targetMod.id,
            moderatorName: targetMod.name,
          };
        }
        return c;
      })
    );

    // Update counts
    const countToTransfer = complaints.filter(c => c.moderatorId === fromModId).length;
    setModerators(prev =>
      prev.map(m => {
        if (m.id === fromModId) return { ...m, assignedComplaints: 0 };
        if (m.id === toModId) return { ...m, assignedComplaints: m.assignedComplaints + countToTransfer };
        return m;
      })
    );
  };

  // Department Actions
  const addDepartment = (dept: Omit<Department, 'id' | 'totalComplaints' | 'pendingComplaints' | 'avgResolutionDays'>) => {
    const newId = `DEP-0${departments.length + 1}`;
    const newDept: Department = {
      ...dept,
      id: newId,
      totalComplaints: 0,
      pendingComplaints: 0,
      avgResolutionDays: 2.0,
    };
    setDepartments(prev => [...prev, newDept]);
  };

  const updateDepartment = (id: string, dept: Partial<Department>) => {
    setDepartments(prev => prev.map(d => (d.id === id ? { ...d, ...dept } : d)));
  };

  const deleteDepartment = (id: string) => {
    setDepartments(prev => prev.filter(d => d.id !== id));
  };

  const assignModeratorToDepartment = (deptId: string, moderatorId: string, moderatorName: string) => {
    setDepartments(prev =>
      prev.map(d => (d.id === deptId ? { ...d, moderatorId, assignedModerator: moderatorName } : d))
    );
  };

  // Category Actions
  const addCategory = (cat: Omit<Category, 'id' | 'activeComplaints'>) => {
    const newId = `CAT-0${categories.length + 1}`;
    const newCat: Category = {
      ...cat,
      id: newId,
      activeComplaints: 0,
    };
    setCategories(prev => [...prev, newCat]);
  };

  const updateCategory = (id: string, cat: Partial<Category>) => {
    setCategories(prev => prev.map(c => (c.id === id ? { ...c, ...cat } : c)));
  };

  const toggleCategoryStatus = (id: string) => {
    setCategories(prev =>
      prev.map(c => (c.id === id ? { ...c, status: c.status === 'Active' ? 'Disabled' : 'Active' } : c))
    );
  };

  const deleteCategory = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));
  };

  // Announcement Actions
  const addAnnouncement = (anc: Omit<Announcement, 'id' | 'createdDate' | 'author'>) => {
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 16);
    const newAnc: Announcement = {
      ...anc,
      id: `ANC-${100 + announcements.length + 1}`,
      createdDate: nowStr,
      author: 'Admin Office',
    };
    setAnnouncements(prev => [newAnc, ...prev]);
  };

  const deleteAnnouncement = (id: string) => {
    setAnnouncements(prev => prev.filter(a => a.id !== id));
  };

  // Notification Actions
  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const broadcastNotification = (
    title: string,
    message: string,
    target: string,
    type: NotificationItem['type'] = 'Broadcast'
  ) => {
    const newNotif: NotificationItem = {
      id: `NOTIF-${Date.now()}`,
      title,
      message,
      type,
      target,
      timestamp: 'Just now',
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Settings Actions
  const updateSettings = (newSettings: Partial<SystemSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  return (
    <AppContext.Provider
      value={{
        activePage,
        setActivePage,
        selectedComplaintId,
        setSelectedComplaintId,
        navigateToTimeline,
        complaints,
        moderators,
        departments,
        categories,
        announcements,
        notifications,
        settings,
        darkMode,
        toggleDarkMode,
        addComplaint,
        updateComplaintStatus,
        updateComplaintPriority,
        assignModeratorToComplaint,
        reassignDepartmentToComplaint,
        addTimelineStepRemark,
        uploadSolutionProof,
        addModerator,
        updateModerator,
        toggleModeratorStatus,
        transferModeratorComplaints,
        addDepartment,
        updateDepartment,
        deleteDepartment,
        assignModeratorToDepartment,
        addCategory,
        updateCategory,
        toggleCategoryStatus,
        deleteCategory,
        addAnnouncement,
        deleteAnnouncement,
        markNotificationRead,
        markAllNotificationsRead,
        broadcastNotification,
        updateSettings,
        filteredModalState,
        filteredModal: filteredModalState,
        openFilteredModal,
        closeFilteredModal,
        isSearchOpen,
        setIsSearchOpen,
        isSidebarOpen,
        setIsSidebarOpen,
        toggleSidebar,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

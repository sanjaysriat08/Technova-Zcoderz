import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Eye, EyeOff, CheckCircle2, LogOut, Plus, Search, Filter, 
  FileText, Clock, AlertTriangle, ShieldAlert, ArrowLeft, Send,
  Paperclip, UserCheck, ShieldCheck, ChevronRight, X, Sparkles,
  Building2, GraduationCap, Home, Wifi, BookOpen, AlertCircle
} from 'lucide-react';

interface Grievance {
  id: string;
  category: string;
  title: string;
  description: string;
  department: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'Under Review' | 'In Progress' | 'Resolved' | 'Action Required';
  createdAt: string;
  updatedAt: string;
  isAnonymous: boolean;
  assignedOfficer: string;
  timeline: {
    title: string;
    date: string;
    description: string;
    author: string;
  }[];
}

const INITIAL_GRIEVANCES: Grievance[] = [
  {
    id: 'GRV-2026-9082',
    category: 'Hostel & Facilities',
    title: 'Water supply interruption in Boys Hostel Block B',
    description: 'There has been no water supply on the 3rd and 4th floors of Hostel Block B since yesterday evening. Request urgent maintenance.',
    department: 'Hostel Maintenance & Estate Office',
    priority: 'Urgent',
    status: 'In Progress',
    createdAt: '2026-07-30 09:15 AM',
    updatedAt: '2026-07-31 08:30 AM',
    isAnonymous: false,
    assignedOfficer: 'Er. K. Varma (Chief Estate Engineer)',
    timeline: [
      {
        title: 'Grievance Registered',
        date: '2026-07-30 09:15 AM',
        description: 'Ticket generated and forwarded to Estate Department.',
        author: 'System Automated'
      },
      {
        title: 'Assigned to Officer',
        date: '2026-07-30 11:00 AM',
        description: 'Assigned to Chief Estate Engineer for immediate plumbing inspection.',
        author: 'Grievance Redressal Committee'
      },
      {
        title: 'Under Inspection',
        date: '2026-07-31 08:30 AM',
        description: 'Main line pump valve repair is underway. Water restoration expected by 2:00 PM.',
        author: 'Er. K. Varma'
      }
    ]
  },
  {
    id: 'GRV-2026-8941',
    category: 'Academic & Exams',
    title: 'Correction request for Semester 4 Mid-Term Grade Sheet',
    description: 'In CS401 Data Structures, the practical exam marks were incorrectly entered as 14/25 instead of 22/25 according to the signed answer script.',
    department: 'Department of Computer Science & Controller of Exams',
    priority: 'Medium',
    status: 'Resolved',
    createdAt: '2026-07-22 02:40 PM',
    updatedAt: '2026-07-26 11:20 AM',
    isAnonymous: false,
    assignedOfficer: 'Prof. S. Nair (Exam Controller)',
    timeline: [
      {
        title: 'Grievance Registered',
        date: '2026-07-22 02:40 PM',
        description: 'Submitted along with verified answer sheet copy.',
        author: 'System Automated'
      },
      {
        title: 'Verified with Course Instructor',
        date: '2026-07-24 10:15 AM',
        description: 'Instructor confirmed tabulation error during digitization.',
        author: 'Dr. P. Deshmukh'
      },
      {
        title: 'Grade Sheet Updated',
        date: '2026-07-26 11:20 AM',
        description: 'Official record updated to 22/25. Revised mark sheet issued in student portal.',
        author: 'Prof. S. Nair'
      }
    ]
  },
  {
    id: 'GRV-2026-8810',
    category: 'Infrastructure & IT',
    title: 'Wi-Fi connectivity drops in Central Library Study Hall 2',
    description: 'Frequent disconnection from Campus Wi-Fi network (SSID: Campus_Student_5G) in reading room 2.',
    department: 'Campus IT Services',
    priority: 'Low',
    status: 'Under Review',
    createdAt: '2026-07-28 04:10 PM',
    updatedAt: '2026-07-28 04:10 PM',
    isAnonymous: true,
    assignedOfficer: 'IT Support Desk',
    timeline: [
      {
        title: 'Grievance Logged',
        date: '2026-07-28 04:10 PM',
        description: 'Confidential submission logged for Network Team review.',
        author: 'System Automated'
      }
    ]
  }
];

export default function App() {
  // Auth states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [authType, setAuthType] = useState<'idle' | 'google' | 'email'>('idle');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [userName, setUserName] = useState('');
  const [userAvatar, setUserAvatar] = useState('');

  // Grievance Portal states
  const [grievances, setGrievances] = useState<Grievance[]>(INITIAL_GRIEVANCES);
  const [selectedGrievance, setSelectedGrievance] = useState<Grievance | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  // Form state
  const [newCategory, setNewCategory] = useState('Academic & Exams');
  const [newPriority, setNewPriority] = useState<'Low' | 'Medium' | 'High' | 'Urgent'>('Medium');
  const [newTitle, setNewTitle] = useState('');
  const [newDepartment, setNewDepartment] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [replyText, setReplyText] = useState('');

  // Handle Google Login
  const handleGoogleSignIn = () => {
    setIsLoading(true);
    setAuthType('google');
    setTimeout(() => {
      setIsLoading(false);
      setUserEmail('kalimuthu88777@gmail.com');
      setUserName('Kalimuthu S.');
      setUserAvatar('https://lh3.googleusercontent.com/a/default-user=s96-c');
      setIsLoggedIn(true);
    }, 1100);
  };

  // Handle Email Login
  const handleEmailSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsLoading(true);
    setAuthType('email');
    setTimeout(() => {
      setIsLoading(false);
      const namePart = email.split('@')[0];
      setUserEmail(email);
      setUserName(namePart.charAt(0).toUpperCase() + namePart.slice(1));
      setUserAvatar('');
      setIsLoggedIn(true);
    }, 1100);
  };

  const handleSignOut = () => {
    setIsLoggedIn(false);
    setEmail('');
    setPassword('');
    setAuthType('idle');
    setSelectedGrievance(null);
  };

  const handleCreateGrievance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDescription.trim()) return;

    const newTicketId = `GRV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const nowStr = new Date().toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    const newGrievanceItem: Grievance = {
      id: newTicketId,
      category: newCategory,
      title: newTitle,
      description: newDescription,
      department: newDepartment || 'General Administration',
      priority: newPriority,
      status: 'Under Review',
      createdAt: nowStr,
      updatedAt: nowStr,
      isAnonymous,
      assignedOfficer: 'Grievance Nodal Officer',
      timeline: [
        {
          title: 'Grievance Submitted',
          date: nowStr,
          description: 'Filed successfully in the Campus Redressal System.',
          author: isAnonymous ? 'Anonymous Student' : (userName || userEmail)
        }
      ]
    };

    setGrievances([newGrievanceItem, ...grievances]);
    setIsModalOpen(false);
    setNewTitle('');
    setNewDescription('');
    setNewDepartment('');
    setIsAnonymous(false);
    setSelectedGrievance(newGrievanceItem);
  };

  const handleAddReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || !selectedGrievance) return;

    const nowStr = new Date().toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    const updatedTimelineItem = {
      title: 'Student Note Added',
      date: nowStr,
      description: replyText,
      author: userName || userEmail
    };

    const updatedGrievance = {
      ...selectedGrievance,
      updatedAt: nowStr,
      timeline: [...selectedGrievance.timeline, updatedTimelineItem]
    };

    setGrievances(grievances.map(g => g.id === selectedGrievance.id ? updatedGrievance : g));
    setSelectedGrievance(updatedGrievance);
    setReplyText('');
  };

  const filteredGrievances = grievances.filter(g => {
    const matchesSearch = g.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          g.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          g.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || g.category === filterCategory;
    const matchesStatus = filterStatus === 'All' || g.status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#edf4fc] via-[#f4f8fd] to-[#eaf2fb] text-slate-800 antialiased font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Background Ambience */}
      <div 
        aria-hidden="true" 
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-100/40 rounded-full blur-3xl pointer-events-none -z-10" 
      />

      <AnimatePresence mode="wait">
        {!isLoggedIn ? (
          /* ================= LOGIN VIEW ================= */
          <div key="login-wrapper" className="min-h-screen flex items-center justify-center p-4">
            <motion.main 
              key="login-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="w-full max-w-[420px] flex flex-col items-center my-auto"
            >
              {/* Campus Pill Badge */}
              <div id="campus-badge" className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-slate-200/90 bg-white/80 backdrop-blur-md shadow-xs">
                <span className="text-[11px] font-bold tracking-[0.25em] text-slate-500 uppercase flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0066FF]" />
                  CAMPUS GRIEVANCE PORTAL
                </span>
              </div>

              {/* Title Section */}
              <div id="login-header" className="text-center mt-5 mb-6">
                <h1 className="text-3xl sm:text-[38px] font-black tracking-tight text-slate-950 uppercase leading-none">
                  WELCOME
                </h1>
                <h2 className="text-3xl sm:text-[38px] font-black tracking-tight text-[#0066FF] uppercase leading-none mt-1">
                  BACK
                </h2>
              </div>

              {/* Login Card */}
              <div id="login-card" className="w-full bg-white rounded-[24px] p-6 sm:p-8 border border-slate-100 shadow-[0_15px_45px_-10px_rgba(0,102,255,0.08),0_4px_20px_-2px_rgba(0,0,0,0.03)] backdrop-blur-sm">
                {/* Google Sign In Button */}
                <button
                  id="google-signin-btn"
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={isLoading}
                  className="w-full py-3.5 px-4 rounded-xl border border-slate-200/90 bg-slate-50/80 hover:bg-slate-100/90 active:scale-[0.99] transition-all flex items-center justify-center gap-3 cursor-pointer group disabled:opacity-60 disabled:cursor-not-allowed shadow-xs"
                >
                  {isLoading && authType === 'google' ? (
                    <div className="w-5 h-5 border-2 border-slate-400 border-t-[#0066FF] rounded-full animate-spin" />
                  ) : (
                    <>
                      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" id="google-icon">
                        <path
                          fill="#4285F4"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                        />
                      </svg>
                      <span className="text-sm font-semibold text-slate-700 group-hover:text-slate-900 transition-colors">
                        Continue with Google
                      </span>
                    </>
                  )}
                </button>

                {/* OR Divider */}
                <div id="divider-section" className="flex items-center my-5">
                  <div className="flex-1 h-[1px] bg-slate-200/80" />
                  <span className="px-3 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                    OR
                  </span>
                  <div className="flex-1 h-[1px] bg-slate-200/80" />
                </div>

                {/* Sign In Form */}
                <form id="signin-form" onSubmit={handleEmailSignIn} className="space-y-4">
                  {/* Email Field */}
                  <div id="email-field-group">
                    <label htmlFor="email-input" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Campus Email
                    </label>
                    <input
                      id="email-input"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF] transition-all"
                    />
                  </div>

                  {/* Password Field */}
                  <div id="password-field-group">
                    <label htmlFor="password-input" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="password-input"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        className="w-full px-3.5 py-2.5 pr-10 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF] transition-all"
                      />
                      <button
                        id="toggle-password-btn"
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none transition-colors p-1"
                        title={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    id="signin-submit-btn"
                    type="submit"
                    disabled={isLoading}
                    className="w-full mt-2 py-3 px-4 rounded-xl bg-[#0066FF] hover:bg-[#0052cc] active:scale-[0.99] text-white font-bold text-sm tracking-wider uppercase shadow-md shadow-blue-500/20 transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isLoading && authType === 'email' ? (
                      <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    ) : (
                      'SIGN IN'
                    )}
                  </button>
                </form>
              </div>

              <p className="text-xs text-slate-400 mt-6 text-center">
                Campus Student & Staff Redressal Security System
              </p>
            </motion.main>
          </div>
        ) : (
          /* ================= DASHBOARD VIEW ================= */
          <motion.div
            key="dashboard-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex flex-col"
          >
            {/* Top Navigation Bar */}
            <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0066FF] text-white flex items-center justify-center font-black shadow-md shadow-blue-500/20">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h1 className="font-extrabold text-slate-900 text-base sm:text-lg leading-tight flex items-center gap-2">
                      CAMPUS
                      <span className="text-[#0066FF] font-semibold text-xs px-2 py-0.5 rounded-full bg-blue-50 border border-blue-100">
                        Grievance Redressal
                      </span>
                    </h1>
                    <p className="text-xs text-slate-500 hidden sm:block">
                      Official Student & Staff Grievance Portal
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {/* User Profile */}
                  <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl border border-slate-200/80 bg-slate-50/80">
                    {userAvatar ? (
                      <img src={userAvatar} alt="Google Avatar" className="w-7 h-7 rounded-full object-cover border border-slate-200" />
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-[#0066FF] text-white font-bold text-xs flex items-center justify-center">
                        {userName ? userName.charAt(0) : 'U'}
                      </div>
                    )}
                    <div className="text-left hidden sm:block">
                      <p className="text-xs font-bold text-slate-800 leading-none">{userName || 'Student User'}</p>
                      <p className="text-[10px] text-slate-500">{userEmail}</p>
                    </div>
                  </div>

                  <button
                    id="dashboard-signout-btn"
                    onClick={handleSignOut}
                    className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                    title="Sign Out"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
              
              {/* Top Banner & Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-4 bg-gradient-to-r from-[#0066FF] to-blue-700 rounded-2xl p-6 text-white shadow-lg shadow-blue-500/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider mb-2">
                      <Sparkles className="w-3.5 h-3.5" /> Direct Redressal Mechanism
                    </span>
                    <h2 className="text-2xl font-extrabold tracking-tight">Have a concern or complaint?</h2>
                    <p className="text-blue-100 text-sm mt-1 max-w-xl">
                      Submit your grievances confidentially. All complaints are tracked with dedicated SLA resolution timelines.
                    </p>
                  </div>
                  <button
                    id="lodge-grievance-btn"
                    onClick={() => setIsModalOpen(true)}
                    className="shrink-0 px-5 py-3 rounded-xl bg-white text-[#0066FF] hover:bg-blue-50 font-bold text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer active:scale-[0.98]"
                  >
                    <Plus className="w-5 h-5" />
                    Lodge New Grievance
                  </button>
                </div>

                {/* Quick Stat Cards */}
                <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066FF] flex items-center justify-center font-bold">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-slate-900">{grievances.length}</p>
                    <p className="text-xs font-medium text-slate-500">Total Grievances</p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-slate-900">
                      {grievances.filter(g => g.status === 'Under Review' || g.status === 'In Progress').length}
                    </p>
                    <p className="text-xs font-medium text-slate-500">Pending / In Progress</p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-slate-900">
                      {grievances.filter(g => g.status === 'Resolved').length}
                    </p>
                    <p className="text-xs font-medium text-slate-500">Resolved Cases</p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-slate-900">24 - 48h</p>
                    <p className="text-xs font-medium text-slate-500">Avg Resolution SLA</p>
                  </div>
                </div>
              </div>

              {/* Filters and Search */}
              <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search by ticket ID or keyword..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF]"
                  />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
                  <Filter className="w-4 h-4 text-slate-400 shrink-0 ml-1" />
                  
                  {/* Category Filter */}
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white text-slate-700 focus:outline-none cursor-pointer"
                  >
                    <option value="All">All Categories</option>
                    <option value="Academic & Exams">Academic & Exams</option>
                    <option value="Hostel & Facilities">Hostel & Facilities</option>
                    <option value="Infrastructure & IT">Infrastructure & IT</option>
                    <option value="Anti-Ragging / Harassment">Anti-Ragging / Harassment</option>
                    <option value="Library & Finance">Library & Finance</option>
                  </select>

                  {/* Status Filter */}
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white text-slate-700 focus:outline-none cursor-pointer"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Under Review">Under Review</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>
              </div>

              {/* Grievance Records Table / Card List */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="font-extrabold text-slate-900 text-base">Your Grievance Filings</h3>
                  <span className="text-xs font-semibold text-slate-400">
                    Showing {filteredGrievances.length} of {grievances.length}
                  </span>
                </div>

                {filteredGrievances.length === 0 ? (
                  <div className="p-12 text-center text-slate-400">
                    <AlertCircle className="w-10 h-10 mx-auto mb-2 opacity-50" />
                    <p className="text-sm font-semibold text-slate-600">No grievances match your search query.</p>
                    <p className="text-xs mt-1">Try resetting filters or lodge a new complaint.</p>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {filteredGrievances.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => setSelectedGrievance(item)}
                        className="p-4 sm:p-5 hover:bg-slate-50/80 transition-colors cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
                      >
                        <div className="space-y-1.5 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-mono font-bold text-[#0066FF] bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
                              {item.id}
                            </span>
                            <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full">
                              {item.category}
                            </span>
                            {item.isAnonymous && (
                              <span className="text-[10px] font-bold text-purple-700 bg-purple-50 border border-purple-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                                <Lock className="w-3 h-3" /> Anonymous
                              </span>
                            )}
                          </div>

                          <h4 className="font-bold text-slate-900 text-base group-hover:text-[#0066FF] transition-colors">
                            {item.title}
                          </h4>

                          <p className="text-xs text-slate-500 line-clamp-1">
                            {item.description}
                          </p>

                          <div className="flex items-center gap-4 text-[11px] text-slate-400 pt-1">
                            <span>Filed: {item.createdAt}</span>
                            <span>Assigned to: <strong className="text-slate-600">{item.assignedOfficer}</strong></span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                          {/* Priority Tag */}
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${
                            item.priority === 'Urgent' ? 'bg-red-50 text-red-700 border-red-200' :
                            item.priority === 'High' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                            item.priority === 'Medium' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                            'bg-slate-50 text-slate-600 border-slate-200'
                          }`}>
                            {item.priority}
                          </span>

                          {/* Status Tag */}
                          <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
                            item.status === 'Resolved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                            item.status === 'In Progress' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                            'bg-slate-100 text-slate-700 border-slate-200'
                          }`}>
                            {item.status}
                          </span>

                          <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-slate-600 group-hover:translate-x-0.5 transition-all" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </main>

            {/* ================= LODGE GRIEVANCE MODAL ================= */}
            <AnimatePresence>
              {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                    className="bg-white rounded-2xl border border-slate-100 shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 space-y-5"
                  >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                      <div>
                        <h3 className="text-xl font-extrabold text-slate-900">Lodge Official Grievance</h3>
                        <p className="text-xs text-slate-500 mt-0.5">Submit details for administrative review</p>
                      </div>
                      <button
                        onClick={() => setIsModalOpen(false)}
                        className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <form onSubmit={handleCreateGrievance} className="space-y-4 text-left">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Grievance Category</label>
                          <select
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0066FF]"
                          >
                            <option value="Academic & Exams">Academic & Exams</option>
                            <option value="Hostel & Facilities">Hostel & Facilities</option>
                            <option value="Infrastructure & IT">Infrastructure & IT</option>
                            <option value="Anti-Ragging / Harassment">Anti-Ragging / Harassment</option>
                            <option value="Library & Finance">Library & Finance</option>
                            <option value="Other Administration">Other Administration</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Priority Level</label>
                          <select
                            value={newPriority}
                            onChange={(e) => setNewPriority(e.target.value as any)}
                            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0066FF]"
                          >
                            <option value="Low">Low (General Inquiry)</option>
                            <option value="Medium">Medium (Standard)</option>
                            <option value="High">High (Needs Quick Action)</option>
                            <option value="Urgent">Urgent (Immediate Hazard / Block)</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Subject / Title</label>
                        <input
                          type="text"
                          required
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          placeholder="Briefly state the issue (e.g. WiFi down in Block C)"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0066FF]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Department or Campus Location</label>
                        <input
                          type="text"
                          value={newDepartment}
                          onChange={(e) => setNewDepartment(e.target.value)}
                          placeholder="e.g., Computer Science Dept / Girls Hostel Mess"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0066FF]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Detailed Description</label>
                        <textarea
                          required
                          rows={4}
                          value={newDescription}
                          onChange={(e) => setNewDescription(e.target.value)}
                          placeholder="Provide all relevant details, dates, and background..."
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0066FF]"
                        />
                      </div>

                      {/* Confidential Checkbox */}
                      <div className="flex items-center gap-2 pt-1">
                        <input
                          type="checkbox"
                          id="anon-check"
                          checked={isAnonymous}
                          onChange={(e) => setIsAnonymous(e.target.checked)}
                          className="w-4 h-4 text-[#0066FF] rounded border-slate-300 focus:ring-[#0066FF]"
                        />
                        <label htmlFor="anon-check" className="text-xs text-slate-700 font-medium cursor-pointer">
                          Submit confidentially (Hide personal identity from public log)
                        </label>
                      </div>

                      <div className="pt-3 flex items-center justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => setIsModalOpen(false)}
                          className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2.5 rounded-xl bg-[#0066FF] hover:bg-[#0052cc] text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-blue-500/20 transition-all cursor-pointer"
                        >
                          Submit Grievance
                        </button>
                      </div>
                    </form>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* ================= GRIEVANCE DETAIL DRAWER / MODAL ================= */}
            <AnimatePresence>
              {selectedGrievance && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    className="bg-white rounded-2xl border border-slate-100 shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden"
                  >
                    {/* Header */}
                    <div className="p-6 border-b border-slate-100 flex items-start justify-between gap-4 bg-slate-50/50">
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="font-mono text-xs font-bold text-[#0066FF] bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                            {selectedGrievance.id}
                          </span>
                          <span className="text-xs font-semibold text-slate-600 bg-white px-2.5 py-0.5 rounded-full border border-slate-200">
                            {selectedGrievance.category}
                          </span>
                        </div>
                        <h3 className="text-xl font-extrabold text-slate-900">{selectedGrievance.title}</h3>
                        <p className="text-xs text-slate-500 mt-1">
                          Filed on {selectedGrievance.createdAt} • Department: <strong className="text-slate-700">{selectedGrievance.department}</strong>
                        </p>
                      </div>
                      <button
                        onClick={() => setSelectedGrievance(null)}
                        className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-200/60 transition-colors shrink-0"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Scrollable Body */}
                    <div className="p-6 overflow-y-auto space-y-6 flex-1 text-left">
                      {/* Description */}
                      <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-1">
                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Statement of Grievance</span>
                        <p className="text-sm text-slate-800 whitespace-pre-line leading-relaxed">{selectedGrievance.description}</p>
                      </div>

                      {/* Assigned Officer */}
                      <div className="flex items-center justify-between text-xs p-3 bg-blue-50/60 border border-blue-100 rounded-xl">
                        <span className="font-semibold text-slate-600">Assigned Nodal Officer:</span>
                        <span className="font-bold text-[#0066FF]">{selectedGrievance.assignedOfficer}</span>
                      </div>

                      {/* Resolution Timeline */}
                      <div>
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Official Action Timeline</h4>
                        <div className="relative pl-6 border-l-2 border-slate-200 space-y-6 ml-2">
                          {selectedGrievance.timeline.map((event, idx) => (
                            <div key={idx} className="relative">
                              <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-[#0066FF] ring-4 ring-white" />
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <h5 className="font-bold text-sm text-slate-900">{event.title}</h5>
                                  <span className="text-[11px] text-slate-400">{event.date}</span>
                                </div>
                                <p className="text-xs text-slate-600 mt-1">{event.description}</p>
                                <span className="inline-block text-[10px] text-slate-400 mt-1 font-semibold">
                                  By: {event.author}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Add Follow-Up Reply Form */}
                      <form onSubmit={handleAddReply} className="pt-2 border-t border-slate-100 space-y-2">
                        <label className="block text-xs font-bold text-slate-700">Add Student Follow-up Note</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            placeholder="Type additional details or response..."
                            className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0066FF]"
                          />
                          <button
                            type="submit"
                            className="px-4 py-2 rounded-xl bg-[#0066FF] hover:bg-[#0052cc] text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                          >
                            <Send className="w-3.5 h-3.5" />
                            Post
                          </button>
                        </div>
                      </form>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

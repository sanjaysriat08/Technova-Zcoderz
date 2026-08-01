import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { FilteredModal } from './components/common/FilteredModal';

import { DashboardPage } from './components/dashboard/DashboardPage';
import { ModeratorDeptPage } from './components/moderators/ModeratorDeptPage';
import { CategoriesPage } from './components/categories/CategoriesPage';
import { ComplaintsPage } from './components/complaints/ComplaintsPage';
import { AnalyticsPage } from './components/analytics/AnalyticsPage';
import { NotificationsPage } from './components/notifications/NotificationsPage';
import { ProfilePage } from './components/profile/ProfilePage';
import { ComplaintTimelinePage } from './components/timeline/ComplaintTimelinePage';

const MainContent: React.FC = () => {
  const { activePage } = useApp();

  return (
    <div className="min-h-screen bg-[#F4F5F9] text-slate-800 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full transition-all">
          {activePage === 'Dashboard' && <DashboardPage />}
          {activePage === 'Moderator & Department' && <ModeratorDeptPage />}
          {activePage === 'Categories' && <CategoriesPage />}
          {activePage === 'Complaints' && <ComplaintsPage />}
          {activePage === 'Analytics' && <AnalyticsPage />}
          {activePage === 'Notifications' && <NotificationsPage />}
          {activePage === 'Profile' && <ProfilePage />}
          {activePage === 'Complaint Timeline' && <ComplaintTimelinePage />}
        </main>
      </div>
      <FilteredModal />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

export default App;

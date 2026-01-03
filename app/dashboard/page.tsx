
"use client";

import React from 'react';
import { useStore } from '../../store/useStore';
import { UserRole } from '../../types';
import DashboardLayout from '../../components/DashboardLayout';
import MSMEDashboard from '../../components/MSMEDashboard';
import ConsultantDashboard from './consultant/page';

export default function DashboardEntry() {
  const { 
    currentUser, 
    activeTab, 
    setActiveTab, 
    logout, 
    lang, 
    setLang, 
    theme, 
    toggleTheme 
  } = useStore();

  // Redirect if not logged in (Conceptually handled by middleware but good for safety)
  if (!currentUser) return null;

  return (
    <DashboardLayout 
      user={currentUser} 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
      onLogout={logout}
      lang={lang}
      setLang={setLang}
      theme={theme}
      setTheme={toggleTheme}
    >
      {currentUser.role === UserRole.MSME ? (
        <MSMEDashboard 
          activeTab={activeTab} 
          lang={lang} 
          transactions={[]} // Real implementations would fetch this
          onSimulateTransaction={(tx) => console.log('Simulating tx', tx)}
        />
      ) : (
        <ConsultantDashboard activeTab={activeTab} />
      )}
    </DashboardLayout>
  );
}

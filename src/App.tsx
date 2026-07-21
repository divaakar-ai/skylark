import React, { useState } from 'react';
import { Sidebar, NavTab } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { KPICards } from '@/components/dashboard/KPICards';
import { ChartsSection } from '@/components/dashboard/ChartsSection';
import { ExecutiveInsights } from '@/components/dashboard/ExecutiveInsights';
import { AIAnalystPanel } from '@/components/ai-analyst/AIAnalystPanel';
import { LeadershipUpdatePage } from '@/components/leadership/LeadershipUpdatePage';
import { DataQualityPanel } from '@/components/data-quality/DataQualityPanel';
import { DealsView } from '@/components/deals/DealsView';
import { WorkOrdersView } from '@/components/work-orders/WorkOrdersView';
import { SettingsView } from '@/components/settings/SettingsView';
import { CheckCircle2 } from 'lucide-react';

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState('Synced 3 mins ago');
  const [syncToast, setSyncToast] = useState(false);
  const [initialAIQuestion, setInitialAIQuestion] = useState('');

  // Handle manual monday.com live sync simulation
  const handleManualSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setLastSyncTime('Synced just now');
      setSyncToast(true);
      setTimeout(() => setSyncToast(false), 3500);
    }, 1200);
  };

  const handleAskAI = (question: string) => {
    setInitialAIQuestion(question);
    setActiveTab('ai-analyst');
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#1C1917] flex font-sans selection:bg-[#E8DCCB]">
      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />

      {/* Main Content Body */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
          isCollapsed ? 'ml-20' : 'ml-64'
        }`}
      >
        {/* Top Header Bar */}
        <Header
          onSync={handleManualSync}
          isSyncing={isSyncing}
          lastSyncTime={lastSyncTime}
        />

        {/* Sync Toast Notification */}
        {syncToast && (
          <div className="fixed bottom-6 right-6 z-50 bg-[#1C1917] text-[#FAFAF7] px-4 py-3 rounded-2xl shadow-warm-lg border border-[#44403C] text-xs font-medium flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <CheckCircle2 size={16} className="text-[#D9A05B]" />
            <span>monday.com Boards successfully synchronized! 38 deals & 14 work orders refreshed.</span>
          </div>
        )}

        {/* Dynamic View Content */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto">
          {activeTab === 'dashboard' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Top KPI Cards */}
              <KPICards isLoading={isSyncing} />

              {/* Executive Insights Panel */}
              <ExecutiveInsights onAskAI={handleAskAI} />

              {/* Charts Visualizations */}
              <ChartsSection isLoading={isSyncing} />
            </div>
          )}

          {activeTab === 'ai-analyst' && (
            <div className="animate-in fade-in duration-200">
              <AIAnalystPanel
                onGenerateLeadershipUpdate={() => setActiveTab('leadership-updates')}
                initialQuestion={initialAIQuestion}
              />
            </div>
          )}

          {activeTab === 'deals' && (
            <div className="animate-in fade-in duration-200">
              <DealsView />
            </div>
          )}

          {activeTab === 'work-orders' && (
            <div className="animate-in fade-in duration-200">
              <WorkOrdersView />
            </div>
          )}

          {activeTab === 'leadership-updates' && (
            <div className="animate-in fade-in duration-200">
              <LeadershipUpdatePage />
            </div>
          )}

          {activeTab === 'data-quality' && (
            <div className="animate-in fade-in duration-200">
              <DataQualityPanel />
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="animate-in fade-in duration-200">
              <SettingsView />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;

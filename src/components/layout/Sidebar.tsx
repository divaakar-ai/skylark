import React from 'react';
import { 
  LayoutDashboard, 
  Bot, 
  Briefcase, 
  FolderKanban, 
  FileSpreadsheet, 
  ShieldCheck, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  Zap,
  UserCheck
} from 'lucide-react';

export type NavTab = 
  | 'dashboard' 
  | 'ai-analyst' 
  | 'deals' 
  | 'work-orders' 
  | 'leadership-updates' 
  | 'data-quality' 
  | 'settings';

interface SidebarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isCollapsed,
  setIsCollapsed,
}) => {
  const navItems: { id: NavTab; label: string; icon: React.ElementType; badge?: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'ai-analyst', label: 'AI Analyst', icon: Bot, badge: 'Div agent' },
    { id: 'deals', label: 'Deals', icon: Briefcase, badge: '38' },
    { id: 'work-orders', label: 'Work Orders', icon: FolderKanban, badge: '14' },
    { id: 'leadership-updates', label: 'Leadership Updates', icon: FileSpreadsheet },
    { id: 'data-quality', label: 'Data Quality', icon: ShieldCheck, badge: '94.2%' },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside 
      className={`fixed top-0 left-0 bottom-0 z-30 bg-[#FAFAF7] border-r border-[#EBE5DC] flex flex-col justify-between transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Top Header & Brand */}
      <div>
        <div className="h-16 px-5 flex items-center justify-between border-b border-[#EBE5DC]/60">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-[#1C1917] text-[#FAFAF7] flex items-center justify-center font-bold text-lg shadow-warm-sm flex-shrink-0">
              D
            </div>
            {!isCollapsed && (
              <div className="flex flex-col">
                <span className="font-semibold text-[#1C1917] text-base tracking-tight leading-none">
                  Div agent
                </span>
                <span className="text-[11px] text-[#78716C] font-medium tracking-wide uppercase mt-0.5">
                  Executive BI
                </span>
              </div>
            )}
          </div>

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="w-7 h-7 rounded-lg text-[#78716C] hover:text-[#1C1917] hover:bg-[#F5EFE6] flex items-center justify-center transition-colors"
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        {/* Sync Status Info Banner in Sidebar */}
        {!isCollapsed && (
          <div className="mx-3 mt-4 p-3 rounded-xl bg-[#F5EFE6]/70 border border-[#E8DCCB]/80 flex items-center gap-2.5">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
            <div className="flex flex-col text-xs">
              <span className="font-medium text-[#1C1917]">monday.com Connected</span>
              <span className="text-[#78716C] text-[11px]">Syncing 2 boards live</span>
            </div>
          </div>
        )}

        {/* Navigation Items */}
        <nav className="p-3 space-y-1.5 mt-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-[#1C1917] text-[#FAFAF7] shadow-warm-sm'
                    : 'text-[#44403C] hover:bg-[#F5EFE6] hover:text-[#1C1917]'
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon
                  size={19}
                  className={`flex-shrink-0 transition-colors ${
                    isActive ? 'text-[#D9A05B]' : 'text-[#78716C] group-hover:text-[#1C1917]'
                  }`}
                />
                {!isCollapsed && (
                  <span className="truncate flex-1 text-left">{item.label}</span>
                )}

                {!isCollapsed && item.badge && (
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-md transition-colors ${
                      isActive
                        ? 'bg-[#FAFAF7]/20 text-[#FAFAF7]'
                        : 'bg-[#E8DCCB]/60 text-[#44403C]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile Section */}
      <div className="p-3 border-t border-[#EBE5DC]">
        <div 
          className={`flex items-center gap-3 p-2 rounded-xl transition-colors ${
            isCollapsed ? 'justify-center' : 'hover:bg-[#F5EFE6]'
          }`}
        >
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
            alt="Founder Profile"
            className="w-9 h-9 rounded-full object-cover border border-[#E8DCCB] shadow-warm-sm"
          />
          {!isCollapsed && (
            <div className="flex flex-col min-w-0 flex-1">
              <span className="text-xs font-semibold text-[#1C1917] truncate">
                Founder & CEO
              </span>
              <span className="text-[11px] text-[#78716C] truncate">
                founder@divagent.io
              </span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

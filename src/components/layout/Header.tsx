import React, { useState } from 'react';
import { Search, Bell, RefreshCw, CheckCircle2, Command } from 'lucide-react';

interface HeaderProps {
  onSync: () => void;
  isSyncing: boolean;
  lastSyncTime: string;
}

export const Header: React.FC<HeaderProps> = ({ onSync, isSyncing, lastSyncTime }) => {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="h-16 px-6 bg-[#FAFAF7]/90 backdrop-blur-md border-b border-[#EBE5DC] sticky top-0 z-20 flex items-center justify-between transition-all">
      {/* Left Greeting & Search */}
      <div className="flex items-center gap-6">
        <div>
          <h1 className="text-base font-semibold text-[#1C1917] tracking-tight flex items-center gap-2">
            Good Afternoon
            <span className="text-sm font-normal text-[#78716C]">| Executive View</span>
          </h1>
        </div>

        {/* Search Input */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#EBE5DC] text-[#78716C] w-64 focus-within:border-[#1C1917] focus-within:ring-1 focus-within:ring-[#1C1917] transition-all shadow-warm-sm">
          <Search size={16} className="text-[#78716C]" />
          <input
            type="text"
            placeholder="Search deals, metrics, orders..."
            className="bg-transparent text-xs text-[#1C1917] placeholder-[#A8A29E] outline-none w-full font-sans"
          />
          <kbd className="text-[10px] bg-[#F5EFE6] text-[#78716C] px-1.5 py-0.5 rounded font-mono font-medium flex items-center gap-0.5 border border-[#E8DCCB]">
            <Command size={10} /> K
          </kbd>
        </div>
      </div>

      {/* Right Action Icons & Monday.com status */}
      <div className="flex items-center gap-4">
        {/* Monday.com Live Connection Status Pill */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#EBE5DC] shadow-warm-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-medium text-[#1C1917]">Connected to monday.com</span>
          <span className="text-[11px] text-[#78716C] border-l border-[#EBE5DC] pl-2 ml-1">
            {isSyncing ? 'Syncing...' : lastSyncTime}
          </span>
          <button
            onClick={onSync}
            disabled={isSyncing}
            className={`p-1 text-[#78716C] hover:text-[#1C1917] rounded-lg transition-transform ${
              isSyncing ? 'animate-spin text-[#D9A05B]' : 'hover:bg-[#F5EFE6]'
            }`}
            title="Manual sync now"
          >
            <RefreshCw size={13} />
          </button>
        </div>

        {/* Notifications Icon with Drawer Toggle */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl text-[#44403C] hover:bg-[#F5EFE6] hover:text-[#1C1917] relative transition-colors border border-transparent hover:border-[#EBE5DC]"
            title="Notifications"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#D9A05B]" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-[#EBE5DC] rounded-2xl shadow-warm-lg p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex items-center justify-between pb-3 border-b border-[#EBE5DC]">
                <span className="text-xs font-semibold text-[#1C1917]">Executive Alerts</span>
                <span className="text-[10px] text-[#78716C] bg-[#F5EFE6] px-2 py-0.5 rounded-full font-medium">
                  2 Unread
                </span>
              </div>
              <div className="space-y-3 mt-3">
                <div className="flex gap-2.5 p-2 rounded-xl hover:bg-[#FAF9F6] transition-colors">
                  <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-[#1C1917]">Apex Health deal delayed</p>
                    <p className="text-[11px] text-[#78716C] mt-0.5">Legal review exceeded 14 days threshold.</p>
                  </div>
                </div>
                <div className="flex gap-2.5 p-2 rounded-xl hover:bg-[#FAF9F6] transition-colors">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-[#1C1917]">monday.com board auto-synced</p>
                    <p className="text-[11px] text-[#78716C] mt-0.5">Updated 4 work order milestone statuses.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar */}
        <div className="flex items-center gap-2 pl-2 border-l border-[#EBE5DC]">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
            alt="Founder Avatar"
            className="w-8 h-8 rounded-full border border-[#E8DCCB] object-cover shadow-warm-sm"
          />
        </div>
      </div>
    </header>
  );
};

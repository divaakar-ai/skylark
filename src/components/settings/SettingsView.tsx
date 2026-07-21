import React, { useState } from 'react';
import { Settings, Key, Bell, Sliders, Save, CheckCircle2, RefreshCw } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const [apiKey, setApiKey] = useState('mon_live_894372918a9bf320e89124');
  const [syncInterval, setSyncInterval] = useState('5');
  const [aiDetail, setAiDetail] = useState('executive');
  const [savedToast, setSavedToast] = useState(false);

  const handleSave = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <div className="max-w-4xl space-y-6 pb-12">
      {/* Banner */}
      <div className="bg-white border border-[#EBE5DC] rounded-2xl p-6 shadow-warm-sm flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-[#1C1917] tracking-tight flex items-center gap-2">
            <Settings size={18} className="text-[#8C5724]" />
            Workspace & Settings
          </h2>
          <p className="text-xs text-[#78716C] mt-0.5">
            Configure monday.com API tokens, AI Analyst behavior, and workspace notifications.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="text-xs font-semibold text-[#FAFAF7] bg-[#1C1917] hover:bg-[#332F2C] px-4 py-2 rounded-xl transition-all shadow-warm-sm flex items-center gap-2"
        >
          <Save size={15} className="text-[#D9A05B]" />
          Save Changes
        </button>
      </div>

      {savedToast && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 text-xs font-medium flex items-center gap-2">
          <CheckCircle2 size={16} className="text-emerald-700" />
          Settings updated successfully! Monday.com webhooks reconciled.
        </div>
      )}

      {/* 1. Monday.com Integration Config */}
      <div className="bg-white border border-[#EBE5DC] rounded-2xl p-6 shadow-warm-sm space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-[#EBE5DC]">
          <Key size={18} className="text-[#1C1917]" />
          <h3 className="text-sm font-bold text-[#1C1917]">monday.com API Integration</h3>
        </div>

        <div className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-[#1C1917] mb-1">
              monday.com Personal API Token
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full max-w-md px-3.5 py-2 rounded-xl bg-[#FAF9F6] border border-[#EBE5DC] text-[#1C1917] font-mono outline-none focus:border-[#1C1917]"
            />
            <span className="text-[11px] text-[#78716C] block mt-1">
              Grants read access to Deals Board (ID: 8842) & Work Orders Board (ID: 9912).
            </span>
          </div>

          <div>
            <label className="block font-semibold text-[#1C1917] mb-1">
              Automatic Sync Frequency
            </label>
            <select
              value={syncInterval}
              onChange={(e) => setSyncInterval(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-[#FAF9F6] border border-[#EBE5DC] text-[#1C1917] font-medium outline-none"
            >
              <option value="1">Every 1 Minute (Realtime)</option>
              <option value="5">Every 5 Minutes (Recommended)</option>
              <option value="15">Every 15 Minutes</option>
              <option value="60">Hourly Sync</option>
            </select>
          </div>
        </div>
      </div>

      {/* 2. AI Analyst Response Settings */}
      <div className="bg-white border border-[#EBE5DC] rounded-2xl p-6 shadow-warm-sm space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-[#EBE5DC]">
          <Sliders size={18} className="text-[#1C1917]" />
          <h3 className="text-sm font-bold text-[#1C1917]">Div agent AI Analyst Behavior</h3>
        </div>

        <div className="space-y-3 text-xs">
          <label className="block font-semibold text-[#1C1917]">Response Format Granularity</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div
              onClick={() => setAiDetail('executive')}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                aiDetail === 'executive'
                  ? 'bg-[#FAF9F6] border-[#1C1917] shadow-warm-sm'
                  : 'bg-white border-[#EBE5DC] hover:border-[#DFD3C3]'
              }`}
            >
              <span className="font-bold text-[#1C1917] block">Executive Summaries (Default)</span>
              <p className="text-[#78716C] mt-1 text-[11px]">
                Bullet points, key takeaways, confidence ratings, and concise risk indicators.
              </p>
            </div>

            <div
              onClick={() => setAiDetail('deep')}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                aiDetail === 'deep'
                  ? 'bg-[#FAF9F6] border-[#1C1917] shadow-warm-sm'
                  : 'bg-white border-[#EBE5DC] hover:border-[#DFD3C3]'
              }`}
            >
              <span className="font-bold text-[#1C1917] block">Comprehensive Deep Dive</span>
              <p className="text-[#78716C] mt-1 text-[11px]">
                Detailed mathematical modeling, deal-by-deal breakdown, and full audit logs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

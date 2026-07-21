import React, { useState } from 'react';
import {
  MOCK_DATA_HYGIENE_ISSUES,
  MOCK_DATA_COMPLETENESS_SCORE,
  DataQualityIssue
} from '@/lib/mockData';
import {
  ShieldCheck,
  AlertCircle,
  Copy,
  CalendarX,
  CheckCircle2,
  RefreshCw,
  Wrench,
  Database,
  ArrowRight
} from 'lucide-react';

export const DataQualityPanel: React.FC = () => {
  const [issues, setIssues] = useState<DataQualityIssue[]>(MOCK_DATA_HYGIENE_ISSUES);
  const [score, setScore] = useState(MOCK_DATA_COMPLETENESS_SCORE.overallScore);
  const [isFixing, setIsFixing] = useState(false);
  const [fixedMessage, setFixedMessage] = useState('');

  const handleAutoFix = (id: string) => {
    setIsFixing(true);
    setTimeout(() => {
      setIssues((prev) => prev.filter((i) => i.id !== id));
      setScore((prev) => Math.min(100, +(prev + 1.8).toFixed(1)));
      setIsFixing(false);
      setFixedMessage('Automated reconciliation succeeded! Record corrected in monday.com.');
      setTimeout(() => setFixedMessage(''), 4000);
    }, 1000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner: Overall Score & Audit Summary */}
      <div className="bg-white border border-[#EBE5DC] rounded-2xl p-6 shadow-warm-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="relative flex items-center justify-center">
            {/* Circular score indicator */}
            <div className="w-24 h-24 rounded-full bg-[#1C1917] text-[#FAFAF7] flex flex-col items-center justify-center border-4 border-[#E8DCCB] shadow-warm-md">
              <span className="text-2xl font-bold font-sans tracking-tight">{score}%</span>
              <span className="text-[10px] text-[#D9A05B] uppercase font-semibold">Completeness</span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-emerald-700" size={20} />
              <h2 className="text-base font-bold text-[#1C1917]">
                Data Quality & Board Hygiene
              </h2>
            </div>
            <p className="text-xs text-[#78716C] mt-1 max-w-md">
              Monitors monday.com schema integrity, missing fields, duplicate deal entities, and date compliance across all workspace boards.
            </p>
            <div className="flex items-center gap-3 mt-3 text-[11px] text-[#44403C]">
              <span className="bg-[#F5EFE6] px-2.5 py-0.5 rounded-md font-mono border border-[#E8DCCB]">
                Audited: {MOCK_DATA_COMPLETENESS_SCORE.totalRecordsAudited} Records
              </span>
              <span className="text-[#78716C]">
                Last Audit: {MOCK_DATA_COMPLETENESS_SCORE.lastAudit}
              </span>
            </div>
          </div>
        </div>

        {/* Progress Breakdown Bars */}
        <div className="w-full md:w-72 space-y-3 p-4 rounded-xl bg-[#FAF9F6] border border-[#EBE5DC]">
          <span className="text-xs font-semibold text-[#1C1917] block">
            Board Completeness Breakdown
          </span>

          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between text-[11px]">
              <span className="text-[#78716C]">Deals Board</span>
              <span className="font-semibold text-[#1C1917]">{MOCK_DATA_COMPLETENESS_SCORE.dealsScore}%</span>
            </div>
            <div className="h-2 bg-[#E8DCCB]/60 rounded-full overflow-hidden">
              <div className="h-full bg-[#1C1917] rounded-full" style={{ width: `${MOCK_DATA_COMPLETENESS_SCORE.dealsScore}%` }} />
            </div>
          </div>

          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between text-[11px]">
              <span className="text-[#78716C]">Work Orders Board</span>
              <span className="font-semibold text-[#1C1917]">{MOCK_DATA_COMPLETENESS_SCORE.workOrdersScore}%</span>
            </div>
            <div className="h-2 bg-[#E8DCCB]/60 rounded-full overflow-hidden">
              <div className="h-full bg-[#D9A05B] rounded-full" style={{ width: `${MOCK_DATA_COMPLETENESS_SCORE.workOrdersScore}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {fixedMessage && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 text-xs font-medium flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 size={16} className="text-emerald-700" />
          {fixedMessage}
        </div>
      )}

      {/* 4 Cards: Missing Values, Duplicate Records, Invalid Dates, Data Completeness Score */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Missing Values */}
        <div className="bg-white border border-[#EBE5DC] rounded-2xl p-5 shadow-warm-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#78716C] uppercase">Missing Values</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <AlertCircle size={16} />
            </div>
          </div>
          <div className="text-2xl font-bold text-[#1C1917]">3 Fields</div>
          <p className="text-[11px] text-[#78716C]">
            Expected close dates omitted in 3 active deal items.
          </p>
          <div className="w-full bg-amber-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-amber-600 h-full w-3/4 rounded-full" />
          </div>
        </div>

        {/* Card 2: Duplicate Records */}
        <div className="bg-white border border-[#EBE5DC] rounded-2xl p-5 shadow-warm-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#78716C] uppercase">Duplicate Records</span>
            <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center">
              <Copy size={16} />
            </div>
          </div>
          <div className="text-2xl font-bold text-[#1C1917]">1 Detected</div>
          <p className="text-[11px] text-[#78716C]">
            FinEdge Global registered twice on Deals Board.
          </p>
          <div className="w-full bg-rose-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-rose-600 h-full w-1/2 rounded-full" />
          </div>
        </div>

        {/* Card 3: Invalid Dates */}
        <div className="bg-white border border-[#EBE5DC] rounded-2xl p-5 shadow-warm-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#78716C] uppercase">Invalid Dates</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <CalendarX size={16} />
            </div>
          </div>
          <div className="text-2xl font-bold text-[#1C1917]">0 Errors</div>
          <p className="text-[11px] text-[#78716C]">
            All close dates pass ISO-8601 formatting checks.
          </p>
          <div className="w-full bg-emerald-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-emerald-600 h-full w-full rounded-full" />
          </div>
        </div>

        {/* Card 4: Completeness Score */}
        <div className="bg-white border border-[#EBE5DC] rounded-2xl p-5 shadow-warm-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#78716C] uppercase">Completeness Score</span>
            <div className="w-8 h-8 rounded-xl bg-[#F5EFE6] text-[#1C1917] flex items-center justify-center">
              <ShieldCheck size={16} />
            </div>
          </div>
          <div className="text-2xl font-bold text-[#1C1917]">{score}%</div>
          <p className="text-[11px] text-[#78716C]">
            Optimal range for executive decision modeling.
          </p>
          <div className="w-full bg-[#F5EFE6] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#1C1917] h-full rounded-full" style={{ width: `${score}%` }} />
          </div>
        </div>
      </div>

      {/* Issues Table */}
      <div className="bg-white border border-[#EBE5DC] rounded-2xl p-6 shadow-warm-sm">
        <div className="flex items-center justify-between pb-4 border-b border-[#EBE5DC] mb-4">
          <div>
            <h3 className="text-sm font-semibold text-[#1C1917]">Active Hygiene Issues</h3>
            <p className="text-xs text-[#78716C]">Issues requiring resolution to maintain 98%+ pipeline accuracy.</p>
          </div>
          <span className="text-xs font-mono bg-[#F5EFE6] px-2.5 py-1 rounded-lg text-[#1C1917]">
            {issues.length} Pending
          </span>
        </div>

        {issues.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#78716C] space-y-2">
            <CheckCircle2 size={24} className="mx-auto text-emerald-600" />
            <p className="font-semibold text-[#1C1917]">All board hygiene checks passed!</p>
            <p>Your monday.com dataset is 100% synchronized with Div agent BI.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {issues.map((issue) => (
              <div
                key={issue.id}
                className="p-4 rounded-xl bg-[#FAF9F6] border border-[#EBE5DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                      issue.severity === 'high' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {issue.issueType}
                    </span>
                    <span className="text-xs font-semibold text-[#1C1917]">{issue.field}</span>
                    <span className="text-[11px] font-mono text-[#78716C]">({issue.board})</span>
                  </div>
                  <p className="text-xs text-[#44403C]">{issue.description}</p>
                </div>

                <div className="flex items-center gap-3">
                  {issue.autoFixable ? (
                    <button
                      onClick={() => handleAutoFix(issue.id)}
                      disabled={isFixing}
                      className="text-xs font-semibold bg-[#1C1917] text-white hover:bg-[#332F2C] px-3.5 py-1.5 rounded-xl transition-all shadow-warm-sm flex items-center gap-1.5 flex-shrink-0"
                    >
                      <Wrench size={13} className="text-[#D9A05B]" />
                      Auto-Reconcile
                    </button>
                  ) : (
                    <span className="text-[11px] font-medium text-[#78716C] bg-white border border-[#EBE5DC] px-2.5 py-1 rounded-lg">
                      Manual Fix Needed
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

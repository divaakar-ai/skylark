import React from 'react';
import {
  MOCK_KPIN_METRICS,
  MOCK_EXECUTIVE_INSIGHTS,
  MOCK_DATA_COMPLETENESS_SCORE
} from '@/lib/mockData';
import { Printer, Download, Sparkles, Building2, Calendar, FileText, CheckCircle2, AlertTriangle, ArrowUpRight } from 'lucide-react';

export const LeadershipUpdatePage: React.FC = () => {
  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      {/* Action Header Banner (Hidden during print) */}
      <div className="no-print bg-white border border-[#EBE5DC] rounded-2xl p-4 px-6 shadow-warm-sm flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-[#1C1917] tracking-tight">
            Leadership Executive Report (Board & Founder Briefing)
          </h2>
          <p className="text-xs text-[#78716C]">
            Synthesized automatically from monday.com Deals & Work Orders boards for Q3 performance review.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrintPDF}
            className="text-xs font-semibold text-[#FAFAF7] bg-[#1C1917] hover:bg-[#332F2C] px-4 py-2 rounded-xl transition-all shadow-warm-sm flex items-center gap-2"
          >
            <Printer size={15} className="text-[#D9A05B]" />
            Export as PDF
          </button>
        </div>
      </div>

      {/* Printable Report Document Card */}
      <div className="bg-white border border-[#EBE5DC] rounded-2xl p-8 sm:p-12 shadow-warm-md print:shadow-none print:border-none print:p-0 text-[#1C1917]">
        {/* Report Document Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 border-b-2 border-[#1C1917] gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 rounded-lg bg-[#1C1917] text-white flex items-center justify-center font-bold text-xs">
                D
              </div>
              <span className="text-sm font-bold tracking-tight text-[#1C1917]">Div agent</span>
              <span className="text-xs text-[#78716C]">| Executive Intelligence</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1C1917] font-sans mt-2">
              Q3 Founder & Leadership Update
            </h1>
            <p className="text-xs text-[#78716C] mt-1 font-medium">
              Prepared for Board of Directors & Strategic Advisory
            </p>
          </div>

          <div className="flex flex-col sm:items-end text-xs text-[#78716C] space-y-1">
            <span className="flex items-center gap-1.5 font-semibold text-[#1C1917]">
              <Calendar size={13} className="text-[#D9A05B]" /> Reporting Date: July 21, 2026
            </span>
            <span>Data Source: monday.com Enterprise Sync</span>
            <span className="font-mono text-[11px] bg-[#F5EFE6] px-2 py-0.5 rounded text-[#44403C]">
              Audit Hygiene: 94.2% Verified
            </span>
          </div>
        </div>

        {/* 1. Executive Summary */}
        <section className="mt-8 space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#8C5724] flex items-center gap-2">
            <Sparkles size={16} /> 1. Executive Summary
          </h2>
          <div className="p-5 rounded-xl bg-[#FAF9F6] border border-[#EBE5DC] leading-relaxed text-xs text-[#1C1917] space-y-2">
            <p>
              During Q3, overall pipeline velocity accelerated by <strong>+14.8% YoY</strong>, reaching a total gross value of <strong>$4,825,000</strong> across 38 active client accounts. Revenue target realization stands at <strong>$1.42M</strong> against our baseline target of $1.40M.
            </p>
            <p>
              Key growth drivers include unprecedented expansion in the <strong>AI Infrastructure (+45%)</strong> and <strong>Enterprise SaaS (+22%)</strong> verticals. Operational execution across our 14 active Work Orders remains high with an 85% delivery health rating and 94% on-time milestone delivery.
            </p>
          </div>
        </section>

        {/* 2. Key Metrics Table */}
        <section className="mt-8 space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#8C5724]">
            2. Core Performance Indicators
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {MOCK_KPIN_METRICS.map((kpi) => (
              <div key={kpi.id} className="p-4 rounded-xl border border-[#EBE5DC] bg-[#FAF9F6]">
                <span className="text-[11px] font-semibold text-[#78716C] uppercase block truncate">
                  {kpi.title}
                </span>
                <span className="text-xl font-bold text-[#1C1917] block mt-1">
                  {kpi.value}
                </span>
                <span className="text-[11px] text-emerald-700 font-semibold block mt-1">
                  {kpi.trend} vs benchmark
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Strategic Risks Matrix */}
        <section className="mt-8 space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#8C5724] flex items-center gap-2">
            <AlertTriangle size={16} className="text-amber-700" /> 3. Strategic Risk Assessment
          </h2>
          <div className="border border-[#EBE5DC] rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F5EFE6] text-[#1C1917] font-semibold border-b border-[#EBE5DC]">
                <tr>
                  <th className="p-3">Risk Factor</th>
                  <th className="p-3">Affected Entity</th>
                  <th className="p-3">Financial Impact</th>
                  <th className="p-3">Mitigation Plan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBE5DC] text-[#44403C]">
                <tr>
                  <td className="p-3 font-semibold text-[#1C1917]">Legal SOC2 Review Stall</td>
                  <td className="p-3">Apex Health ($340k)</td>
                  <td className="p-3 font-semibold text-amber-800">$340,000</td>
                  <td className="p-3">Issue pre-approved compliance packet directly to GC.</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-[#1C1917]">QA Stage Resource Bottleneck</td>
                  <td className="p-3">Work Order #WO-202</td>
                  <td className="p-3 font-semibold text-amber-800">$95,000 Milestone</td>
                  <td className="p-3">Assign 2 senior architects to final acceptance testing.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. Opportunities & Sector Growth */}
        <section className="mt-8 space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#8C5724] flex items-center gap-2">
            <ArrowUpRight size={16} className="text-emerald-700" /> 4. Market Expansion & Sector Opportunities
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50">
              <h3 className="text-xs font-bold text-emerald-950">AI Infrastructure Sector (+45% QoQ)</h3>
              <p className="text-xs text-emerald-900 mt-1 leading-relaxed">
                Expanding custom LLM deployment offerings presents a $450k immediate upsell pipeline across 9 enterprise prospects.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-[#E8DCCB] bg-[#FAF9F6]">
              <h3 className="text-xs font-bold text-[#1C1917]">Fintech Treasury Automation (+22% QoQ)</h3>
              <p className="text-xs text-[#44403C] mt-1 leading-relaxed">
                FinEdge Global expansion expected to yield $450k contract subject to Q3 compliance signoff.
              </p>
            </div>
          </div>
        </section>

        {/* 5. Recommended Actions */}
        <section className="mt-8 space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#8C5724] flex items-center gap-2">
            <CheckCircle2 size={16} /> 5. Immediate Recommended Actions
          </h2>
          <div className="space-y-2 text-xs">
            <div className="p-3 rounded-xl border border-[#EBE5DC] bg-white flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-[#1C1917] text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">1</span>
              <div>
                <span className="font-bold text-[#1C1917]">Expedite Legal Escalation for Apex Health:</span> Direct CEO-to-CEO touchpoint to unblock security addendum before end of month.
              </div>
            </div>
            <div className="p-3 rounded-xl border border-[#EBE5DC] bg-white flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-[#1C1917] text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">2</span>
              <div>
                <span className="font-bold text-[#1C1917]">Clean Duplicate Entry in monday.com:</span> Resolve FinEdge Global duplicate entry ($450k vs $220k) to ensure 100% board accuracy.
              </div>
            </div>
            <div className="p-3 rounded-xl border border-[#EBE5DC] bg-white flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-[#1C1917] text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">3</span>
              <div>
                <span className="font-bold text-[#1C1917]">Reallocate Engineering to QA Work Orders:</span> Guarantee milestone cashflow collection of $380k before Q3 close.
              </div>
            </div>
          </div>
        </section>

        {/* Document Footer */}
        <div className="mt-12 pt-6 border-t border-[#EBE5DC] flex items-center justify-between text-[11px] text-[#78716C]">
          <span>Div agent BI Executive Intelligence Platform</span>
          <span>Confidential — Internal Board Circulation Only</span>
        </div>
      </div>
    </div>
  );
};

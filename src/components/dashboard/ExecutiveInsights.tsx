import React from 'react';
import { MOCK_EXECUTIVE_INSIGHTS, ExecutiveInsightItem } from '@/lib/mockData';
import { Sparkles, AlertTriangle, ArrowUpRight, ShieldAlert, CheckCircle2, ChevronRight } from 'lucide-react';

interface ExecutiveInsightsProps {
  onAskAI?: (question: string) => void;
}

export const ExecutiveInsights: React.FC<ExecutiveInsightsProps> = ({ onAskAI }) => {
  const getItemIcon = (type: ExecutiveInsightItem['type']) => {
    switch (type) {
      case 'opportunity':
        return <ArrowUpRight className="text-emerald-700" size={16} />;
      case 'risk':
        return <AlertTriangle className="text-amber-700" size={16} />;
      case 'recommendation':
        return <CheckCircle2 className="text-[#8C5724]" size={16} />;
    }
  };

  const getBadgeStyle = (type: ExecutiveInsightItem['type']) => {
    switch (type) {
      case 'opportunity':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'risk':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'recommendation':
        return 'bg-[#F5EFE6] text-[#1C1917] border-[#E8DCCB]';
    }
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#EBE5DC] rounded-2xl p-6 shadow-warm-sm mt-6 hover:border-[#DFD3C3] transition-all">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#EBE5DC]/70 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#1C1917] text-[#FAFAF7] flex items-center justify-center shadow-warm-sm">
            <Sparkles size={18} className="text-[#D9A05B]" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-[#1C1917] tracking-tight flex items-center gap-2">
              Executive Insights
              <span className="text-[11px] font-mono text-[#78716C] bg-[#F5EFE6] px-2 py-0.5 rounded-full border border-[#E8DCCB]">
                Synthesized from monday.com
              </span>
            </h2>
            <p className="text-xs text-[#78716C] mt-0.5">
              AI-generated summary of strategic opportunities, active risks, and operational recommendations.
            </p>
          </div>
        </div>

        <button
          onClick={() => onAskAI && onAskAI('Summarize key executive insights in detail')}
          className="text-xs font-semibold text-[#1C1917] hover:text-[#8C5724] bg-[#F5EFE6] hover:bg-[#E8DCCB] px-3 py-1.5 rounded-xl border border-[#E8DCCB] transition-colors flex items-center gap-1.5 hidden sm:flex"
        >
          Explore with AI <ChevronRight size={14} />
        </button>
      </div>

      {/* Grid of Summaries */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {MOCK_EXECUTIVE_INSIGHTS.map((item) => (
          <div
            key={item.id}
            className="p-4 rounded-xl bg-[#FAF9F6] border border-[#EBE5DC] hover:bg-white hover:shadow-warm-sm transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              {/* Type Badge & Impact Pill */}
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-md border flex items-center gap-1 ${getBadgeStyle(item.type)}`}>
                  {getItemIcon(item.type)}
                  <span className="capitalize">{item.type}</span>
                </span>
                {item.sectorBadge && (
                  <span className="text-[10px] font-mono text-[#78716C] bg-white px-2 py-0.5 rounded border border-[#EBE5DC]">
                    {item.sectorBadge}
                  </span>
                )}
              </div>

              {/* Title */}
              <h3 className="text-xs font-semibold text-[#1C1917] leading-snug mb-1.5">
                {item.title}
              </h3>

              {/* Paragraph */}
              <p className="text-xs text-[#44403C] leading-relaxed font-sans">
                {item.description}
              </p>
            </div>

            {/* Bottom Impact Metric */}
            <div className="mt-4 pt-2.5 border-t border-[#EBE5DC]/60 flex items-center justify-between text-xs">
              <span className="text-[11px] text-[#78716C] font-medium">Expected Impact</span>
              <span className="font-semibold text-[#1C1917] bg-[#F5EFE6] px-2 py-0.5 rounded text-[11px]">
                {item.impact}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

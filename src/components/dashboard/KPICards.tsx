import React from 'react';
import { MOCK_KPIN_METRICS, KPICardData } from '@/lib/mockData';
import { TrendingUp, ArrowUpRight, CheckCircle, Database } from 'lucide-react';

interface KPICardsProps {
  isLoading?: boolean;
}

export const KPICards: React.FC<KPICardsProps> = ({ isLoading }) => {
  const getIcon = (id: string) => {
    switch (id) {
      case 'pipeline-value': return TrendingUp;
      case 'active-deals': return ArrowUpRight;
      case 'active-work-orders': return CheckCircle;
      default: return Database;
    }
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="h-36 rounded-2xl bg-[#FFFFFF] border border-[#EBE5DC] p-5 shadow-warm-sm animate-pulse flex flex-col justify-between"
          >
            <div className="h-4 bg-[#F5EFE6] rounded w-1/2" />
            <div className="h-8 bg-[#F5EFE6] rounded w-3/4 my-2" />
            <div className="h-4 bg-[#F5EFE6] rounded w-2/3" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {MOCK_KPIN_METRICS.map((kpi) => {
        const IconComponent = getIcon(kpi.id);
        
        // Render tiny SVG sparkline
        const maxVal = Math.max(...kpi.sparkline);
        const minVal = Math.min(...kpi.sparkline);
        const points = kpi.sparkline
          .map((val, index) => {
            const x = (index / (kpi.sparkline.length - 1)) * 100;
            const y = 30 - ((val - minVal) / (maxVal - minVal || 1)) * 24;
            return `${x},${y}`;
          })
          .join(' ');

        return (
          <div
            key={kpi.id}
            className="group relative bg-[#FFFFFF] hover:bg-[#FAF8F5] border border-[#EBE5DC] hover:border-[#DFD3C3] rounded-2xl p-5 shadow-warm-sm hover:shadow-warm-hover transition-all duration-200 transform hover:-translate-y-1 flex flex-col justify-between cursor-pointer"
          >
            {/* Top Row: Category & Icon */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                {kpi.title}
              </span>
              <div className="w-8 h-8 rounded-xl bg-[#F5EFE6] group-hover:bg-[#E8DCCB] text-[#1C1917] flex items-center justify-center transition-colors">
                <IconComponent size={16} />
              </div>
            </div>

            {/* Middle Row: Large Metric & Sparkline */}
            <div className="my-3 flex items-end justify-between gap-2">
              <div>
                <div className="text-2xl lg:text-3xl font-bold text-[#1C1917] tracking-tight font-sans">
                  {kpi.value}
                </div>
              </div>

              {/* Tiny Sparkline SVG */}
              <div className="w-20 h-8 flex-shrink-0">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 100 30">
                  <path
                    d={`M ${points}`}
                    fill="none"
                    stroke="#D9A05B"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="100"
                    cy={30 - ((kpi.sparkline[kpi.sparkline.length - 1] - minVal) / (maxVal - minVal || 1)) * 24}
                    r="3"
                    fill="#1C1917"
                  />
                </svg>
              </div>
            </div>

            {/* Bottom Row: Trend & Subtext */}
            <div className="flex items-center justify-between pt-2 border-t border-[#EBE5DC]/60 text-xs">
              <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 flex items-center gap-1">
                {kpi.trend}
              </span>
              <span className="text-[#78716C] text-[11px] truncate">
                {kpi.subtext}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

import React from 'react';
import {
  MOCK_SECTOR_DATA,
  MOCK_DEAL_FUNNEL,
  MOCK_WORK_ORDER_STATUS,
  MOCK_REVENUE_TREND,
} from '@/lib/mockData';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  CartesianGrid,
} from 'recharts';
import { Layers, PieChart as PieIcon, TrendingUp, Filter } from 'lucide-react';

interface ChartsSectionProps {
  isLoading?: boolean;
}

export const ChartsSection: React.FC<ChartsSectionProps> = ({ isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-80 bg-white border border-[#EBE5DC] rounded-2xl p-5 animate-pulse" />
        ))}
      </div>
    );
  }

  // Custom tooltip formatter with warm styling
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#1C1917] text-[#FAFAF7] text-xs p-3 rounded-xl shadow-warm-lg border border-[#44403C]">
          <p className="font-semibold">{label || payload[0].name}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-[#E8DCCB] mt-1">
              {entry.name}: <span className="font-semibold text-white">{typeof entry.value === 'number' ? `₹${entry.value.toLocaleString()}k` : entry.value}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 mt-6">
      {/* Top Charts Row: Sector Bar & Stage Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Pipeline by Sector */}
        <div className="bg-white border border-[#EBE5DC] rounded-2xl p-5 shadow-warm-sm hover:border-[#DFD3C3] transition-all">
          <div className="flex items-center justify-between pb-4 border-b border-[#EBE5DC]/60 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#F5EFE6] text-[#1C1917] flex items-center justify-center">
                <Layers size={16} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#1C1917]">Pipeline by Sector</h3>
                <p className="text-[11px] text-[#78716C]">Total value in INR (₹ Thousands)</p>
              </div>
            </div>
            <span className="text-xs font-semibold bg-[#F5EFE6] text-[#1C1917] px-2.5 py-1 rounded-lg">
              5 Sectors
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_SECTOR_DATA} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0EAE1" vertical={false} />
                <XAxis 
                  dataKey="sector" 
                  tick={{ fontSize: 11, fill: '#78716C' }} 
                  axisLine={false} 
                  tickLine={false}
                />
                <YAxis 
                  tick={{ fontSize: 11, fill: '#78716C' }} 
                  axisLine={false} 
                  tickLine={false}
                  tickFormatter={(val) => `₹${val}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" name="Pipeline Value" radius={[8, 8, 0, 0]}>
                  {MOCK_SECTOR_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Deal Stage Funnel */}
        <div className="bg-white border border-[#EBE5DC] rounded-2xl p-5 shadow-warm-sm hover:border-[#DFD3C3] transition-all">
          <div className="flex items-center justify-between pb-4 border-b border-[#EBE5DC]/60 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#F5EFE6] text-[#1C1917] flex items-center justify-center">
                <Filter size={16} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#1C1917]">Deal Stage Funnel</h3>
                <p className="text-[11px] text-[#78716C]">Conversion progression across pipeline</p>
              </div>
            </div>
            <span className="text-xs font-semibold bg-[#F5EFE6] text-[#1C1917] px-2.5 py-1 rounded-lg">
              38 Active Deals
            </span>
          </div>

          <div className="h-64 w-full flex flex-col justify-around px-2">
            {MOCK_DEAL_FUNNEL.map((item, idx) => {
              const widthPercentage = Math.max(30, 100 - idx * 15);
              return (
                <div key={item.stage} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium text-[#1C1917]">
                    <span className="truncate max-w-[200px]">{item.stage}</span>
                    <span className="font-semibold">
                      ₹{(item.value / 1000).toFixed(0)}k ({item.count} deals)
                    </span>
                  </div>
                  <div className="h-4 bg-[#F5EFE6] rounded-full overflow-hidden flex items-center p-0.5">
                    <div
                      className="h-full rounded-full transition-all duration-500 flex items-center justify-end pr-2 text-[10px] text-white font-bold"
                      style={{
                        width: `${widthPercentage}%`,
                        backgroundColor: idx === 0 ? '#1C1917' : idx === 1 ? '#8C5724' : idx === 2 ? '#B87A38' : idx === 3 ? '#D9A05B' : '#5F3915'
                      }}
                    >
                      <span className="opacity-90">{item.conversionRate}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Charts Row: Work Order Status (Donut) & Revenue Trend (Line/Area) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart 3: Work Order Status Donut */}
        <div className="bg-white border border-[#EBE5DC] rounded-2xl p-5 shadow-warm-sm hover:border-[#DFD3C3] transition-all lg:col-span-1">
          <div className="flex items-center justify-between pb-4 border-b border-[#EBE5DC]/60 mb-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#F5EFE6] text-[#1C1917] flex items-center justify-center">
                <PieIcon size={16} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#1C1917]">Work Order Breakdown</h3>
                <p className="text-[11px] text-[#78716C]">Execution stage distribution</p>
              </div>
            </div>
          </div>

          <div className="h-56 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={MOCK_WORK_ORDER_STATUS}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="count"
                >
                  {MOCK_WORK_ORDER_STATUS.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="#FFFFFF" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            {/* Donut Center Metric */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold text-[#1C1917]">14</span>
              <span className="text-[10px] text-[#78716C] uppercase font-semibold">Active Orders</span>
            </div>
          </div>

          {/* Legend */}
          <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-[#EBE5DC]/60">
            {MOCK_WORK_ORDER_STATUS.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-[#44403C] text-[11px] truncate">{item.name} ({item.count})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 4: Revenue Trend */}
        <div className="bg-white border border-[#EBE5DC] rounded-2xl p-5 shadow-warm-sm hover:border-[#DFD3C3] transition-all lg:col-span-2">
          <div className="flex items-center justify-between pb-4 border-b border-[#EBE5DC]/60 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#F5EFE6] text-[#1C1917] flex items-center justify-center">
                <TrendingUp size={16} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#1C1917]">Revenue Trajectory & Pipeline</h3>
                <p className="text-[11px] text-[#78716C]">Actual monthly revenues vs target benchmark (₹k)</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1 text-[#1C1917] font-medium">
                <span className="w-3 h-0.5 bg-[#1C1917] inline-block" /> Actual
              </span>
              <span className="flex items-center gap-1 text-[#D9A05B] font-medium">
                <span className="w-3 h-0.5 bg-[#D9A05B] inline-block" /> Target
              </span>
            </div>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_REVENUE_TREND} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="actualGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1C1917" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#1C1917" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="pipelineGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D9A05B" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#D9A05B" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0EAE1" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#78716C' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#78716C' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="actual" name="Actual Revenue" stroke="#1C1917" strokeWidth={2.5} fillOpacity={1} fill="url(#actualGrad)" />
                <Area type="monotone" dataKey="target" name="Target Benchmark" stroke="#D9A05B" strokeWidth={2} strokeDasharray="4 4" fillOpacity={1} fill="url(#pipelineGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

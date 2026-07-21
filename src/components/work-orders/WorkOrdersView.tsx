import React from 'react';
import { MOCK_WORK_ORDERS_LIST, WorkOrder } from '@/lib/mockData';
import { FolderKanban, CheckCircle2, AlertTriangle, Clock, Layers } from 'lucide-react';

export const WorkOrdersView: React.FC = () => {
  const getHealthBadgeStyle = (health: WorkOrder['health']) => {
    switch (health) {
      case 'On Track':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'At Risk':
        return 'bg-amber-50 text-amber-900 border-amber-200';
      default:
        return 'bg-rose-50 text-rose-800 border-rose-200';
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-white border border-[#EBE5DC] rounded-2xl p-6 shadow-warm-sm flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-[#1C1917] tracking-tight flex items-center gap-2">
            <FolderKanban size={18} className="text-[#8C5724]" />
            Work Orders Board (monday.com Sync)
          </h2>
          <p className="text-xs text-[#78716C] mt-0.5">
            Active client delivery projects, completion percentages, and milestone budgets.
          </p>
        </div>

        <span className="text-xs font-semibold bg-[#F5EFE6] text-[#1C1917] px-3 py-1.5 rounded-xl border border-[#E8DCCB]">
          14 Total Active Work Orders
        </span>
      </div>

      {/* Grid of Work Order Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_WORK_ORDERS_LIST.map((wo) => (
          <div
            key={wo.id}
            className="bg-white border border-[#EBE5DC] hover:border-[#DFD3C3] rounded-2xl p-6 shadow-warm-sm hover:shadow-warm-hover transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              {/* Status Header */}
              <div className="flex items-center justify-between pb-3 border-b border-[#EBE5DC]/60 mb-3">
                <span className="text-xs font-bold text-[#1C1917] bg-[#F5EFE6] px-2.5 py-1 rounded-md">
                  {wo.status}
                </span>
                <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-md border flex items-center gap-1 ${getHealthBadgeStyle(wo.health)}`}>
                  {wo.health === 'On Track' ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}
                  {wo.health}
                </span>
              </div>

              {/* Title & Client */}
              <h3 className="text-sm font-bold text-[#1C1917] mb-1">
                {wo.title}
              </h3>
              <p className="text-xs text-[#78716C]">
                Client: <strong className="text-[#1C1917]">{wo.client}</strong>
              </p>

              {/* Completion Progress Bar */}
              <div className="mt-4 space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-[#78716C] font-medium">Completion Progress</span>
                  <span className="font-bold text-[#1C1917]">{wo.completion}%</span>
                </div>
                <div className="h-2 bg-[#F5EFE6] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${wo.completion}%`,
                      backgroundColor: wo.completion === 100 ? '#10B981' : '#D9A05B'
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Bottom Footer Info */}
            <div className="mt-5 pt-3 border-t border-[#EBE5DC]/60 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <img src={wo.leadAvatar} alt={wo.lead} className="w-6 h-6 rounded-full object-cover border border-[#E8DCCB]" />
                <span className="text-[11px] font-medium text-[#44403C]">Lead: {wo.lead}</span>
              </div>

              <div className="text-right">
                <span className="font-bold text-[#1C1917] block">₹{wo.budget.toLocaleString()}</span>
                <span className="text-[10px] text-[#78716C] block">Due {wo.dueDate}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

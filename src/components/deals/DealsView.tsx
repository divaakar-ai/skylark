import React, { useState } from 'react';
import { MOCK_DEALS_LIST, Deal } from '@/lib/mockData';
import { Briefcase, Search, Filter, ExternalLink, ArrowUpDown } from 'lucide-react';

export const DealsView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [stageFilter, setStageFilter] = useState<string>('all');

  const filteredDeals = MOCK_DEALS_LIST.filter((deal) => {
    const matchesSearch =
      deal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      deal.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      deal.sector.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStage = stageFilter === 'all' || deal.stage === stageFilter;
    return matchesSearch && matchesStage;
  });

  const getStageBadgeStyle = (stage: Deal['stage']) => {
    switch (stage) {
      case 'Closed Won':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'Contract Negotiation':
        return 'bg-amber-50 text-amber-900 border-amber-200';
      case 'Proposal Sent':
        return 'bg-[#F5EFE6] text-[#1C1917] border-[#E8DCCB]';
      case 'Discovery & Demo':
        return 'bg-blue-50 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-50 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner & Control Row */}
      <div className="bg-white border border-[#EBE5DC] rounded-2xl p-6 shadow-warm-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-[#1C1917] tracking-tight flex items-center gap-2">
            <Briefcase size={18} className="text-[#8C5724]" />
            Deals Board (monday.com Sync)
          </h2>
          <p className="text-xs text-[#78716C] mt-0.5">
            Active pipeline items categorized by probability weight and execution stage.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search Input */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#FAF9F6] border border-[#EBE5DC] text-xs">
            <Search size={14} className="text-[#78716C]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search deals or clients..."
              className="bg-transparent outline-none text-[#1C1917] placeholder-[#A8A29E] w-40"
            />
          </div>

          {/* Stage Dropdown */}
          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-[#FAF9F6] border border-[#EBE5DC] text-xs font-medium text-[#1C1917] outline-none"
          >
            <option value="all">All Stages</option>
            <option value="Contract Negotiation">Contract Negotiation</option>
            <option value="Proposal Sent">Proposal Sent</option>
            <option value="Discovery & Demo">Discovery & Demo</option>
            <option value="Closed Won">Closed Won</option>
          </select>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white border border-[#EBE5DC] rounded-2xl shadow-warm-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#FAF9F6] text-[#1C1917] font-semibold border-b border-[#EBE5DC]">
            <tr>
              <th className="p-4">Deal Name</th>
              <th className="p-4">Client & Sector</th>
              <th className="p-4">Pipeline Value</th>
              <th className="p-4">Stage</th>
              <th className="p-4">Probability</th>
              <th className="p-4">Owner</th>
              <th className="p-4 text-right">monday.com</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EBE5DC] text-[#44403C]">
            {filteredDeals.map((deal) => (
              <tr key={deal.id} className="hover:bg-[#FAF8F5] transition-colors">
                <td className="p-4 font-semibold text-[#1C1917]">
                  {deal.name}
                  <span className="block text-[10px] text-[#78716C] font-normal mt-0.5">
                    Expected Close: {deal.expectedClose}
                  </span>
                </td>
                <td className="p-4">
                  <span className="font-medium text-[#1C1917] block">{deal.client}</span>
                  <span className="text-[10px] text-[#78716C] bg-[#F5EFE6] px-1.5 py-0.5 rounded font-mono">
                    {deal.sector}
                  </span>
                </td>
                <td className="p-4 font-bold text-[#1C1917] text-sm">
                  ₹{deal.value.toLocaleString()}
                </td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border inline-block ${getStageBadgeStyle(deal.stage)}`}>
                    {deal.stage}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-[#F5EFE6] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#1C1917] h-full rounded-full" style={{ width: `${deal.probability}%` }} />
                    </div>
                    <span className="font-semibold text-[11px] text-[#1C1917]">{deal.probability}%</span>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <img src={deal.ownerAvatar} alt={deal.owner} className="w-6 h-6 rounded-full object-cover border border-[#E8DCCB]" />
                    <span className="text-xs font-medium text-[#1C1917]">{deal.owner}</span>
                  </div>
                </td>
                <td className="p-4 text-right">
                  <span className="text-[11px] font-mono text-[#78716C] bg-[#FAF9F6] border border-[#EBE5DC] px-2 py-0.5 rounded hover:text-[#1C1917] cursor-pointer inline-flex items-center gap-1">
                    {deal.mondayItemId} <ExternalLink size={10} />
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

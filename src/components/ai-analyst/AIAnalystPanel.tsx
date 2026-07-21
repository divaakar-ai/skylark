import React, { useState } from 'react';
import {
  MOCK_INITIAL_AI_MESSAGES,
  MOCK_FOUNDER_QUESTIONS,
  AIMessage
} from '@/lib/mockData';
import {
  Send,
  Paperclip,
  Sparkles,
  FileCheck,
  ShieldAlert,
  Database,
  CheckCircle2,
  Bot,
  User,
  ArrowRight,
  TrendingUp
} from 'lucide-react';

interface AIAnalystPanelProps {
  onGenerateLeadershipUpdate: () => void;
  initialQuestion?: string;
}

export const AIAnalystPanel: React.FC<AIAnalystPanelProps> = ({
  onGenerateLeadershipUpdate,
  initialQuestion = ''
}) => {
  const [messages, setMessages] = useState<AIMessage[]>(MOCK_INITIAL_AI_MESSAGES);
  const [inputQuery, setInputQuery] = useState(initialQuestion);
  const [isThinking, setIsThinking] = useState(false);
  const [contextAttached, setContextAttached] = useState(true);

  const handleSend = (queryToSend?: string) => {
    const text = queryToSend || inputQuery;
    if (!text.trim()) return;

    const userMsg: AIMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsThinking(true);

    // Simulate intelligent AI executive response synthesis
    setTimeout(() => {
      let aiResponse: AIMessage;

      if (text.toLowerCase().includes('revenue') || text.toLowerCase().includes('forecast')) {
        aiResponse = {
          id: `ai-${Date.now()}`,
          sender: 'assistant',
          text: 'Executive Breakdown: Q3 Revenue Projections & Pipeline Conversion',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          sources: ['Deals Board (monday.com)', 'Work Orders Board'],
          confidenceScore: 97.8,
          keyTakeaways: [
            'Target Benchmark: $1.40M for Q3 | Current Probability Weighted Forecast: $1.42M (+1.4% above target).',
            'Primary Engine: Enterprise SaaS and AI Infrastructure sectors account for 63.6% of projected monthly revenue.',
            'Milestone Billing: $380k queued for release upon completion of QA testing on 2 key Work Orders.',
            'Recommendation: Focus partner engineering resources on Apex Health integration to lock in Q3 delivery.'
          ]
        };
      } else if (text.toLowerCase().includes('hygiene') || text.toLowerCase().includes('data')) {
        aiResponse = {
          id: `ai-${Date.now()}`,
          sender: 'assistant',
          text: 'Data Quality & Board Hygiene Audit Report:',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          sources: ['Deals Board', 'Work Orders Board', 'Schema Audit Log'],
          confidenceScore: 99.1,
          dataWarning: '1 Duplicate record detected for FinEdge Global ($450k vs $220k)',
          keyTakeaways: [
            'Overall Data Completeness Score: 94.2% across 412 audited records.',
            '3 deals in Negotiation phase missing target close dates.',
            'Auto-reconciliation ready for 2 schema mismatch issues.'
          ]
        };
      } else {
        aiResponse = {
          id: `ai-${Date.now()}`,
          sender: 'assistant',
          text: `Executive Summary regarding: "${text}"`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          sources: ['Deals Board (monday.com)', 'Work Orders Board'],
          confidenceScore: 98.4,
          dataWarning: '1 deal missing expected close date in monday.com (Apex Health)',
          keyTakeaways: [
            'Total Pipeline Value remains strong at $4,825,000 across 38 active deals.',
            'Average Deal Cycle Duration: 34 days (down from 41 days in Q2).',
            'Recommended Strategic Focus: Expedite contract security addendums to mitigate bottleneck in legal review.'
          ]
        };
      }

      setMessages((prev) => [...prev, aiResponse]);
      setIsThinking(false);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-7rem)] bg-white border border-[#EBE5DC] rounded-2xl shadow-warm-sm overflow-hidden">
      {/* Panel Top Header */}
      <div className="p-4 px-6 border-b border-[#EBE5DC] bg-[#FAF9F6] flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#1C1917] text-[#FAFAF7] flex items-center justify-center shadow-warm-sm">
            <Bot size={18} className="text-[#D9A05B]" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-[#1C1917] tracking-tight flex items-center gap-2">
              Div agent AI Analyst
              <span className="text-[10px] font-semibold bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-200">
                Active Context Connected
              </span>
            </h2>
            <p className="text-xs text-[#78716C]">
              Query your monday.com Deals & Work Orders boards with founder-level executive summaries.
            </p>
          </div>
        </div>

        {/* Action Button: Generate Leadership Update */}
        <button
          onClick={onGenerateLeadershipUpdate}
          className="text-xs font-semibold text-[#FAFAF7] bg-[#1C1917] hover:bg-[#332F2C] px-3.5 py-2 rounded-xl transition-all shadow-warm-sm flex items-center gap-2"
        >
          <FileCheck size={15} className="text-[#D9A05B]" />
          Generate Leadership Update
        </button>
      </div>

      {/* Preset Founder Questions Pills */}
      <div className="px-6 py-3 bg-[#FAF8F5] border-b border-[#EBE5DC] flex items-center gap-2 overflow-x-auto scrollbar-none flex-shrink-0">
        <span className="text-xs font-semibold text-[#78716C] whitespace-nowrap flex items-center gap-1">
          <Sparkles size={12} className="text-[#D9A05B]" /> Suggested:
        </span>
        {MOCK_FOUNDER_QUESTIONS.map((q, i) => (
          <button
            key={i}
            onClick={() => handleSend(q)}
            className="text-xs text-[#44403C] hover:text-[#1C1917] bg-white hover:bg-[#F5EFE6] px-3 py-1 rounded-full border border-[#EBE5DC] whitespace-nowrap transition-colors shadow-warm-sm"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Main Conversation Messages Scroll Area */}
      <div className="flex-1 p-6 overflow-y-auto space-y-6">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 max-w-3xl ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
          >
            {/* Avatar */}
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-bold ${
              msg.sender === 'user'
                ? 'bg-[#E8DCCB] text-[#1C1917] border border-[#DFD3C3]'
                : 'bg-[#1C1917] text-[#FAFAF7] shadow-warm-sm'
            }`}>
              {msg.sender === 'user' ? <User size={15} /> : <Bot size={15} className="text-[#D9A05B]" />}
            </div>

            {/* Bubble */}
            <div className={`space-y-3 flex-1 ${msg.sender === 'user' ? 'text-right' : ''}`}>
              <div className={`inline-block text-left p-4 rounded-2xl ${
                msg.sender === 'user'
                  ? 'bg-[#1C1917] text-[#FAFAF7] rounded-tr-none shadow-warm-sm'
                  : 'bg-[#FAF9F6] border border-[#EBE5DC] text-[#1C1917] rounded-tl-none shadow-warm-sm'
              }`}>
                {/* Header info for assistant messages */}
                {msg.sender === 'assistant' && (
                  <div className="flex items-center justify-between gap-4 pb-2.5 mb-2.5 border-b border-[#EBE5DC]">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C5724]">
                        Executive Briefing
                      </span>
                    </div>
                    {msg.confidenceScore && (
                      <span className="text-[10px] font-medium bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                        <CheckCircle2 size={11} />
                        {msg.confidenceScore}% Confidence
                      </span>
                    )}
                  </div>
                )}

                {/* Main Heading/Text */}
                <p className={`text-xs ${msg.sender === 'user' ? 'font-medium text-white' : 'font-semibold text-[#1C1917]'}`}>
                  {msg.text}
                </p>

                {/* Structured Key Takeaways */}
                {msg.keyTakeaways && (
                  <ul className="mt-3 space-y-2">
                    {msg.keyTakeaways.map((takeaway, idx) => (
                      <li key={idx} className="text-xs text-[#44403C] flex items-start gap-2 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D9A05B] mt-1.5 flex-shrink-0" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Data Warning Callout */}
                {msg.dataWarning && (
                  <div className="mt-3 p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2">
                    <ShieldAlert size={14} className="text-amber-600 flex-shrink-0" />
                    <span><strong>Hygiene Notice:</strong> {msg.dataWarning}</span>
                  </div>
                )}

                {/* Sources Badges */}
                {msg.sources && (
                  <div className="mt-3 pt-2.5 border-t border-[#EBE5DC] flex items-center gap-2 flex-wrap text-[11px]">
                    <span className="text-[#78716C] font-medium flex items-center gap-1">
                      <Database size={11} /> Sources:
                    </span>
                    {msg.sources.map((src, i) => (
                      <span key={i} className="bg-[#E8DCCB]/60 text-[#1C1917] px-2 py-0.5 rounded font-mono text-[10px]">
                        {src}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <span className="text-[10px] text-[#A8A29E] block px-1">
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}

        {/* Thinking Indicator */}
        {isThinking && (
          <div className="flex gap-3 max-w-xl">
            <div className="w-8 h-8 rounded-xl bg-[#1C1917] text-[#FAFAF7] flex items-center justify-center flex-shrink-0 text-xs">
              <Bot size={15} className="text-[#D9A05B] animate-spin" />
            </div>
            <div className="bg-[#FAF9F6] border border-[#EBE5DC] p-3 rounded-2xl rounded-tl-none text-xs text-[#78716C] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D9A05B] animate-ping" />
              Synthesizing board metrics and calculating executive risk vector...
            </div>
          </div>
        )}
      </div>

      {/* Input Box Area */}
      <div className="p-4 bg-white border-t border-[#EBE5DC] flex-shrink-0">
        <div className="bg-[#FAF9F6] border border-[#EBE5DC] focus-within:border-[#1C1917] focus-within:ring-1 focus-within:ring-[#1C1917] rounded-2xl p-2 transition-all shadow-warm-sm">
          <textarea
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask anything about revenue, pipeline, sectors, or projects..."
            rows={2}
            className="w-full bg-transparent text-xs text-[#1C1917] placeholder-[#A8A29E] outline-none px-2 resize-none font-sans"
          />

          <div className="flex items-center justify-between pt-2 border-t border-[#EBE5DC]/70">
            {/* Left Context Attach Trigger */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setContextAttached(!contextAttached)}
                className={`text-xs px-2.5 py-1 rounded-lg border transition-colors flex items-center gap-1.5 ${
                  contextAttached
                    ? 'bg-[#E8DCCB] text-[#1C1917] border-[#DFD3C3] font-semibold'
                    : 'bg-white text-[#78716C] border-[#EBE5DC] hover:text-[#1C1917]'
                }`}
                title="Toggle attached monday.com boards context"
              >
                <Paperclip size={13} />
                {contextAttached ? '2 Boards Attached' : 'Attach Context'}
              </button>
            </div>

            {/* Right Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={onGenerateLeadershipUpdate}
                className="text-xs font-medium text-[#44403C] hover:text-[#1C1917] hover:bg-[#F5EFE6] px-3 py-1.5 rounded-xl transition-colors hidden sm:block"
              >
                Generate Leadership Update
              </button>

              <button
                onClick={() => handleSend()}
                disabled={!inputQuery.trim() || isThinking}
                className="w-8 h-8 rounded-xl bg-[#1C1917] hover:bg-[#332F2C] disabled:opacity-40 text-white flex items-center justify-center transition-all shadow-warm-sm"
                title="Send query"
              >
                <Send size={14} className="text-[#D9A05B]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

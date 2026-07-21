export interface KPICardData {
  id: string;
  title: string;
  value: string;
  subtext: string;
  trend: string;
  isPositive: boolean;
  sparkline: number[];
  category: string;
}

export interface SectorData {
  sector: string;
  value: number; // in INR thousands
  dealsCount: number;
  growth: string;
  color: string;
}

export interface DealStageData {
  stage: string;
  value: number;
  count: number;
  conversionRate: string;
}

export interface WorkOrderStatusData {
  name: string;
  value: number;
  count: number;
  color: string;
}

export interface RevenueTrendData {
  month: string;
  actual: number;
  target: number;
  pipeline: number;
}

export interface ExecutiveInsightItem {
  id: string;
  type: 'opportunity' | 'risk' | 'recommendation';
  title: string;
  description: string;
  impact: string;
  sectorBadge?: string;
}

export interface AIMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  sources?: string[];
  confidenceScore?: number;
  dataWarning?: string;
  keyTakeaways?: string[];
}

export interface Deal {
  id: string;
  name: string;
  client: string;
  sector: string;
  value: number;
  stage: 'Lead Qualification' | 'Discovery & Demo' | 'Proposal Sent' | 'Contract Negotiation' | 'Closed Won';
  probability: number;
  owner: string;
  ownerAvatar: string;
  expectedClose: string;
  mondayItemId: string;
}

export interface WorkOrder {
  id: string;
  title: string;
  client: string;
  status: 'In Discovery' | 'Architecture Design' | 'In Build' | 'QA & Validation' | 'Deployed';
  health: 'On Track' | 'At Risk' | 'Delayed';
  budget: number;
  completion: number; // 0-100
  dueDate: string;
  lead: string;
  leadAvatar: string;
}

export interface DataQualityIssue {
  id: string;
  board: string;
  issueType: 'Missing Value' | 'Duplicate Record' | 'Invalid Date' | 'Schema Mismatch';
  field: string;
  affectedCount: number;
  severity: 'low' | 'medium' | 'high';
  description: string;
  autoFixable: boolean;
}

export const MOCK_KPIN_METRICS: KPICardData[] = [
  {
    id: 'pipeline-value',
    title: 'Total Pipeline Value',
    value: '₹4,825,000',
    subtext: 'vs ₹4.2M last month',
    trend: '+14.8%',
    isPositive: true,
    sparkline: [3.8, 4.0, 4.1, 4.3, 4.5, 4.6, 4.825],
    category: 'Deals Board'
  },
  {
    id: 'active-deals',
    title: 'Active Deals',
    value: '38 Deals',
    subtext: '12 in late negotiation',
    trend: '+5 deals',
    isPositive: true,
    sparkline: [28, 30, 31, 33, 34, 36, 38],
    category: 'Deals Board'
  },
  {
    id: 'active-work-orders',
    title: 'Active Work Orders',
    value: '14 Projects',
    subtext: '85% delivery health',
    trend: '94% on-time',
    isPositive: true,
    sparkline: [10, 11, 12, 12, 13, 14, 14],
    category: 'Work Orders'
  },
  {
    id: 'expected-revenue',
    title: 'Expected Revenue (Q3)',
    value: '₹1,420,000',
    subtext: 'Weighted probability adjusted',
    trend: '+8.2%',
    isPositive: true,
    sparkline: [1.1, 1.15, 1.2, 1.28, 1.35, 1.38, 1.42],
    category: 'Forecast'
  }
];

export const MOCK_SECTOR_DATA: SectorData[] = [
  { sector: 'Enterprise SaaS', value: 1650, dealsCount: 12, growth: '+22%', color: '#D9A05B' },
  { sector: 'AI Infrastructure', value: 1420, dealsCount: 9, growth: '+45%', color: '#8C5724' },
  { sector: 'Fintech Solutions', value: 950, dealsCount: 8, growth: '+12%', color: '#B87A38' },
  { sector: 'Healthtech & Bio', value: 520, dealsCount: 6, growth: '+5%', color: '#A8A29E' },
  { sector: 'Logistics & Supply', value: 285, dealsCount: 3, growth: '-3%', color: '#D4C5B3' },
];

export const MOCK_DEAL_FUNNEL: DealStageData[] = [
  { stage: 'Lead Qualification', value: 1450000, count: 14, conversionRate: '100%' },
  { stage: 'Discovery & Demo', value: 1200000, count: 11, conversionRate: '78.5%' },
  { stage: 'Proposal Sent', value: 980000, count: 7, conversionRate: '63.6%' },
  { stage: 'Contract Negotiation', value: 720000, count: 4, conversionRate: '57.1%' },
  { stage: 'Closed Won (Q3)', value: 475000, count: 2, conversionRate: '50.0%' },
];

export const MOCK_WORK_ORDER_STATUS: WorkOrderStatusData[] = [
  { name: 'In Build', value: 6, count: 6, color: '#D9A05B' },
  { name: 'QA & Validation', value: 4, count: 4, color: '#B87A38' },
  { name: 'Deployed', value: 3, count: 3, color: '#8C5724' },
  { name: 'In Discovery', value: 1, count: 1, color: '#E8DCCB' },
];

export const MOCK_REVENUE_TREND: RevenueTrendData[] = [
  { month: 'Jan', actual: 280, target: 250, pipeline: 410 },
  { month: 'Feb', actual: 310, target: 300, pipeline: 490 },
  { month: 'Mar', actual: 340, target: 320, pipeline: 580 },
  { month: 'Apr', actual: 390, target: 350, pipeline: 670 },
  { month: 'May', actual: 430, target: 400, pipeline: 750 },
  { month: 'Jun', actual: 480, target: 450, pipeline: 880 },
  { month: 'Jul', actual: 520, target: 500, pipeline: 950 },
  { month: 'Aug', actual: 0, target: 550, pipeline: 1100 },
  { month: 'Sep', actual: 0, target: 600, pipeline: 1250 },
];

export const MOCK_EXECUTIVE_INSIGHTS: ExecutiveInsightItem[] = [
  {
    id: 'insight-1',
    type: 'opportunity',
    title: 'AI Infrastructure sector showing +45% QoQ acceleration',
    description: 'Enterprise demand for specialized AI workflows has expanded total addressable pipeline by ₹450k. Closing rates in this cohort are 14% higher than historical SaaS baselines.',
    impact: '+₹450K Potential',
    sectorBadge: 'AI Infra'
  },
  {
    id: 'insight-2',
    type: 'risk',
    title: '2 Enterprise Deals delayed in Legal Security Review',
    description: 'Apex Health (₹340k) and Vortex Systems (₹210k) have exceeded typical 14-day negotiation window due to custom SOC2 Type II compliance addendums.',
    impact: '₹550K At Risk',
    sectorBadge: 'Healthtech'
  },
  {
    id: 'insight-3',
    type: 'recommendation',
    title: 'Shift engineering capacity to high-value QA Work Orders',
    description: 'Deploying senior architects to the 4 QA stage work orders will unblock ₹380k in milestone billing planned for late July.',
    impact: 'Milestone Cashflow',
    sectorBadge: 'Work Orders'
  }
];

export const MOCK_INITIAL_AI_MESSAGES: AIMessage[] = [
  {
    id: 'msg-1',
    sender: 'user',
    text: 'What is our net weighted pipeline for Q3, and which deals carry the highest closure risk?',
    timestamp: '1:42 PM'
  },
  {
    id: 'msg-2',
    sender: 'assistant',
    text: 'Executive Summary for Q3 Pipeline Risk Assessment:',
    timestamp: '1:42 PM',
    sources: ['Deals Board (monday.com)', 'Work Orders Board'],
    confidenceScore: 98.4,
    dataWarning: '1 deal missing expected close date in monday.com (Apex Health)',
    keyTakeaways: [
      'Net Weighted Pipeline for Q3 stands at ₹1,420,000 across 38 active deals.',
      'Highest Risk Deal: Apex Health (₹340,000) – bottlenecked in legal review for 18 days.',
      'Secondary Risk Deal: CloudMatrix (₹180,000) – waiting on key executive sponsor sign-off.',
      'Recommended Action: Expedite standard SOC2 compliance package to Apex Legal counsel.'
    ]
  }
];

export const MOCK_FOUNDER_QUESTIONS = [
  "What is our revenue forecast for Q3 vs targets?",
  "Which industry sector yields the highest average deal value?",
  "Are any work orders currently behind schedule?",
  "Show me the data hygiene score for monday.com boards",
  "Summarize key pipeline risks for our next board meeting"
];

export const MOCK_DEALS_LIST: Deal[] = [
  {
    id: 'deal-101',
    name: 'Enterprise AI Core Integration',
    client: 'Vortex Corp',
    sector: 'AI Infrastructure',
    value: 320000,
    stage: 'Contract Negotiation',
    probability: 85,
    owner: 'Sarah Jenkins',
    ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    expectedClose: '2026-07-30',
    mondayItemId: 'MON-88421'
  },
  {
    id: 'deal-102',
    name: 'HIPAA Compliant Analytics Engine',
    client: 'Apex Health Systems',
    sector: 'Healthtech & Bio',
    value: 340000,
    stage: 'Contract Negotiation',
    probability: 70,
    owner: 'Marcus Vance',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    expectedClose: '2026-08-05',
    mondayItemId: 'MON-88422'
  },
  {
    id: 'deal-103',
    name: 'Global Supply Chain Optimizer',
    client: 'LogiFlow Logistics',
    sector: 'Logistics & Supply',
    value: 185000,
    stage: 'Proposal Sent',
    probability: 60,
    owner: 'Elena Rostova',
    ownerAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
    expectedClose: '2026-08-15',
    mondayItemId: 'MON-88423'
  },
  {
    id: 'deal-104',
    name: 'Automated Treasury Suite',
    client: 'FinEdge Global',
    sector: 'Fintech Solutions',
    value: 450000,
    stage: 'Discovery & Demo',
    probability: 50,
    owner: 'Sarah Jenkins',
    ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    expectedClose: '2026-09-01',
    mondayItemId: 'MON-88424'
  },
  {
    id: 'deal-105',
    name: 'Cloud Infrastructure Modernization',
    client: 'Aether Cloud Platform',
    sector: 'Enterprise SaaS',
    value: 290000,
    stage: 'Closed Won',
    probability: 100,
    owner: 'David Kalu',
    ownerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    expectedClose: '2026-07-12',
    mondayItemId: 'MON-88425'
  }
];

export const MOCK_WORK_ORDERS_LIST: WorkOrder[] = [
  {
    id: 'wo-201',
    title: 'Custom LLM Agent Pipelines',
    client: 'Vortex Corp',
    status: 'In Build',
    health: 'On Track',
    budget: 120000,
    completion: 65,
    dueDate: '2026-08-10',
    lead: 'Alex Rivers',
    leadAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'wo-202',
    title: 'Real-time Payment Gateway Module',
    client: 'FinEdge Global',
    status: 'QA & Validation',
    health: 'On Track',
    budget: 95000,
    completion: 90,
    dueDate: '2026-07-28',
    lead: 'Priya Patel',
    leadAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'wo-203',
    title: 'EHR Data Ingestion Pipeline',
    client: 'Apex Health Systems',
    status: 'In Discovery',
    health: 'At Risk',
    budget: 150000,
    completion: 20,
    dueDate: '2026-09-15',
    lead: 'Marcus Vance',
    leadAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'wo-204',
    title: 'Inventory Forecasting Microservices',
    client: 'LogiFlow Logistics',
    status: 'Deployed',
    health: 'On Track',
    budget: 80000,
    completion: 100,
    dueDate: '2026-07-05',
    lead: 'Elena Rostova',
    leadAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150'
  }
];

export const MOCK_DATA_HYGIENE_ISSUES: DataQualityIssue[] = [
  {
    id: 'issue-1',
    board: 'Deals Board (monday.com)',
    issueType: 'Missing Value',
    field: 'Expected Close Date',
    affectedCount: 3,
    severity: 'medium',
    description: '3 high-value deals in negotiation lack close dates, causing forecast distortion.',
    autoFixable: false
  },
  {
    id: 'issue-2',
    board: 'Deals Board (monday.com)',
    issueType: 'Duplicate Record',
    field: 'Client Domain (FinEdge)',
    affectedCount: 1,
    severity: 'high',
    description: 'Duplicate deal item detected for FinEdge Global (₹450k and ₹220k entry).',
    autoFixable: true
  },
  {
    id: 'issue-3',
    board: 'Work Orders Board',
    issueType: 'Schema Mismatch',
    field: 'Resource Lead Assignee',
    affectedCount: 2,
    severity: 'low',
    description: 'Assignee emails out of sync with workspace user directory.',
    autoFixable: true
  }
];

export const MOCK_DATA_COMPLETENESS_SCORE = {
  overallScore: 94.2,
  dealsScore: 92.8,
  workOrdersScore: 96.5,
  contactsScore: 93.3,
  lastAudit: '2026-07-21 13:45 UTC',
  totalRecordsAudited: 412
};

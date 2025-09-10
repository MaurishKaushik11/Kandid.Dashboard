export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  campaign: string;
  status: 'pending' | 'contacted' | 'responded' | 'converted';
  lastContact: string;
  phone?: string;
  notes?: string;
  createdAt: string;
}

export interface Campaign {
  id: string;
  name: string;
  status: 'draft' | 'active' | 'paused' | 'completed';
  totalLeads: number;
  successfulLeads: number;
  responseRate: number;
  createdAt: string;
  description?: string;
}

export const mockLeads: Lead[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah@techcorp.com',
    company: 'TechCorp Inc.',
    campaign: 'Q4 Enterprise Outreach',
    status: 'converted',
    lastContact: '2024-01-15',
    phone: '+1 (555) 123-4567',
    notes: 'Very interested in enterprise package. Follow up next week.',
    createdAt: '2024-01-01'
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael@innovate.io',
    company: 'Innovate Solutions',
    campaign: 'SaaS Startup Campaign',
    status: 'responded',
    lastContact: '2024-01-14',
    phone: '+1 (555) 234-5678',
    notes: 'Requested demo scheduled for next Tuesday.',
    createdAt: '2024-01-02'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily@dataflow.com',
    company: 'DataFlow Analytics',
    campaign: 'Data Analytics Outreach',
    status: 'contacted',
    lastContact: '2024-01-13',
    phone: '+1 (555) 345-6789',
    notes: 'Initial outreach sent, waiting for response.',
    createdAt: '2024-01-03'
  },
  {
    id: '4',
    name: 'David Thompson',
    email: 'david@cloudtech.net',
    company: 'CloudTech Systems',
    campaign: 'Cloud Migration Campaign',
    status: 'pending',
    lastContact: '2024-01-12',
    phone: '+1 (555) 456-7890',
    notes: 'Lead from webinar, needs qualification call.',
    createdAt: '2024-01-04'
  },
  {
    id: '5',
    name: 'Lisa Wang',
    email: 'lisa@fintech.co',
    company: 'FinTech Solutions',
    campaign: 'Financial Services Outreach',
    status: 'responded',
    lastContact: '2024-01-11',
    phone: '+1 (555) 567-8901',
    notes: 'Interested in compliance features. Sent pricing info.',
    createdAt: '2024-01-05'
  },
  {
    id: '6',
    name: 'James Miller',
    email: 'james@retailpro.com',
    company: 'RetailPro Enterprise',
    campaign: 'Retail Automation Campaign',
    status: 'converted',
    lastContact: '2024-01-10',
    phone: '+1 (555) 678-9012',
    notes: 'Signed annual contract. Onboarding next week.',
    createdAt: '2024-01-06'
  },
  {
    id: '7',
    name: 'Jessica Davis',
    email: 'jessica@healthtech.org',
    company: 'HealthTech Innovations',
    campaign: 'Healthcare IT Campaign',
    status: 'contacted',
    lastContact: '2024-01-09',
    phone: '+1 (555) 789-0123',
    notes: 'Initial contact made, following up on compliance questions.',
    createdAt: '2024-01-07'
  },
  {
    id: '8',
    name: 'Robert Brown',
    email: 'robert@manufacturing.net',
    company: 'Manufacturing Plus',
    campaign: 'Industrial Automation',
    status: 'pending',
    lastContact: '2024-01-08',
    phone: '+1 (555) 890-1234',
    notes: 'Prospect from trade show, need to schedule discovery call.',
    createdAt: '2024-01-08'
  }
];

export const mockCampaigns: Campaign[] = [
  {
    id: '1',
    name: 'Q4 Enterprise Outreach',
    status: 'active',
    totalLeads: 150,
    successfulLeads: 23,
    responseRate: 34.2,
    createdAt: '2024-01-01',
    description: 'Targeting large enterprise clients for end-of-year budget allocations.'
  },
  {
    id: '2',
    name: 'SaaS Startup Campaign',
    status: 'active',
    totalLeads: 89,
    successfulLeads: 12,
    responseRate: 28.1,
    createdAt: '2024-01-05',
    description: 'Focused outreach to emerging SaaS companies looking for growth solutions.'
  },
  {
    id: '3',
    name: 'Data Analytics Outreach',
    status: 'paused',
    totalLeads: 67,
    successfulLeads: 8,
    responseRate: 19.4,
    createdAt: '2023-12-15',
    description: 'Targeting data-driven companies needing advanced analytics capabilities.'
  },
  {
    id: '4',
    name: 'Cloud Migration Campaign',
    status: 'completed',
    totalLeads: 124,
    successfulLeads: 31,
    responseRate: 42.7,
    createdAt: '2023-11-01',
    description: 'Helping businesses transition to cloud infrastructure.'
  },
  {
    id: '5',
    name: 'Financial Services Outreach',
    status: 'draft',
    totalLeads: 0,
    successfulLeads: 0,
    responseRate: 0,
    createdAt: '2024-01-10',
    description: 'Upcoming campaign targeting financial institutions and fintech companies.'
  }
];
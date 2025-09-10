import { useQuery } from '@tanstack/react-query';
import { mockLeads, mockCampaigns } from '@/data/mockData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { 
  Users, 
  Target, 
  TrendingUp, 
  Calendar,
  ArrowUpRight,
  Activity,
  UserCheck,
  MessageSquare
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { data: leads = [] } = useQuery({
    queryKey: ['leads'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockLeads;
    },
  });

  const { data: campaigns = [] } = useQuery({
    queryKey: ['campaigns'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 600));
      return mockCampaigns;
    },
  });

  // Calculate dashboard stats
  const stats = {
    totalLeads: leads.length,
    convertedLeads: leads.filter(l => l.status === 'converted').length,
    activeCampaigns: campaigns.filter(c => c.status === 'active').length,
    responseRate: leads.length > 0 
      ? Math.round(((leads.filter(l => l.status === 'responded' || l.status === 'converted').length / leads.length) * 100))
      : 0,
  };

  // Recent leads (last 5)
  const recentLeads = leads
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  // Active campaigns
  const activeCampaigns = campaigns.filter(c => c.status === 'active').slice(0, 3);

  const statusConfig = {
    pending: { label: 'Pending', class: 'status-pending' },
    contacted: { label: 'Contacted', class: 'status-contacted' },
    responded: { label: 'Responded', class: 'status-responded' },
    converted: { label: 'Converted', class: 'status-converted' },
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's an overview of your lead management performance.
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalLeads}</div>
            <p className="text-xs text-muted-foreground">
              +12% from last month
            </p>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversions</CardTitle>
            <UserCheck className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{stats.convertedLeads}</div>
            <p className="text-xs text-muted-foreground">
              +8% conversion rate
            </p>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Campaigns</CardTitle>
            <Target className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{stats.activeCampaigns}</div>
            <p className="text-xs text-muted-foreground">
              2 launching this week
            </p>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Rate</CardTitle>
            <Activity className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.responseRate}%</div>
            <p className="text-xs text-muted-foreground">
              Above industry average
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Leads */}
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Leads</CardTitle>
              <CardDescription>
                Latest leads from your campaigns
              </CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/leads">
                View all <ArrowUpRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentLeads.map((lead) => (
                <div key={lead.id} className="flex items-center justify-between p-3 rounded-lg bg-card-header">
                  <div className="space-y-1">
                    <p className="font-medium text-sm">{lead.name}</p>
                    <p className="text-xs text-muted-foreground">{lead.company}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={statusConfig[lead.status].class + ' text-xs'}>
                      {statusConfig[lead.status].label}
                    </Badge>
                  </div>
                </div>
              ))}
              {recentLeads.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No recent leads found
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Active Campaigns */}
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Active Campaigns</CardTitle>
              <CardDescription>
                Currently running campaigns
              </CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/campaigns">
                View all <ArrowUpRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeCampaigns.map((campaign) => {
                const progress = campaign.totalLeads > 0 
                  ? Math.round((campaign.successfulLeads / campaign.totalLeads) * 100)
                  : 0;
                
                return (
                  <div key={campaign.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-sm">{campaign.name}</p>
                      <span className="text-xs text-muted-foreground">
                        {campaign.responseRate}%
                      </span>
                    </div>
                    <Progress value={progress} className="h-2" />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{campaign.successfulLeads}/{campaign.totalLeads} leads</span>
                      <span>{progress}% complete</span>
                    </div>
                  </div>
                );
              })}
              {activeCampaigns.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No active campaigns
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common tasks and shortcuts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="justify-start h-auto p-4" asChild>
              <Link to="/campaigns">
                <Target className="h-5 w-5 mr-3" />
                <div className="text-left">
                  <p className="font-medium">Create Campaign</p>
                  <p className="text-xs text-muted-foreground">Start a new lead generation campaign</p>
                </div>
              </Link>
            </Button>
            
            <Button variant="outline" className="justify-start h-auto p-4" asChild>
              <Link to="/leads">
                <Users className="h-5 w-5 mr-3" />
                <div className="text-left">
                  <p className="font-medium">Browse Leads</p>
                  <p className="text-xs text-muted-foreground">View and manage all leads</p>
                </div>
              </Link>
            </Button>
            
            <Button variant="outline" className="justify-start h-auto p-4">
              <TrendingUp className="h-5 w-5 mr-3" />
              <div className="text-left">
                <p className="font-medium">View Reports</p>
                <p className="text-xs text-muted-foreground">Analyze performance metrics</p>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
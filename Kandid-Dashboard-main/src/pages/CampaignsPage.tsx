import { useQuery } from '@tanstack/react-query';
import { mockCampaigns } from '@/data/mockData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { 
  Target,
  Users, 
  UserCheck,
  UserX,
  MessageSquare,
  Plus,
  Search,
  ChevronDown
} from 'lucide-react';

const statusConfig = {
  draft: { label: 'Draft', color: 'bg-gray-100 text-gray-700' },
  active: { label: 'Active', color: 'bg-green-100 text-green-700' },
  paused: { label: 'Paused', color: 'bg-yellow-100 text-yellow-700' },
  completed: { label: 'Completed', color: 'bg-blue-100 text-blue-700' },
};

export default function CampaignsPage() {
  const { data: campaigns = [] } = useQuery({
    queryKey: ['campaigns'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockCampaigns;
    },
  });

  const handleCreateCampaign = () => {
    console.log('Create new campaign');
  };

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Campaigns</h1>
          <p className="text-gray-600 mt-1">
            Manage your campaigns and track their performance.
          </p>
        </div>
        <Button onClick={handleCreateCampaign} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" />
          Create Campaign
        </Button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="flex gap-2">
          <Button variant="ghost" className="text-blue-600 border-b-2 border-blue-600">
            All Campaigns
          </Button>
          <Button variant="ghost" className="text-gray-600">
            Active
          </Button>
          <Button variant="ghost" className="text-gray-600">
            Inactive
          </Button>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input 
              placeholder="Search campaigns..." 
              className="pl-10 w-80"
            />
          </div>
        </div>
      </div>

      {/* Campaigns Table */}
      <Card className="shadow-sm">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="border-b border-gray-200">
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-medium text-gray-600 py-4 pl-6">
                  Campaign Name
                </TableHead>
                <TableHead className="font-medium text-gray-600">
                  Status
                </TableHead>
                <TableHead className="font-medium text-gray-600">
                  Total Leads
                </TableHead>
                <TableHead className="font-medium text-gray-600">
                  Request Status
                </TableHead>
                <TableHead className="font-medium text-gray-600">
                  Connection Status
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campaigns.map((campaign) => (
                <TableRow 
                  key={campaign.id} 
                  className="hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-100"
                >
                  <TableCell className="pl-6 py-4">
                    <div className="font-medium text-gray-900">{campaign.name}</div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      className={`${statusConfig[campaign.status].color} px-3 py-1 text-xs font-medium rounded-full`}
                    >
                      {statusConfig[campaign.status].label}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-gray-900">
                      <Users className="h-4 w-4" />
                      <span className="font-medium">{campaign.totalLeads}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <UserCheck className="h-4 w-4 text-green-600" />
                        <span className="text-sm font-medium text-green-600">{campaign.successfulLeads}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Target className="h-4 w-4 text-yellow-600" />
                        <span className="text-sm font-medium text-yellow-600">{campaign.totalLeads - campaign.successfulLeads}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <UserX className="h-4 w-4 text-red-600" />
                        <span className="text-sm font-medium text-red-600">0</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-600">
                          {Math.floor(campaign.totalLeads * 0.3)}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageSquare className="h-4 w-4 text-purple-600" />
                        <span className="text-sm font-medium text-purple-600">0</span>
                      </div>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
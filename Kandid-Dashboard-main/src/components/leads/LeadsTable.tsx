import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useUIStore } from '@/stores/useUIStore';
import { mockLeads, Lead } from '@/data/mockData';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { ChevronDown } from 'lucide-react';

const statusConfig = {
  pending: { label: 'Pending Approval', color: 'status-pending-approval' },
  contacted: { label: 'Sent 7 mins ago', color: 'status-sent' },
  responded: { label: 'Followup 10 mins ago', color: 'status-followup' },
  converted: { label: 'Do Not Contact', color: 'status-do-not-contact' },
};

// Mock profile pictures for demonstration
const getProfilePicture = (name: string) => {
  const pictures = [
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
  ];
  return pictures[name.charCodeAt(0) % pictures.length];
};

const getActivityLevel = () => {
  const levels = ['activity-low', 'activity-medium', 'activity-high'];
  return levels[Math.floor(Math.random() * levels.length)];
};

export function LeadsTable() {
  const { searchQuery, statusFilter, setStatusFilter, openLeadSheet } = useUIStore();
  const [sortField, setSortField] = useState<keyof Lead>('lastContact');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  // Mock API call with React Query
  const { data: leads = [], isLoading } = useQuery({
    queryKey: ['leads'],
    queryFn: async (): Promise<Lead[]> => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      return mockLeads;
    },
  });

  // Filter and sort leads
  const filteredLeads = useMemo(() => {
    let filtered = leads.filter((lead) => {
      const matchesSearch = 
        lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.campaign.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });

    // Sort leads
    filtered.sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];
      
      if (sortDirection === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    return filtered;
  }, [leads, searchQuery, statusFilter, sortField, sortDirection]);

  const handleSort = (field: keyof Lead) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleLeadClick = (lead: Lead) => {
    openLeadSheet(lead);
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="flex items-center space-x-4 p-4">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="space-y-2 flex-1">
              <Skeleton className="h-4 w-[200px]" />
              <Skeleton className="h-3 w-[150px]" />
            </div>
            <Skeleton className="h-6 w-[80px]" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-white">
        <Table>
          <TableHeader className="border-b border-gray-200">
            <TableRow className="hover:bg-transparent">
              <TableHead className="font-medium text-gray-600 py-4">
                <div className="flex items-center gap-2">
                  Name
                  <ChevronDown className="h-4 w-4" />
                </div>
              </TableHead>
              <TableHead className="font-medium text-gray-600">
                <div className="flex items-center gap-2">
                  Campaign Name
                  <ChevronDown className="h-4 w-4" />
                </div>
              </TableHead>
              <TableHead className="font-medium text-gray-600">Activity</TableHead>
              <TableHead className="font-medium text-gray-600">
                <div className="flex items-center gap-2">
                  Status
                  <ChevronDown className="h-4 w-4" />
                </div>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLeads.map((lead) => (
              <TableRow 
                key={lead.id} 
                className="hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-100"
                onClick={() => handleLeadClick(lead)}
              >
                <TableCell className="py-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage 
                        src={getProfilePicture(lead.name)} 
                        alt={lead.name}
                      />
                      <AvatarFallback className="bg-blue-100 text-blue-600">
                        {lead.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium text-gray-900">{lead.name}</div>
                      <div className="text-sm text-gray-500">{lead.company.split(' ').slice(-1)[0]}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-gray-900">{lead.campaign}</TableCell>
                <TableCell>
                  <div className={`activity-indicator ${getActivityLevel()}`}></div>
                </TableCell>
                <TableCell>
                  <Badge 
                    className={`${statusConfig[lead.status].color} px-3 py-1 text-xs font-medium rounded-full`}
                  >
                    {statusConfig[lead.status].label}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        {filteredLeads.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            No leads found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
}
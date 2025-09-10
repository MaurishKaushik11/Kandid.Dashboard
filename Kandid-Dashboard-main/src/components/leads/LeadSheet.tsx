import { useUIStore } from '@/stores/useUIStore';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { 
  Building, 
  Mail, 
  Phone, 
  Calendar, 
  MessageSquare,
  ChevronDown,
  Trash2,
  CheckCircle,
  Clock,
  X
} from 'lucide-react';

const statusConfig = {
  pending: { 
    label: 'Pending Approval', 
    color: 'bg-purple-100 text-purple-700 border-purple-200',
    icon: Clock 
  },
  contacted: { 
    label: 'Sent 7 mins ago', 
    color: 'bg-orange-100 text-orange-700 border-orange-200',
    icon: MessageSquare 
  },
  responded: { 
    label: 'Followup 10 mins ago', 
    color: 'bg-blue-100 text-blue-700 border-blue-200',
    icon: MessageSquare 
  },
  converted: { 
    label: 'Do Not Contact', 
    color: 'bg-gray-100 text-gray-700 border-gray-200',
    icon: X 
  },
};

// Mock profile picture function
const getProfilePicture = (name: string) => {
  const pictures = [
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
  ];
  return pictures[name.charCodeAt(0) % pictures.length];
};

export function LeadSheet() {
  const { selectedLead, leadSheetOpen, closeLeadSheet } = useUIStore();

  if (!selectedLead) return null;

  const StatusIcon = statusConfig[selectedLead.status].icon;

  return (
    <Sheet open={leadSheetOpen} onOpenChange={closeLeadSheet}>
      <SheetContent className="w-[480px] sm:w-[540px] p-0">
        <div className="flex flex-col h-full">
          {/* Header */}
          <SheetHeader className="px-6 py-4 border-b">
            <div className="flex items-center justify-between">
              <SheetTitle className="text-lg font-semibold">Lead Profile</SheetTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={closeLeadSheet}
                className="h-6 w-6"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </SheetHeader>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="px-6 py-6 space-y-6">
              {/* Profile Section */}
              <div className="flex items-start gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage 
                    src={getProfilePicture(selectedLead.name)}
                    alt={selectedLead.name}
                  />
                  <AvatarFallback className="bg-blue-100 text-blue-600 text-lg">
                    {selectedLead.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{selectedLead.name}</h3>
                      <p className="text-gray-600">{selectedLead.company.split(' ').slice(-1)[0]}</p>
                    </div>
                    <Button variant="ghost" size="icon" className="text-gray-400 hover:text-red-500">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Building className="h-4 w-4" />
                      <span>{selectedLead.campaign}</span>
                    </div>
                    <Badge 
                      className={`${statusConfig[selectedLead.status].color} px-3 py-1 text-xs font-medium rounded-full flex items-center gap-1`}
                    >
                      <StatusIcon className="h-3 w-3" />
                      {statusConfig[selectedLead.status].label}
                    </Badge>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Additional Profile Info */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-medium text-gray-900">Additional Profile Info</h4>
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </div>
              </div>

              <Separator />

              {/* Timeline Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-4 w-4 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h5 className="font-medium text-blue-900">Invitation Request</h5>
                    <p className="text-sm text-blue-700 mt-1">
                      Message: Hi Om, I'm building consultative AI...
                      <button className="text-blue-600 hover:underline ml-1">See More</button>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
                      <Clock className="h-4 w-4 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h5 className="font-medium text-gray-900">Connection Status</h5>
                    <p className="text-sm text-gray-600 mt-1">Check connection status</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-4 w-4 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h5 className="font-medium text-blue-900">Replied</h5>
                    <p className="text-sm text-blue-700 mt-1">
                      <button className="text-blue-600 hover:underline">View Reply</button>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
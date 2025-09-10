import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Activity, Search, Filter, Calendar, User, Settings, MessageSquare } from 'lucide-react';

export default function ActivityLogsPage() {
  const activities = [
    {
      id: 1,
      type: 'login',
      description: 'User logged in',
      user: 'john@example.com',
      timestamp: '2024-03-15 14:30:25',
      ip: '192.168.1.1',
      status: 'success',
      icon: User
    },
    {
      id: 2,
      type: 'campaign_created',
      description: 'New campaign "Tech Outreach Q1" created',
      user: 'sarah@company.com',
      timestamp: '2024-03-15 13:45:12',
      ip: '10.0.0.5',
      status: 'success',
      icon: Activity
    },
    {
      id: 3,
      type: 'message_sent',
      description: 'LinkedIn message sent to Alice Johnson',
      user: 'mike@startup.io',
      timestamp: '2024-03-15 12:20:08',
      ip: '172.16.0.10',
      status: 'success',
      icon: MessageSquare
    },
    {
      id: 4,
      type: 'settings_changed',
      description: 'Account settings updated',
      user: 'admin@linkbird.ai',
      timestamp: '2024-03-15 11:15:33',
      ip: '192.168.1.100',
      status: 'success',
      icon: Settings
    },
    {
      id: 5,
      type: 'login_failed',
      description: 'Failed login attempt',
      user: 'unknown@example.com',
      timestamp: '2024-03-15 10:45:18',
      ip: '203.0.113.5',
      status: 'error',
      icon: User
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Activity Logs</h1>
          <p className="text-muted-foreground mt-1">
            Monitor system activities and user actions across your platform.
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            Export Logs
          </Button>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[300px]">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search activity logs..." className="pl-8" />
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Activity Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Activities</SelectItem>
            <SelectItem value="login">Login Events</SelectItem>
            <SelectItem value="campaign">Campaign Actions</SelectItem>
            <SelectItem value="message">Message Events</SelectItem>
            <SelectItem value="settings">Settings Changes</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="all">
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="success">Success</SelectItem>
            <SelectItem value="error">Error</SelectItem>
            <SelectItem value="warning">Warning</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">1,247</p>
                <p className="text-xs text-muted-foreground">Total Activities</p>
              </div>
              <Activity className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">234</p>
                <p className="text-xs text-muted-foreground">Login Events</p>
              </div>
              <User className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">89</p>
                <p className="text-xs text-muted-foreground">Campaign Actions</p>
              </div>
              <Settings className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">12</p>
                <p className="text-xs text-muted-foreground">Error Events</p>
              </div>
              <Activity className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {activities.map((activity) => {
              const IconComponent = activity.icon;
              return (
                <div
                  key={activity.id}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      activity.status === 'success' ? 'bg-green-100 text-green-600' :
                      activity.status === 'error' ? 'bg-red-100 text-red-600' :
                      'bg-blue-100 text-blue-600'
                    }`}>
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{activity.description}</p>
                      <p className="text-sm text-muted-foreground">
                        {activity.user} • {activity.ip}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">{activity.timestamp}</p>
                    <Badge
                      variant={activity.status === 'success' ? 'default' : 'destructive'}
                      className={activity.status === 'success' ? 'bg-green-100 text-green-800' : ''}
                    >
                      {activity.status}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
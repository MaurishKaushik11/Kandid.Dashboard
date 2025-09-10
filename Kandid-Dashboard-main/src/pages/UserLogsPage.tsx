import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Users, Search, Filter, Calendar, Clock, Globe, Shield } from 'lucide-react';

export default function UserLogsPage() {
  const userLogs = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      role: 'Admin',
      lastLogin: '2024-03-15 14:30:25',
      loginCount: 145,
      status: 'Active',
      location: 'New York, US',
      device: 'Chrome/Windows',
      avatar: null
    },
    {
      id: 2,
      name: 'Sarah Wilson',
      email: 'sarah@company.com',
      role: 'Manager',
      lastLogin: '2024-03-15 09:15:42',
      loginCount: 89,
      status: 'Active',
      location: 'London, UK',
      device: 'Safari/macOS',
      avatar: null
    },
    {
      id: 3,
      name: 'Mike Chen',
      email: 'mike@startup.io',
      role: 'User',
      lastLogin: '2024-03-14 16:45:18',
      loginCount: 67,
      status: 'Inactive',
      location: 'San Francisco, US',
      device: 'Chrome/Android',
      avatar: null
    },
    {
      id: 4,
      name: 'Alice Johnson',
      email: 'alice@tech.com',
      role: 'User',
      lastLogin: '2024-03-13 11:20:33',
      loginCount: 32,
      status: 'Active',
      location: 'Toronto, CA',
      device: 'Firefox/Windows',
      avatar: null
    },
    {
      id: 5,
      name: 'Bob Smith',
      email: 'bob@marketing.io',
      role: 'Manager',
      lastLogin: '2024-03-12 08:30:15',
      loginCount: 156,
      status: 'Suspended',
      location: 'Sydney, AU',
      device: 'Edge/Windows',
      avatar: null
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">User Logs</h1>
          <p className="text-muted-foreground mt-1">
            Monitor user activities, login patterns, and access logs.
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Advanced Filter
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[300px]">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search users..." className="pl-8" />
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            <SelectItem value="admin">Admin</SelectItem>
            <SelectItem value="manager">Manager</SelectItem>
            <SelectItem value="user">User</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="all">
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
            <SelectItem value="suspended">Suspended</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">247</p>
                <p className="text-xs text-muted-foreground">Total Users</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">189</p>
                <p className="text-xs text-muted-foreground">Active Users</p>
              </div>
              <Globe className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">45</p>
                <p className="text-xs text-muted-foreground">Online Now</p>
              </div>
              <Clock className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">3</p>
                <p className="text-xs text-muted-foreground">Suspended</p>
              </div>
              <Shield className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>User Activity Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {userLogs.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
              >
                <div className="flex items-center space-x-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center space-x-2">
                      <p className="font-medium text-foreground">{user.name}</p>
                      <Badge variant="outline" className="text-xs">
                        {user.role}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className="text-xs text-muted-foreground">
                        <Globe className="h-3 w-3 inline mr-1" />
                        {user.location}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {user.device}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <Badge
                    variant={user.status === 'Active' ? 'default' : user.status === 'Inactive' ? 'secondary' : 'destructive'}
                    className={
                      user.status === 'Active' ? 'bg-green-100 text-green-800' :
                      user.status === 'Inactive' ? '' : 'bg-red-100 text-red-800'
                    }
                  >
                    {user.status}
                  </Badge>
                  <p className="text-xs text-muted-foreground">
                    Last: {user.lastLogin}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Logins: {user.loginCount}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
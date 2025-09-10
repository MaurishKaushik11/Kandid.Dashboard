import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Plus, Settings, Activity } from 'lucide-react';

export default function LinkedInAccountsPage() {
  const accounts = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      status: 'Active',
      connections: 1250,
      dailyInvites: 15,
      avatar: null
    },
    {
      id: 2,
      name: 'Sarah Wilson',
      email: 'sarah@company.com',
      status: 'Paused',
      connections: 890,
      dailyInvites: 0,
      avatar: null
    },
    {
      id: 3,
      name: 'Mike Chen',
      email: 'mike@startup.io',
      status: 'Active',
      connections: 2100,
      dailyInvites: 20,
      avatar: null
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">LinkedIn Accounts</h1>
          <p className="text-muted-foreground mt-1">
            Manage your connected LinkedIn accounts and automation settings.
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Account
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {accounts.map((account) => (
          <Card key={account.id} className="relative">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={account.avatar} alt={account.name} />
                    <AvatarFallback>
                      {account.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">{account.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{account.email}</p>
                  </div>
                </div>
                <Badge 
                  variant={account.status === 'Active' ? 'default' : 'secondary'}
                  className={account.status === 'Active' ? 'bg-green-100 text-green-800' : ''}
                >
                  {account.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-muted rounded-lg">
                  <p className="text-2xl font-bold text-primary">{account.connections.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Connections</p>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <p className="text-2xl font-bold text-primary">{account.dailyInvites}</p>
                  <p className="text-xs text-muted-foreground">Daily Invites</p>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Activity className="h-4 w-4 mr-2" />
                  Activity
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Account Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-primary mb-2">3</div>
              <div className="text-sm text-muted-foreground">Total Accounts</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-green-600 mb-2">2</div>
              <div className="text-sm text-muted-foreground">Active Accounts</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-orange-600 mb-2">35</div>
              <div className="text-sm text-muted-foreground">Daily Invites Sent</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
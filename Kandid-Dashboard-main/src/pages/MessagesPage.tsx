import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, MessageCircle, Star, Archive } from 'lucide-react';

export default function MessagesPage() {
  const conversations = [
    { id: 1, name: 'Alice Johnson', lastMessage: 'Thanks for the connection request!', time: '2 hours ago', unread: 2, status: 'active' },
    { id: 2, name: 'Bob Smith', lastMessage: 'I\'d love to discuss this opportunity', time: '5 hours ago', unread: 0, status: 'pending' },
    { id: 3, name: 'Carol Davis', lastMessage: 'Looking forward to our call', time: '1 day ago', unread: 1, status: 'responded' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Messages</h1>
          <p className="text-muted-foreground mt-1">
            Manage your conversations and track responses.
          </p>
        </div>
        <Button>
          <MessageCircle className="h-4 w-4 mr-2" />
          New Message
        </Button>
      </div>

      <div className="flex items-center space-x-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search conversations..." className="pl-8" />
        </div>
        <Button variant="outline" size="sm">
          <Star className="h-4 w-4 mr-2" />
          Starred
        </Button>
        <Button variant="outline" size="sm">
          <Archive className="h-4 w-4 mr-2" />
          Archived
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Conversations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 cursor-pointer"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-primary">
                      {conversation.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{conversation.name}</p>
                    <p className="text-sm text-muted-foreground">{conversation.lastMessage}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">{conversation.time}</p>
                  {conversation.unread > 0 && (
                    <Badge variant="secondary" className="mt-1">
                      {conversation.unread}
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
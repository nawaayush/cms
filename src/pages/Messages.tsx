import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MessageSquare, Send, Mail, Inbox, MailOpen, Trash2 } from "lucide-react";

export default function Messages() {
  const [receiverId, setReceiverId] = useState("");
  const [subject, setSubject] = useState("");
  const [content, setContent] = useState("");
  const [activeTab, setActiveTab] = useState("inbox");

  const utils = trpc.useUtils();
  const { data: inboxMessages } = trpc.message.myMessages.useQuery();
  const { data: unreadMessages } = trpc.message.myUnread.useQuery();

  const sendMessage = trpc.message.send.useMutation({
    onSuccess: () => {
      utils.message.myMessages.invalidate();
      setReceiverId("");
      setSubject("");
      setContent("");
      setActiveTab("inbox");
    },
  });

  const markRead = trpc.message.markRead.useMutation({
    onSuccess: () => {
      utils.message.myUnread.invalidate();
      utils.message.myMessages.invalidate();
    },
  });

  const deleteMsg = trpc.message.delete.useMutation({
    onSuccess: () => {
      utils.message.myMessages.invalidate();
      utils.message.myUnread.invalidate();
    },
  });

  const handleSend = () => {
    if (!receiverId || !content) return;
    sendMessage.mutate({
      receiverId: parseInt(receiverId),
      subject: subject || undefined,
      content,
    });
  };

  const received = (inboxMessages || []).filter(m => m.receiverId === (inboxMessages?.[0]?.receiverId || 0));
  const sent = (inboxMessages || []).filter(m => m.senderId === (inboxMessages?.[0]?.senderId || 0));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Messages</h1>
        <p className="text-muted-foreground">Internal messaging system</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="inbox" className="gap-2">
            <Inbox className="w-4 h-4" />
            Inbox
            {unreadMessages && unreadMessages.length > 0 && (
              <Badge variant="secondary" className="ml-1">{unreadMessages.length}</Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="compose" className="gap-2">
            <Send className="w-4 h-4" />
            Compose
          </TabsTrigger>
        </TabsList>

        <TabsContent value="inbox" className="mt-4">
          <Card>
            <CardContent className="p-4">
              <div className="space-y-3">
                {(inboxMessages || []).length === 0 && (
                  <div className="text-center py-12">
                    <Mail className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No messages yet</p>
                  </div>
                )}
                {(inboxMessages || []).map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-3 rounded-lg border hover:bg-accent/50 transition-colors ${!msg.isRead ? "bg-blue-50/50 dark:bg-blue-900/10 border-blue-200" : ""}`}
                    onClick={() => { if (!msg.isRead) markRead.mutate({ id: msg.id }); }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        {!msg.isRead ? (
                          <Mail className="w-4 h-4 text-blue-600" />
                        ) : (
                          <MailOpen className="w-4 h-4 text-muted-foreground" />
                        )}
                        <div>
                          <p className="text-sm font-medium">{msg.subject || "No Subject"}</p>
                          <p className="text-xs text-muted-foreground">
                            From: User #{msg.senderId} - {msg.createdAt ? new Date(msg.createdAt).toLocaleString() : ""}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {!msg.isRead && <Badge variant="secondary" className="text-xs">New</Badge>}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0"
                          onClick={(e) => { e.stopPropagation(); deleteMsg.mutate({ id: msg.id }); }}
                        >
                          <Trash2 className="w-3 h-3 text-muted-foreground" />
                        </Button>
                      </div>
                    </div>
                    <p className="text-sm mt-2 text-muted-foreground line-clamp-2">{msg.content}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compose" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Send className="w-4 h-4" />
                New Message
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">To (User ID)</label>
                <Input
                  type="number"
                  placeholder="Enter receiver's user ID"
                  value={receiverId}
                  onChange={(e) => setReceiverId(e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Subject</label>
                <Input
                  placeholder="Message subject (optional)"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Message</label>
                <Textarea
                  placeholder="Type your message..."
                  rows={5}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
              </div>
              <Button onClick={handleSend} disabled={sendMessage.isPending || !receiverId || !content} className="gap-2">
                <Send className="w-4 h-4" />
                {sendMessage.isPending ? "Sending..." : "Send Message"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

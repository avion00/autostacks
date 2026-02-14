import { useState, useEffect } from 'react';
import { adminChatApi } from '@/lib/api';
import { toast } from 'sonner';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import { Trash2, Loader2, MessageCircle, Eye, Bot, User } from 'lucide-react';

interface ChatSession {
  id: string;
  visitor_name: string;
  visitor_email: string;
  message_count: number;
  created_at: string;
  updated_at: string;
  last_message: string;
  messages?: { role: string; content: string; created_at: string }[];
}

export default function AdminChatHistory() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<ChatSession | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const fetchSessions = async () => {
    setLoading(true);
    try {
      const data = await adminChatApi.list(`page=${page}`);
      setSessions(data.results || data);
      setTotalCount(data.count || (data.results || data).length);
    } catch { toast.error('Failed to load chat sessions'); }
    setLoading(false);
  };

  useEffect(() => { fetchSessions(); }, [page]);

  const handleView = async (session: ChatSession) => {
    try {
      const data = await adminChatApi.get(session.id);
      setSelected(data);
    } catch { toast.error('Failed to load conversation'); }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await adminChatApi.delete(deleteId);
      setDeleteId(null);
      toast.success('Session deleted');
      fetchSessions();
    } catch { toast.error('Failed to delete session'); }
  };

  const totalPages = Math.ceil(totalCount / 12);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Chat History</h1>
        <p className="text-sm text-muted-foreground mt-0.5">{totalCount} conversations</p>
      </div>

      <Card className="shadow-none">
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
            </div>
          ) : sessions.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <MessageCircle className="h-10 w-10 text-muted-foreground/30 mb-3" />
              <p className="text-sm text-muted-foreground">No chat sessions yet</p>
            </div>
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="text-xs text-muted-foreground font-medium">Visitor</TableHead>
                    <TableHead className="text-xs text-muted-foreground font-medium">Last Message</TableHead>
                    <TableHead className="text-xs text-muted-foreground font-medium w-[80px]">Messages</TableHead>
                    <TableHead className="text-xs text-muted-foreground font-medium w-[120px]">Date</TableHead>
                    <TableHead className="w-[80px]" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sessions.map((s) => (
                    <TableRow key={s.id}>
                      <TableCell>
                        <p className="text-sm font-medium">{s.visitor_name || 'Anonymous'}</p>
                        {s.visitor_email && (
                          <p className="text-xs text-muted-foreground">{s.visitor_email}</p>
                        )}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground line-clamp-1 max-w-[250px]">
                        {s.last_message || '—'}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground tabular-nums">{s.message_count}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {new Date(s.updated_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleView(s)}>
                            <Eye className="h-3.5 w-3.5" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600" onClick={() => setDeleteId(s.id)}>
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {totalPages > 1 && (
                <div className="flex items-center justify-between p-4 border-t border-border">
                  <p className="text-xs text-muted-foreground">Page {page} of {totalPages}</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(p => p - 1)} className="h-7 text-xs">Previous</Button>
                    <Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)} className="h-7 text-xs">Next</Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {/* Conversation Dialog */}
      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-lg max-h-[80vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="text-base">
              Chat with {selected?.visitor_name || 'Anonymous'}
              {selected?.visitor_email && (
                <span className="text-xs text-muted-foreground ml-2">({selected.visitor_email})</span>
              )}
            </DialogTitle>
          </DialogHeader>
          <div className="flex-1 overflow-y-auto space-y-3 py-2 pr-1">
            {selected?.messages?.map((msg, i) => (
              <div key={i} className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className="flex-shrink-0 mt-0.5">
                  {msg.role === 'assistant' ? (
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                      <Bot className="w-3 h-3 text-white" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                      <User className="w-3 h-3 text-muted-foreground" />
                    </div>
                  )}
                </div>
                <div
                  className={`max-w-[80%] rounded-xl px-3 py-2 text-sm ${
                    msg.role === 'user'
                      ? 'bg-blue-600 text-white rounded-br-sm'
                      : 'bg-muted rounded-bl-sm'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                  <p className={`text-[10px] mt-1 ${msg.role === 'user' ? 'text-blue-200' : 'text-muted-foreground'}`}>
                    {new Date(msg.created_at).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this conversation?</AlertDialogTitle>
            <AlertDialogDescription>This chat session and all its messages will be permanently deleted.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

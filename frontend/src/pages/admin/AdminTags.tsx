import { useEffect, useState } from 'react';
import { adminTagApi } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Plus, X, Loader2, Tags } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminTags() {
  const [tags, setTags] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newTag, setNewTag] = useState('');
  const [creating, setCreating] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchTags = async () => {
    setLoading(true);
    try {
      const data = await adminTagApi.list();
      setTags(Array.isArray(data) ? data : data.results || []);
    } catch (err) { toast.error('Failed to load tags'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchTags(); }, []);

  const handleCreate = async () => {
    if (!newTag.trim()) return;
    setCreating(true);
    try {
      await adminTagApi.create({ name: newTag.trim() });
      setNewTag('');
      toast.success('Tag created');
      fetchTags();
    } catch (err: any) { toast.error('Failed to create tag', { description: err.message }); }
    finally { setCreating(false); }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await adminTagApi.delete(deleteId);
      setDeleteId(null);
      toast.success('Tag deleted');
      fetchTags();
    } catch (err) { toast.error('Failed to delete tag'); }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Tags</h1>
        <p className="text-sm text-muted-foreground mt-0.5">{tags.length} tags</p>
      </div>

      <Card className="shadow-none">
        <CardContent className="p-5">
          <div className="flex gap-2 mb-6">
            <Input
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              placeholder="New tag name"
              className="max-w-xs h-9"
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleCreate())}
            />
            <Button onClick={handleCreate} disabled={creating || !newTag.trim()} className="h-9">
              {creating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Plus className="mr-2 h-4 w-4" />}
              Add
            </Button>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
            </div>
          ) : tags.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <Tags className="h-10 w-10 text-muted-foreground/30 mb-3" />
              <p className="text-sm text-muted-foreground">No tags yet. Create one above.</p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <div
                  key={tag.id}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-1.5 text-sm"
                >
                  <span className="font-medium">{tag.name}</span>
                  <span className="text-xs text-muted-foreground tabular-nums">{tag.post_count}</span>
                  <button
                    onClick={() => setDeleteId(tag.id)}
                    className="ml-0.5 rounded-md p-0.5 text-muted-foreground hover:text-red-500 hover:bg-destructive/10 transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete tag?</AlertDialogTitle>
            <AlertDialogDescription>This tag will be removed from all posts.</AlertDialogDescription>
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

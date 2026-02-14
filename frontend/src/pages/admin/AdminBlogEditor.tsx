import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { adminBlogApi, adminCategoryApi, adminTagApi, uploadApi } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Save, Loader2, Upload, X, ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

interface FormData {
  title: string;
  description: string;
  content: string;
  category: string;
  tag_ids: string[];
  status: string;
  featured: boolean;
  read_time: string;
  keywords: string;
  featured_image_url: string;
}

const emptyForm: FormData = {
  title: '',
  description: '',
  content: '',
  category: '',
  tag_ids: [],
  status: 'draft',
  featured: false,
  read_time: '',
  keywords: '',
  featured_image_url: '',
};

export default function AdminBlogEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isEditing = !!id;

  const [form, setForm] = useState<FormData>(emptyForm);
  const [categories, setCategories] = useState<any[]>([]);
  const [tags, setTags] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    Promise.all([
      adminCategoryApi.list(),
      adminTagApi.list(),
    ]).then(([catData, tagData]) => {
      setCategories(Array.isArray(catData) ? catData : catData.results || []);
      setTags(Array.isArray(tagData) ? tagData : tagData.results || []);
    });
  }, []);

  useEffect(() => {
    if (isEditing) {
      setLoading(true);
      adminBlogApi.get(id!).then((post) => {
        setForm({
          title: post.title || '',
          description: post.description || '',
          content: post.content || '',
          category: post.category || '',
          tag_ids: (post.tags || []).map((t: any) => t.id),
          status: post.status || 'draft',
          featured: post.featured || false,
          read_time: post.read_time || '',
          keywords: post.keywords || '',
          featured_image_url: post.featured_image_url || post.image || '',
        });
      }).catch((err) => toast.error('Failed to load post', { description: err.message })).finally(() => setLoading(false));
    }
  }, [id, isEditing]);

  const handleChange = (field: keyof FormData, value: any) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const toggleTag = (tagId: string) => {
    setForm((prev) => ({
      ...prev,
      tag_ids: prev.tag_ids.includes(tagId)
        ? prev.tag_ids.filter((t) => t !== tagId)
        : [...prev.tag_ids, tagId],
    }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { url } = await uploadApi.image(file);
      handleChange('featured_image_url', url);
      toast.success('Image uploaded');
    } catch (err: any) {
      toast.error('Upload failed', { description: err.message });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) { toast.error('Title is required'); return; }
    if (!form.description.trim()) { toast.error('Description is required'); return; }
    if (!form.content.trim()) { toast.error('Content is required'); return; }

    setSaving(true);

    const payload: any = {
      ...form,
      category: form.category || null,
      author: user?.id,
    };

    // Clear image URL if it's not a valid absolute URL
    if (payload.featured_image_url && !/^https?:\/\//i.test(payload.featured_image_url)) {
      payload.featured_image_url = '';
    }

    try {
      if (isEditing) {
        await adminBlogApi.update(id!, payload);
        toast.success('Post updated', { description: 'Your changes have been saved.' });
      } else {
        const newPost = await adminBlogApi.create(payload);
        toast.success('Post created', { description: 'Your new post is ready.' });
        setTimeout(() => navigate(`/admin/blogs/${newPost.id}/edit`), 800);
      }
    } catch (err: any) {
      toast.error('Failed to save', { description: err.message });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate('/admin/blogs')} className="h-8 w-8 rounded-lg">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="flex-1">
          <h1 className="text-xl font-semibold tracking-tight">
            {isEditing ? 'Edit Post' : 'New Post'}
          </h1>
        </div>
        <Button onClick={handleSubmit} disabled={saving} className="h-9">
          {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          {isEditing ? 'Update' : 'Publish'}
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-5 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-5">
          <Card className="shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Content</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="title" className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Title *</Label>
                <Input
                  id="title"
                  value={form.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  placeholder="Enter post title"
                  className="text-base font-medium h-10"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="description" className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Excerpt *</Label>
                <Textarea
                  id="description"
                  value={form.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  placeholder="Brief description for SEO and previews"
                  rows={3}
                  className="resize-none"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="content" className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Content (HTML) *</Label>
                <Textarea
                  id="content"
                  value={form.content}
                  onChange={(e) => handleChange('content', e.target.value)}
                  placeholder="Write your blog content in HTML..."
                  rows={20}
                  className="font-mono text-sm"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">SEO</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="keywords" className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Keywords</Label>
                  <Input
                    id="keywords"
                    value={form.keywords}
                    onChange={(e) => handleChange('keywords', e.target.value)}
                    placeholder="comma, separated, keywords"
                    className="h-9"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="read_time" className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Read Time</Label>
                  <Input
                    id="read_time"
                    value={form.read_time}
                    onChange={(e) => handleChange('read_time', e.target.value)}
                    placeholder="e.g. 5 min read"
                    className="h-9"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <Card className="shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Publishing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</Label>
                <Select value={form.status} onValueChange={(v) => handleChange('status', v)}>
                  <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-between py-1">
                <Label htmlFor="featured" className="text-sm">Featured Post</Label>
                <Switch
                  id="featured"
                  checked={form.featured}
                  onCheckedChange={(v) => handleChange('featured', v)}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Featured Image</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {form.featured_image_url ? (
                <div className="relative rounded-lg overflow-hidden border border-border">
                  <img src={form.featured_image_url} alt="Featured" className="w-full h-36 object-cover" />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute top-1.5 right-1.5 h-6 w-6 bg-zinc-900/70 hover:bg-zinc-900/90 text-white rounded-md"
                    onClick={() => handleChange('featured_image_url', '')}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-8">
                  <ImageIcon className="h-8 w-8 text-muted-foreground/30 mb-2" />
                  <p className="text-xs text-muted-foreground">No image selected</p>
                </div>
              )}
              <div className="relative">
                <Input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploading} className="text-xs h-8" />
                {uploading && <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-3 w-3 animate-spin" />}
              </div>
              <Separator />
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Or paste URL</Label>
                <Input
                  value={form.featured_image_url}
                  onChange={(e) => handleChange('featured_image_url', e.target.value)}
                  placeholder="https://..."
                  className="h-8 text-xs"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Category</CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={form.category} onValueChange={(v) => handleChange('category', v)}>
                <SelectTrigger className="h-9"><SelectValue placeholder="Select category" /></SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card className="shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Tags</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <Badge
                    key={tag.id}
                    variant={form.tag_ids.includes(tag.id) ? 'default' : 'outline'}
                    className={`cursor-pointer text-xs transition-all ${
                      form.tag_ids.includes(tag.id)
                        ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                        : 'text-muted-foreground hover:bg-muted'
                    }`}
                    onClick={() => toggleTag(tag.id)}
                  >
                    {tag.name}
                  </Badge>
                ))}
              </div>
              {tags.length === 0 && (
                <p className="text-xs text-muted-foreground">No tags available.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </form>
    </div>
  );
}

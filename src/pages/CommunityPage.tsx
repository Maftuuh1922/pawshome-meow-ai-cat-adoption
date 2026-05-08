import React, { useState, useEffect } from 'react';
import { PlayfulCard } from '@/components/ui/PlayfulCard';
import { PlayfulButton } from '@/components/ui/PlayfulButton';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, Heart, Sparkles, Plus } from 'lucide-react';
import { api } from '@/lib/api-client';
import { CommunityPost } from '@shared/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
export function CommunityPage() {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [loading, setLoading] = useState(true);
  const fetchPosts = async () => {
    try {
      const data = await api<{ items: CommunityPost[] }>('/api/posts');
      setPosts(data.items);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchPosts();
  }, []);
  const handleLike = async (id: string) => {
    try {
      await api(`/api/posts/${id}/like`, { method: 'POST' });
      setPosts(prev => prev.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p));
      toast.success("Purr-fect like!");
    } catch (e) {
      toast.error("Couldn't like right now!");
    }
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-12 md:py-16 space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-4 text-center md:text-left">
            <h1 className="text-6xl md:text-8xl font-black text-navy uppercase leading-none tracking-tighter">
              Cat <span className="text-mint">Tales</span>
            </h1>
            <p className="text-2xl font-bold text-navy/60 max-w-xl">
              Stories, tips, and happy endings from our amazing community.
            </p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <PlayfulButton variant="yellow" size="lg" className="flex gap-2 items-center">
                <Plus className="w-6 h-6" /> Share Your Story
              </PlayfulButton>
            </DialogTrigger>
            <DialogContent className="border-4 border-navy rounded-[2rem] p-8">
              <DialogHeader>
                <DialogTitle className="text-3xl font-black uppercase text-navy">New Post</DialogTitle>
              </DialogHeader>
              <div className="space-y-6 pt-4">
                <Input placeholder="Title" className="border-4 border-navy h-14 rounded-xl font-bold" />
                <Textarea placeholder="Share your experience..." className="border-4 border-navy rounded-xl p-4 font-bold h-40" />
                <PlayfulButton variant="mint" className="w-full" onClick={() => {
                  toast.success("Post submitted for review!");
                }}>
                  Publish
                </PlayfulButton>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((post) => (
            <PlayfulCard key={post.id} className="p-8 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-yellow/20 rounded-full border-4 border-navy flex items-center justify-center text-2xl shadow-hard">
                    {post.authorAvatar}
                  </div>
                  <span className="font-black text-navy">{post.authorName}</span>
                </div>
                <h3 className="text-2xl font-black text-navy leading-tight">{post.title}</h3>
                <p className="text-lg font-bold text-navy/70 line-clamp-4">{post.content}</p>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map(tag => (
                    <Badge key={tag} className="bg-white border-2 border-navy text-navy font-bold uppercase text-[10px]">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="pt-8 flex justify-between items-center border-t-4 border-navy border-dotted mt-6">
                <div className="flex items-center gap-2 text-navy font-black">
                  <MessageSquare className="w-5 h-5" />
                  <span>2 comments</span>
                </div>
                <button 
                  onClick={() => handleLike(post.id)}
                  className="flex items-center gap-2 bg-coral text-white px-4 py-2 rounded-xl border-4 border-navy shadow-hard hover:-translate-y-1 active:translate-y-0.5 active:shadow-none transition-all"
                >
                  <Heart className="w-5 h-5 fill-white" />
                  <span className="font-black">{post.likes}</span>
                </button>
              </div>
            </PlayfulCard>
          ))}
        </div>
      </div>
    </div>
  );
}
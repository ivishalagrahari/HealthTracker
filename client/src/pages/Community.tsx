import { useState } from 'react';
import { MessageSquare, ThumbsUp, Send, Plus, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/lib/app-context';

interface Post {
  id: number;
  author: string;
  category: 'question' | 'success' | 'tip' | 'discussion';
  title: string;
  content: string;
  likes: number;
  replies: number;
  timeAgo: string;
  isLiked: boolean;
}

const SAMPLE_POSTS: Post[] = [
  {
    id: 1,
    author: 'Anonymous_Lion_42',
    category: 'success',
    title: 'Week 2 Progress - Already seeing improvement!',
    content: 'Just wanted to share that after 2 weeks of following the plan consistently, I\'m already noticing better morning erections and improved confidence. Keep going everyone!',
    likes: 24,
    replies: 8,
    timeAgo: '2 hours ago',
    isLiked: false,
  },
  {
    id: 2,
    author: 'Anonymous_Eagle_17',
    category: 'question',
    title: 'How long before I see results?',
    content: 'I just started the program yesterday. How long did it take for you all to start seeing noticeable improvements? Any tips for staying motivated?',
    likes: 15,
    replies: 12,
    timeAgo: '5 hours ago',
    isLiked: false,
  },
  {
    id: 3,
    author: 'Anonymous_Wolf_88',
    category: 'tip',
    title: 'Meditation really helps with anxiety',
    content: 'I was skeptical about the meditation sessions but they really do help with performance anxiety. Try doing them before bed for better sleep quality too.',
    likes: 31,
    replies: 5,
    timeAgo: '1 day ago',
    isLiked: true,
  },
  {
    id: 4,
    author: 'Anonymous_Hawk_55',
    category: 'discussion',
    title: 'Best time to do the exercises?',
    content: 'When do you guys prefer doing the exercises - morning or evening? I find mornings work better for me but curious what others think.',
    likes: 18,
    replies: 14,
    timeAgo: '1 day ago',
    isLiked: false,
  },
  {
    id: 5,
    author: 'Anonymous_Bear_33',
    category: 'success',
    title: '30 days complete - My transformation',
    content: 'Just finished the full 30-day program and the difference is incredible. My confidence is through the roof. This program works if you stick with it!',
    likes: 67,
    replies: 23,
    timeAgo: '2 days ago',
    isLiked: true,
  },
];

const CATEGORIES = [
  { id: 'all', label: 'All Posts' },
  { id: 'question', label: 'Questions' },
  { id: 'success', label: 'Success Stories' },
  { id: 'tip', label: 'Tips' },
  { id: 'discussion', label: 'Discussion' },
];

export default function Community() {
  const { user } = useApp();
  const [posts, setPosts] = useState<Post[]>(SAMPLE_POSTS);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');

  const filteredPosts = selectedCategory === 'all' 
    ? posts 
    : posts.filter(p => p.category === selectedCategory);

  const handleLike = (postId: number) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          isLiked: !post.isLiked,
        };
      }
      return post;
    }));
  };

  const handleNewPost = () => {
    if (!newPostTitle.trim() || !newPostContent.trim()) return;
    
    const newPost: Post = {
      id: posts.length + 1,
      author: user?.name || 'Anonymous_User',
      category: 'discussion',
      title: newPostTitle,
      content: newPostContent,
      likes: 0,
      replies: 0,
      timeAgo: 'Just now',
      isLiked: false,
    };
    
    setPosts(prev => [newPost, ...prev]);
    setNewPostTitle('');
    setNewPostContent('');
    setShowNewPost(false);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'success': return 'bg-green-100 text-green-700';
      case 'question': return 'bg-blue-100 text-blue-700';
      case 'tip': return 'bg-amber-100 text-amber-700';
      default: return 'bg-purple-100 text-purple-700';
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-card border-b border-border px-5 py-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-foreground">Community</h1>
            <p className="text-sm text-muted-foreground">Connect with others on their journey</p>
          </div>
          <Button 
            onClick={() => setShowNewPost(true)}
            className="bg-primary text-white rounded-xl"
            data-testid="button-new-post"
          >
            <Plus size={18} className="mr-1" /> Post
          </Button>
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat.id 
                  ? 'bg-primary text-white' 
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
              data-testid={`button-filter-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {showNewPost && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-card w-full rounded-t-3xl p-5 max-h-[80vh] overflow-y-auto">
            <h2 className="text-lg font-bold text-foreground mb-4">Create Post</h2>
            <input
              type="text"
              value={newPostTitle}
              onChange={(e) => setNewPostTitle(e.target.value)}
              placeholder="Title"
              className="w-full bg-muted rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground mb-3 focus:outline-none focus:ring-2 focus:ring-primary"
              data-testid="input-post-title"
            />
            <textarea
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              placeholder="Share your thoughts, questions, or success story..."
              rows={4}
              className="w-full bg-muted rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground mb-4 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              data-testid="input-post-content"
            />
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setShowNewPost(false)}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1 bg-primary text-white"
                onClick={handleNewPost}
                data-testid="button-submit-post"
              >
                <Send size={16} className="mr-2" /> Post
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="px-4 py-4 space-y-3">
        {filteredPosts.map(post => (
          <div 
            key={post.id} 
            className="bg-card border border-border rounded-xl p-4"
            data-testid={`post-${post.id}`}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${getCategoryColor(post.category)}`}>
                {post.category}
              </span>
              <span className="text-xs text-muted-foreground">{post.timeAgo}</span>
            </div>
            
            <h3 className="font-bold text-foreground mb-2">{post.title}</h3>
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{post.content}</p>
            
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{post.author}</span>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => handleLike(post.id)}
                  className={`flex items-center gap-1 text-sm ${post.isLiked ? 'text-primary' : 'text-muted-foreground'}`}
                  data-testid={`button-like-${post.id}`}
                >
                  <ThumbsUp size={16} fill={post.isLiked ? 'currentColor' : 'none'} />
                  {post.likes}
                </button>
                <button className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MessageSquare size={16} />
                  {post.replies}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

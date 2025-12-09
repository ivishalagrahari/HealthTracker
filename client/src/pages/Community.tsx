import { useState } from 'react';
import { MessageSquare, ThumbsUp, Send, Plus, ArrowLeft, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/lib/app-context';

interface Comment {
  id: number;
  author: string;
  content: string;
  timeAgo: string;
  likes: number;
}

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
  comments: Comment[];
}

const SAMPLE_POSTS: Post[] = [
  {
    id: 1,
    author: 'Anonymous_Lion_42',
    category: 'success',
    title: 'Week 2 Progress - Already seeing improvement!',
    content: 'Just wanted to share that after 2 weeks of following the plan consistently, I\'m already noticing better morning erections and improved confidence. The kegel exercises really make a difference. Keep going everyone!',
    likes: 24,
    replies: 8,
    timeAgo: '2 hours ago',
    isLiked: false,
    comments: [
      { id: 1, author: 'Anonymous_Tiger_55', content: 'This is so motivating! I just started yesterday.', timeAgo: '1 hour ago', likes: 5 },
      { id: 2, author: 'Anonymous_Bear_12', content: 'Same here! Week 2 was when I noticed changes too.', timeAgo: '45 min ago', likes: 3 },
    ],
  },
  {
    id: 2,
    author: 'Anonymous_Eagle_17',
    category: 'question',
    title: 'How long before I see results?',
    content: 'I just started the program yesterday. How long did it take for you all to start seeing noticeable improvements? Any tips for staying motivated during the first week?',
    likes: 15,
    replies: 12,
    timeAgo: '5 hours ago',
    isLiked: false,
    comments: [
      { id: 1, author: 'Anonymous_Wolf_33', content: 'Give it at least 2 weeks. Consistency is key!', timeAgo: '4 hours ago', likes: 8 },
      { id: 2, author: 'Anonymous_Hawk_21', content: 'I saw first results around day 10. Stay patient!', timeAgo: '3 hours ago', likes: 6 },
      { id: 3, author: 'Anonymous_Fox_44', content: 'Track your progress daily - it helps with motivation.', timeAgo: '2 hours ago', likes: 4 },
    ],
  },
  {
    id: 3,
    author: 'Anonymous_Wolf_88',
    category: 'tip',
    title: 'Meditation really helps with anxiety',
    content: 'I was skeptical about the meditation sessions but they really do help with performance anxiety. Try doing them before bed for better sleep quality too. The 10-minute deep relaxation one is my favorite.',
    likes: 31,
    replies: 5,
    timeAgo: '1 day ago',
    isLiked: true,
    comments: [
      { id: 1, author: 'Anonymous_Deer_77', content: 'Which meditation do you recommend for beginners?', timeAgo: '20 hours ago', likes: 2 },
      { id: 2, author: 'Anonymous_Wolf_88', content: 'Start with Quick Calm - its only 3 minutes!', timeAgo: '18 hours ago', likes: 5 },
    ],
  },
  {
    id: 4,
    author: 'Anonymous_Hawk_55',
    category: 'discussion',
    title: 'Best time to do the exercises?',
    content: 'When do you guys prefer doing the exercises - morning or evening? I find mornings work better for me because I have more energy, but curious what others think.',
    likes: 18,
    replies: 14,
    timeAgo: '1 day ago',
    isLiked: false,
    comments: [
      { id: 1, author: 'Anonymous_Owl_99', content: 'Evening for me - helps me relax before bed.', timeAgo: '23 hours ago', likes: 4 },
      { id: 2, author: 'Anonymous_Panther_66', content: 'Morning gang! Sets a positive tone for the day.', timeAgo: '22 hours ago', likes: 7 },
    ],
  },
  {
    id: 5,
    author: 'Anonymous_Bear_33',
    category: 'success',
    title: '30 days complete - My transformation',
    content: 'Just finished the full 30-day program and the difference is incredible. My confidence is through the roof. I went from barely lasting 2 minutes to over 10 minutes consistently. This program works if you stick with it!',
    likes: 67,
    replies: 23,
    timeAgo: '2 days ago',
    isLiked: true,
    comments: [
      { id: 1, author: 'Anonymous_Lion_42', content: 'Incredible progress! Any specific exercises that helped most?', timeAgo: '1 day ago', likes: 12 },
      { id: 2, author: 'Anonymous_Bear_33', content: 'The reverse kegels and breathing exercises were game changers!', timeAgo: '1 day ago', likes: 15 },
      { id: 3, author: 'Anonymous_Tiger_88', content: 'This gives me so much hope. Starting today!', timeAgo: '20 hours ago', likes: 8 },
    ],
  },
  {
    id: 6,
    author: 'Anonymous_Phoenix_11',
    category: 'question',
    title: 'Is it normal to feel sore after kegels?',
    content: 'I\'ve been doing the kegel exercises for 3 days now and I feel a bit sore in the pelvic area. Is this normal or am I doing something wrong?',
    likes: 22,
    replies: 9,
    timeAgo: '3 days ago',
    isLiked: false,
    comments: [
      { id: 1, author: 'Anonymous_Eagle_17', content: 'Totally normal! Your muscles are working. Just dont overdo it.', timeAgo: '3 days ago', likes: 10 },
      { id: 2, author: 'Anonymous_Wolf_88', content: 'Take rest days if needed. Quality over quantity!', timeAgo: '2 days ago', likes: 6 },
    ],
  },
  {
    id: 7,
    author: 'Anonymous_Dragon_99',
    category: 'tip',
    title: 'Combine exercises with better sleep',
    content: 'I noticed much faster results when I started sleeping 7-8 hours consistently. The exercises work better when your body is well rested. Also cut down on late night screen time!',
    likes: 45,
    replies: 11,
    timeAgo: '3 days ago',
    isLiked: false,
    comments: [
      { id: 1, author: 'Anonymous_Bear_33', content: 'Sleep is so underrated. Great tip!', timeAgo: '2 days ago', likes: 8 },
    ],
  },
  {
    id: 8,
    author: 'Anonymous_Falcon_77',
    category: 'question',
    title: 'Can I do extra exercises beyond the daily plan?',
    content: 'I\'m really motivated and want to speed up my progress. Is it okay to do more exercises than what\'s prescribed in the daily plan, or should I stick to the schedule?',
    likes: 19,
    replies: 7,
    timeAgo: '4 days ago',
    isLiked: false,
    comments: [
      { id: 1, author: 'Anonymous_Lion_42', content: 'Stick to the plan - overtraining can actually slow progress.', timeAgo: '4 days ago', likes: 11 },
      { id: 2, author: 'Anonymous_Hawk_55', content: 'Rest is part of the process. Trust the program!', timeAgo: '3 days ago', likes: 7 },
    ],
  },
  {
    id: 9,
    author: 'Anonymous_Storm_44',
    category: 'success',
    title: 'Day 14 check-in - feeling more confident',
    content: 'Halfway through the program and already feeling more confident. The combination of exercises and meditation is really helping with my anxiety. My partner has noticed the difference too!',
    likes: 38,
    replies: 15,
    timeAgo: '5 days ago',
    isLiked: false,
    comments: [
      { id: 1, author: 'Anonymous_Phoenix_11', content: 'Thats amazing! Keep it up!', timeAgo: '5 days ago', likes: 5 },
      { id: 2, author: 'Anonymous_Eagle_17', content: 'Partner noticing is the best validation!', timeAgo: '4 days ago', likes: 9 },
    ],
  },
  {
    id: 10,
    author: 'Anonymous_Thunder_22',
    category: 'discussion',
    title: 'Anyone else struggle with consistency?',
    content: 'I keep starting and stopping the program. Any tips for building a consistent routine? I really want to complete the full 30 days this time.',
    likes: 28,
    replies: 18,
    timeAgo: '6 days ago',
    isLiked: false,
    comments: [
      { id: 1, author: 'Anonymous_Dragon_99', content: 'Set a daily reminder on your phone. Same time every day!', timeAgo: '6 days ago', likes: 12 },
      { id: 2, author: 'Anonymous_Bear_33', content: 'Start with just 5 minutes. Small wins build momentum.', timeAgo: '5 days ago', likes: 14 },
      { id: 3, author: 'Anonymous_Wolf_88', content: 'Find an accountability partner or post daily here!', timeAgo: '5 days ago', likes: 8 },
    ],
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
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [newComment, setNewComment] = useState('');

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
    if (selectedPost && selectedPost.id === postId) {
      setSelectedPost(prev => prev ? {
        ...prev,
        likes: prev.isLiked ? prev.likes - 1 : prev.likes + 1,
        isLiked: !prev.isLiked,
      } : null);
    }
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
      comments: [],
    };
    
    setPosts(prev => [newPost, ...prev]);
    setNewPostTitle('');
    setNewPostContent('');
    setShowNewPost(false);
  };

  const handleAddComment = () => {
    if (!newComment.trim() || !selectedPost) return;
    
    const comment: Comment = {
      id: selectedPost.comments.length + 1,
      author: user?.name || 'Anonymous_User',
      content: newComment,
      timeAgo: 'Just now',
      likes: 0,
    };
    
    setPosts(prev => prev.map(post => {
      if (post.id === selectedPost.id) {
        return {
          ...post,
          comments: [...post.comments, comment],
          replies: post.replies + 1,
        };
      }
      return post;
    }));
    
    setSelectedPost(prev => prev ? {
      ...prev,
      comments: [...prev.comments, comment],
      replies: prev.replies + 1,
    } : null);
    
    setNewComment('');
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'success': return 'bg-green-100 text-green-700';
      case 'question': return 'bg-blue-100 text-blue-700';
      case 'tip': return 'bg-amber-100 text-amber-700';
      default: return 'bg-purple-100 text-purple-700';
    }
  };

  // Post Detail View
  if (selectedPost) {
    return (
      <div className="min-h-screen bg-background pb-24">
        <div className="bg-card border-b border-border px-4 py-3 flex items-center gap-3">
          <button 
            onClick={() => setSelectedPost(null)}
            className="p-2 -ml-2 text-muted-foreground hover:text-foreground"
            data-testid="button-back"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="font-bold text-foreground">Post Details</h1>
        </div>

        <div className="px-4 py-4">
          <div className="bg-card border border-border rounded-xl p-4 mb-4">
            <div className="flex items-center gap-2 mb-3">
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${getCategoryColor(selectedPost.category)}`}>
                {selectedPost.category}
              </span>
              <span className="text-xs text-muted-foreground">{selectedPost.timeAgo}</span>
            </div>
            
            <h2 className="text-lg font-bold text-foreground mb-2">{selectedPost.title}</h2>
            <p className="text-sm text-muted-foreground mb-4">{selectedPost.content}</p>
            
            <div className="flex items-center justify-between pt-3 border-t border-border">
              <span className="text-xs text-muted-foreground">{selectedPost.author}</span>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => handleLike(selectedPost.id)}
                  className={`flex items-center gap-1 text-sm ${selectedPost.isLiked ? 'text-primary' : 'text-muted-foreground'}`}
                  data-testid="button-like-post"
                >
                  <ThumbsUp size={16} fill={selectedPost.isLiked ? 'currentColor' : 'none'} />
                  {selectedPost.likes}
                </button>
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MessageSquare size={16} />
                  {selectedPost.replies}
                </span>
              </div>
            </div>
          </div>

          <h3 className="font-bold text-foreground mb-3">Comments ({selectedPost.comments.length})</h3>
          
          <div className="space-y-3 mb-4">
            {selectedPost.comments.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">No comments yet. Be the first to comment!</p>
            ) : (
              selectedPost.comments.map(comment => (
                <div key={comment.id} className="bg-card border border-border rounded-xl p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-foreground">{comment.author}</span>
                    <span className="text-xs text-muted-foreground">{comment.timeAgo}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{comment.content}</p>
                  <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                    <ThumbsUp size={12} />
                    {comment.likes}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="fixed bottom-16 left-0 right-0 bg-card border-t border-border px-4 py-3">
          <div className="flex gap-2 max-w-2xl mx-auto">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
              placeholder="Write a comment..."
              className="flex-1 bg-muted rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              data-testid="input-comment"
            />
            <Button 
              onClick={handleAddComment} 
              className="bg-primary text-white rounded-xl px-4"
              disabled={!newComment.trim()}
              data-testid="button-send-comment"
            >
              <Send size={20} />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Main Community View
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
            className="bg-card border border-border rounded-xl p-4 cursor-pointer hover:border-primary/50 transition-colors"
            onClick={() => setSelectedPost(post)}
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
                  onClick={(e) => { e.stopPropagation(); handleLike(post.id); }}
                  className={`flex items-center gap-1 text-sm ${post.isLiked ? 'text-primary' : 'text-muted-foreground'}`}
                  data-testid={`button-like-${post.id}`}
                >
                  <ThumbsUp size={16} fill={post.isLiked ? 'currentColor' : 'none'} />
                  {post.likes}
                </button>
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MessageSquare size={16} />
                  {post.replies}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

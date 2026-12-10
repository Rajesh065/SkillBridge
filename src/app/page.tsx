"use client";

import { useState } from "react";
import { MessageCircle, Share2, Bookmark, MoreHorizontal, ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";

type Post = {
  id: number;
  author: string;
  role: string;
  avatar: string;
  time: string;
  content: string;
  likes: number;
  comments: number;
  liked: boolean;
};

const initialPosts: Post[] = [
  {
    id: 1,
    author: "Arjun Mehta",
    role: "Senior Frontend Engineer @ Stripe",
    avatar: "AM",
    time: "2h ago",
    content: "Just shipped a major performance upgrade that cut our LCP by 40%. Key takeaway: measure first, optimize second. The biggest wins came from image optimization and reducing main-thread work. Happy to share the playbook if anyone is interested!",
    likes: 248,
    comments: 37,
    liked: false,
  },
  {
    id: 2,
    author: "Sneha Patel",
    role: "Product Manager | Ex-Google",
    avatar: "SP",
    time: "5h ago",
    content: "Hiring 2 Product Designers for our early-stage fintech startup. Looking for people who care deeply about craft and have shipped 0→1 products. Remote-friendly (India + SEA). Drop a comment or DM if interested — happy to chat!",
    likes: 189,
    comments: 56,
    liked: true,
  },
  {
    id: 3,
    author: "Rahul Verma",
    role: "Engineering Manager @ Razorpay",
    avatar: "RV",
    time: "Yesterday",
    content: "Unpopular opinion: Most 'system design' interviews test memorization more than actual design ability. What if we instead asked candidates to evolve an existing system under realistic constraints? Curious what others think.",
    likes: 512,
    comments: 94,
    liked: false,
  },
  {
    id: 4,
    author: "Ananya Iyer",
    role: "UX Researcher",
    avatar: "AI",
    time: "1d ago",
    content: "Finished a 3-week research sprint on how Indian users discover jobs. Biggest insight: trust signals (company reviews, salary transparency, employee posts) matter more than flashy branding. Building in public — more findings coming soon.",
    likes: 176,
    comments: 28,
    liked: false,
  },
];

function FeedContent() {
  const [posts, setPosts] = useState(initialPosts);
  const [newPost, setNewPost] = useState("");
  const { user } = useAuth();

  const toggleLike = (id: number) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  const createPost = () => {
    if (!newPost.trim()) return;
    const post: Post = {
      id: Date.now(),
      author: user?.name ?? "You",
      role: user?.headline ?? "Member",
      avatar: user?.avatar ?? "ME",
      time: "Just now",
      content: newPost.trim(),
      likes: 0,
      comments: 0,
      liked: false,
    };
    setPosts([post, ...posts]);
    setNewPost("");
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex gap-3">
          <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-sm font-semibold text-white">
            {user?.avatar ?? "ME"}
          </div>
          <div className="flex-1">
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="Share an update, insight, or opportunity..."
              rows={3}
              className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />
            <div className="mt-3 flex items-center justify-between">
              <p className="text-xs text-slate-400">Visible to your network</p>
              <button
                onClick={createPost}
                disabled={!newPost.trim()}
                className="rounded-full bg-blue-600 px-5 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 disabled:opacity-50"
              >
                Post
              </button>
            </div>
          </div>
        </div>
      </div>

      {posts.map((post) => (
        <article key={post.id} className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold text-slate-700">
                  {post.avatar}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{post.author}</p>
                  <p className="text-xs text-slate-500">{post.role}</p>
                  <p className="text-xs text-slate-400">{post.time}</p>
                </div>
              </div>
              <button className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100">
                <MoreHorizontal className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-800">
              {post.content}
            </p>
          </div>
          <div className="flex items-center justify-between border-t border-slate-100 px-4 py-2 text-xs text-slate-500">
            <span>{post.likes} likes</span>
            <span>{post.comments} comments</span>
          </div>
          <div className="flex border-t border-slate-100">
            <button
              onClick={() => toggleLike(post.id)}
              className={cn(
                "flex flex-1 items-center justify-center gap-2 py-2.5 text-sm font-medium transition hover:bg-slate-50",
                post.liked ? "text-blue-600" : "text-slate-600"
              )}
            >
              <ThumbsUp className={cn("h-4 w-4", post.liked && "fill-current")} />
              Like
            </button>
            <button className="flex flex-1 items-center justify-center gap-2 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50">
              <MessageCircle className="h-4 w-4" />
              Comment
            </button>
            <button className="flex flex-1 items-center justify-center gap-2 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50">
              <Share2 className="h-4 w-4" />
              Share
            </button>
            <button className="flex flex-1 items-center justify-center gap-2 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50">
              <Bookmark className="h-4 w-4" />
              Save
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function FeedPage() {
  return (
    <ProtectedRoute allowedRoles={["professional"]}>
      <FeedContent />
    </ProtectedRoute>
  );
}

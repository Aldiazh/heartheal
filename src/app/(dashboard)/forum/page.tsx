'use client';

import { useState, useEffect } from 'react';
import { Heart, MessageCircle, Plus, X, Shield, Send } from 'lucide-react';
import { ForumPost, ForumComment } from '@/types';

const STORAGE_KEY = 'heartheal_forum_posts';

const SAMPLE_POSTS: ForumPost[] = [
  {
    id: '1',
    user_id: 'system',
    username: 'Anonim',
    content: 'Hari ini aku coba teknik 5-4-3-2-1 grounding pas panik di sekolah. Dan... works! Aku jadi lebih tenang. Sharing aja sih, mungkin bisa dicoba juga. 💪',
    status: 'approved',
    is_anonymous: true,
    created_at: new Date(Date.now() - 86400000).toISOString(),
    likes: 12,
    comments: [],
  },
  {
    id: '2',
    user_id: 'system',
    username: 'Healer_17',
    content: 'Gimana sih cara handle kalau ortu terus-terusan nge-bandain aku sama kakak? Aku tau mereka sayang, tapi rasanya sakit banget. 🥲',
    status: 'approved',
    is_anonymous: false,
    created_at: new Date(Date.now() - 172800000).toISOString(),
    likes: 24,
    comments: [],
  },
  {
    id: '3',
    user_id: 'system',
    username: 'Anonim',
    content: 'Reminder buat semua: It\'s okay to not okay. Kamu nggak harus sempurna. Yang penting kamu berusaha. Dan berusaha itu termasuk minta tolong. ❤️',
    status: 'approved',
    is_anonymous: true,
    created_at: new Date(Date.now() - 259200000).toISOString(),
    likes: 56,
    comments: [],
  },
];

export default function ForumPage() {
  const [posts, setPosts] = useState<ForumPost[]>(SAMPLE_POSTS);
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPostContent, setNewPostContent] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [expandedPost, setExpandedPost] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setPosts([...JSON.parse(stored), ...SAMPLE_POSTS]);
    }
  }, []);

  const submitPost = () => {
    if (!newPostContent.trim()) return;

    const post: ForumPost = {
      id: Date.now().toString(),
      user_id: 'local',
      username: isAnonymous ? 'Anonim' : 'Kamu',
      content: newPostContent.trim(),
      status: 'approved',
      is_anonymous: isAnonymous,
      created_at: new Date().toISOString(),
      likes: 0,
      comments: [],
    };

    const updated = [post, ...posts];
    setPosts(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setNewPostContent('');
    setShowNewPost(false);
  };

  const toggleLike = (postId: string) => {
    setPosts(posts.map(p =>
      p.id === postId ? { ...p, likes: (p.likes || 0) + 1 } : p
    ));
  };

  const addComment = (postId: string) => {
    if (!commentText.trim()) return;

    const comment: ForumComment = {
      id: Date.now().toString(),
      post_id: postId,
      user_id: 'local',
      username: 'Kamu',
      content: commentText.trim(),
      is_anonymous: false,
      created_at: new Date().toISOString(),
    };

    setPosts(posts.map(p =>
      p.id === postId
        ? { ...p, comments: [...(p.comments || []), comment] }
        : p
    ));
    setCommentText('');
  };

  const formatTime = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return 'Baru saja';
    if (hours < 24) return `${hours} jam lalu`;
    const days = Math.floor(hours / 24);
    return `${days} hari lalu`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Forum Komunitas</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Kamu tidak sendirian ❤️</p>
        </div>
        <button
          onClick={() => setShowNewPost(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Tulis
        </button>
      </div>

      <div className="bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 rounded-xl p-4">
        <div className="flex items-start gap-2">
          <Shield className="w-5 h-5 text-teal-600 dark:text-teal-400 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm text-teal-800 dark:text-teal-300 font-medium">Pedoman Komunitas</p>
            <p className="text-xs text-teal-700 dark:text-teal-400 mt-1">
              Forum ini dimoderasi oleh psikolog. Bersikaplah supportive dan hormati semua anggota.
              Posts yang mengandung konten berbahaya akan ditolak.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {posts.map(post => (
          <div key={post.id} className="card">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-300 to-lavender-300 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-medium text-sm">
                  {post.is_anonymous ? '?' : (post.username?.[0] || 'U')}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-800 dark:text-gray-200">{post.username}</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">• {formatTime(post.created_at)}</span>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mt-2 text-sm leading-relaxed whitespace-pre-wrap">
                  {post.content}
                </p>

                <div className="flex items-center gap-4 mt-3">
                  <button
                    onClick={() => toggleLike(post.id)}
                    className="flex items-center gap-1 text-gray-400 hover:text-primary-500 transition text-sm"
                  >
                    <Heart className="w-4 h-4" />
                    <span>{post.likes || 0}</span>
                  </button>
                  <button
                    onClick={() => setExpandedPost(expandedPost === post.id ? null : post.id)}
                    className="flex items-center gap-1 text-gray-400 hover:text-primary-500 transition text-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.comments?.length || 0}</span>
                  </button>
                </div>

                {expandedPost === post.id && (
                  <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 space-y-3">
                    {post.comments?.map(comment => (
                      <div key={comment.id} className="flex items-start gap-2">
                        <div className="w-6 h-6 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-xs text-primary-600 dark:text-primary-400">
                            {comment.username?.[0] || 'U'}
                          </span>
                        </div>
                        <div>
                          <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{comment.username}</span>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{comment.content}</p>
                        </div>
                      </div>
                    ))}
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        placeholder="Tulis komentar..."
                        className="flex-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 rounded-lg text-sm border-0 focus:ring-2 focus:ring-primary-100 dark:focus:ring-primary-800 outline-none text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') addComment(post.id);
                        }}
                      />
                      <button
                        onClick={() => addComment(post.id)}
                        disabled={!commentText.trim()}
                        className="w-8 h-8 bg-primary-500 text-white rounded-lg flex items-center justify-center hover:bg-primary-600 transition disabled:opacity-50"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showNewPost && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md p-6 animate-slide-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Tulis Post</h2>
              <button
                onClick={() => setShowNewPost(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <textarea
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  className="input-field resize-none"
                  rows={4}
                  placeholder="Ceritakan pengalamanmu atau beri semangat untuk yang lain..."
                  maxLength={500}
                />
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 text-right">
                  {newPostContent.length}/500
                </p>
              </div>

              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="w-4 h-4 text-primary-500 rounded"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Post sebagai anonim</span>
                </label>
              </div>

              <div className="bg-amber-50 dark:bg-amber-950/50 rounded-xl p-3">
                <p className="text-xs text-amber-700 dark:text-amber-400">
                  ⚠️ Post akan ditinjau oleh moderator sebelum dipublikasikan.
                </p>
              </div>

              <button
                onClick={submitPost}
                disabled={!newPostContent.trim()}
                className="btn-primary w-full"
              >
                Kirim
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

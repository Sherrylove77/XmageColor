import React, { useState } from 'react';
import { Users, MessageSquare, Heart, Send, Plus, TrendingUp, Calendar } from 'lucide-react';
import { communityPosts } from '../data/mockData';
import { useAuthStore } from '../stores/useAuthStore';

export const Community: React.FC = () => {
  const { isAuthenticated } = useAuthStore();
  const [newPost, setNewPost] = useState('');
  const [posts, setPosts] = useState(communityPosts);

  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.trim()) return;

    const post = {
      id: Date.now().toString(),
      userId: 'user-1',
      username: 'You',
      content: newPost,
      likes: 0,
      createdAt: new Date(),
    };

    setPosts([post, ...posts]);
    setNewPost('');
  };

  const handleLike = (postId: string) => {
    setPosts(posts.map(p => 
      p.id === postId ? { ...p, likes: p.likes + 1 } : p
    ));
  };

  return (
    <div className="min-h-screen bg-cream-50 pb-20 md:pb-0">
      {/* Header */}
      <div className="bg-gradient-to-br from-accent-500 to-accent-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users size={48} className="text-white" />
            </div>
            <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-4 animate-slide-up">
              Community
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Connect with fellow language learners from around the world
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <section className="py-8 -mt-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-accent-500">15K</p>
              <p className="text-gray-600 text-sm">Active Members</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-accent-500">500+</p>
              <p className="text-gray-600 text-sm">Daily Posts</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-accent-500">50+</p>
              <p className="text-gray-600 text-sm">Languages</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Create Post */}
        {isAuthenticated && (
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 animate-slide-up">
            <form onSubmit={handleSubmitPost}>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">U</span>
                </div>
                <div className="flex-1">
                  <textarea
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                    placeholder="Share your language learning journey..."
                    className="w-full resize-none border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                    rows={3}
                  />
                  <div className="flex justify-end mt-4">
                    <button
                      type="submit"
                      disabled={!newPost.trim()}
                      className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200 disabled:opacity-50"
                    >
                      <Send size={20} />
                      Post
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        )}

        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.map((post, index) => (
            <div
              key={post.id}
              className="bg-white rounded-2xl shadow-lg p-6 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-accent-400 to-accent-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">{post.username.charAt(0)}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-accent-500">{post.username}</span>
                    <span className="text-sm text-gray-500">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">{post.content}</p>
                  <div className="flex items-center gap-6">
                    <button
                      onClick={() => handleLike(post.id)}
                      className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors duration-200"
                    >
                      <Heart size={20} />
                      <span>{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-2 text-gray-600 hover:text-primary-500 transition-colors duration-200">
                      <MessageSquare size={20} />
                      <span>Comment</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

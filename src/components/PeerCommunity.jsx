import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from './Sidebar';
import Header from './Header';
import { Search, Plus, Heart, MessageCircle, Share, TrendingUp } from 'lucide-react';

const PeerCommunity = ({ user, onLogout }) => {
  const [posts, setPosts] = useState([]);
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', content: '', tags: '' });

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get('/api/community');
      setPosts(response.data);
    } catch (error) {
      console.error('Failed to fetch posts:', error);
    }
  };

  const createPost = async () => {
    try {
      const postData = {
        title: newPost.title,
        content: newPost.content,
        tags: newPost.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
      };

      await axios.post('/api/community', postData);
      setNewPost({ title: '', content: '', tags: '' });
      setShowNewPost(false);
      fetchPosts();
    } catch (error) {
      console.error('Failed to create post:', error);
    }
  };

  const trendingTopics = [
    { topic: 'anxiety', count: 45 },
    { topic: 'exams', count: 32 },
    { topic: 'hostel', count: 28 },
    { topic: 'stress', count: 38 },
    { topic: 'social-anxiety', count: 22 },
    { topic: 'homesick', count: 19 }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar user={user} onLogout={onLogout} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={user} />
        
        <main className="flex-1 overflow-y-auto">
          {/* Hero Section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 px-6">
            <div className="max-w-6xl mx-auto">
              <h1 className="text-3xl font-bold mb-2">Peer Support Community - साथी समुदाय</h1>
              <p className="text-blue-100 mb-8 max-w-2xl">
                Connect anonymously, share experiences, and support each other's mental wellness journey
              </p>
              
              <div className="flex items-center space-x-4 max-w-2xl">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 h-5 w-5 text-blue-300" />
                  <input
                    type="text"
                    placeholder="Search posts, topics, or experiences..."
                    className="w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-blue-400 rounded-lg text-white placeholder-blue-200 focus:ring-2 focus:ring-blue-300 focus:border-transparent"
                  />
                </div>
                <button
                  onClick={() => setShowNewPost(true)}
                  className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 flex items-center space-x-2"
                >
                  <Plus className="h-5 w-5" />
                  <span>Share Your Story</span>
                </button>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-3 space-y-6">
                {/* Filter Tabs */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-6">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium">
                        All Posts (3)
                      </button>
                      <button className="text-gray-600 hover:text-gray-900 px-4 py-2">
                        Trending (12)
                      </button>
                      <button className="text-gray-600 hover:text-gray-900 px-4 py-2">
                        Recent (8)
                      </button>
                      <button className="text-gray-600 hover:text-gray-900 px-4 py-2">
                        Helpful (15)
                      </button>
                    </div>
                  </div>
                </div>

                {/* Posts */}
                {posts.map((post) => (
                  <div key={post.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 font-medium text-sm">{post.username.charAt(0)}</span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{post.username}</p>
                          <p className="text-sm text-gray-500">{new Date(post.created_at).toRelativeTimeString || '2 hours ago'}</p>
                        </div>
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold text-gray-900 mb-3">{post.title}</h3>
                    <p className="text-gray-700 mb-4">{post.content}</p>

                    {post.tags && post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.map((tag, index) => (
                          <span key={index} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-6">
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-red-500">
                          <Heart className="h-5 w-5" />
                          <span>{post.likes}</span>
                        </button>
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-500">
                          <MessageCircle className="h-5 w-5" />
                          <span>{post.replies}</span>
                        </button>
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-green-500">
                          <Share className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Community Stats */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                    <h3 className="font-semibold text-gray-900">Community Stats</h3>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">2,847</div>
                      <div className="text-sm text-gray-600">Active Members</div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-lg font-bold text-green-600">156</div>
                        <div className="text-xs text-gray-600">Posts Today</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-purple-600">428</div>
                        <div className="text-xs text-gray-600">Replies Today</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Trending Topics */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5" />
                    <span>Trending Topics</span>
                  </h3>
                  
                  <div className="space-y-3">
                    {trendingTopics.map((topic, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                          <span className="text-gray-700">#{topic.topic}</span>
                        </div>
                        <span className="text-gray-500 text-sm">{topic.count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* New Post Modal */}
          {showNewPost && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Share Your Story</h3>
                
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Post title..."
                    value={newPost.title}
                    onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  
                  <textarea
                    placeholder="Share your experience..."
                    rows="4"
                    value={newPost.content}
                    onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  
                  <input
                    type="text"
                    placeholder="Tags (comma separated)..."
                    value={newPost.tags}
                    onChange={(e) => setNewPost({...newPost, tags: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="flex space-x-4 mt-6">
                  <button
                    onClick={createPost}
                    className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700"
                  >
                    Share Post
                  </button>
                  <button
                    onClick={() => setShowNewPost(false)}
                    className="flex-1 bg-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default PeerCommunity;
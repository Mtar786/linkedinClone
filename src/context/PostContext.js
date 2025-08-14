import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';

/**
 * PostContext manages the feed of posts in the LinkedIn clone. Each post
 * contains an id, the author's email and name, an optional avatar,
 * timestamp, and text content. Posts are persisted in localStorage
 * under the "posts" key. This allows the feed to persist across
 * browser sessions without a backend. In a real application, this
 * would be replaced by calls to a server or a database like
 * Firebase Firestore.
 */
const PostContext = createContext();

export const PostProvider = ({ children }) => {
  const { user } = useAuth();
  const [posts, setPosts] = useState(() => {
    const stored = localStorage.getItem('posts');
    return stored ? JSON.parse(stored) : [];
  });

  // Persist posts whenever they change.
  useEffect(() => {
    localStorage.setItem('posts', JSON.stringify(posts));
  }, [posts]);

  /**
   * Add a new post to the feed. Requires a logged in user. The
   * content string is trimmed and ignored if empty. A timestamp
   * (ISO string) is attached to each post so that the feed can be
   * sorted chronologically. Posts appear with the most recent first.
   */
  const addPost = (content) => {
    if (!user) return;
    const text = content.trim();
    if (!text) return;
    const newPost = {
      id: Date.now().toString(),
      authorEmail: user.email,
      authorName: user.name,
      authorHeadline: user.headline || '',
      authorAvatar: user.avatar || '',
      timestamp: new Date().toISOString(),
      content: text,
    };
    setPosts((prev) => [newPost, ...prev]);
  };

  /**
   * Fetch posts authored by the current user. Useful for displaying
   * posts in the profile page. Returns all posts if no user is
   * authenticated.
   */
  const getPostsByUser = (email) => {
    return posts.filter((post) => post.authorEmail === email);
  };

  return (
    <PostContext.Provider value={{ posts, addPost, getPostsByUser }}>
      {children}
    </PostContext.Provider>
  );
};

export const usePosts = () => {
  const context = useContext(PostContext);
  if (!context) {
    throw new Error('usePosts must be used within a PostProvider');
  }
  return context;
};
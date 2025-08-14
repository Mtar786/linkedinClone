import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { usePosts } from '../context/PostContext';
import Post from './Post';
import '../styles/feed.css';

/**
 * Feed component renders the post creation form and the list of posts.
 * Users can write a post in a textarea and submit it. The posts are
 * displayed in reverse chronological order, with the latest post
 * appearing first. Each post is rendered by the Post component.
 */
const Feed = () => {
  const { user } = useAuth();
  const { posts, addPost } = usePosts();
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    addPost(content);
    setContent('');
  };

  return (
    <section className="feed">
      {user && (
        <div className="card post-form mb-4">
          <form onSubmit={handleSubmit} className="flex flex-col">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Start a post…"
              rows={3}
              className="textarea"
            />
            <div className="flex justify-between items-center mt-2">
              <span className="text-gray text-sm">
                {content.trim().length} / 280
              </span>
              <button type="submit" className="btn-primary" disabled={!content.trim()}>
                Post
              </button>
            </div>
          </form>
        </div>
      )}
      {posts.length === 0 ? (
        <p className="text-gray">No posts yet. Start by writing something!</p>
      ) : (
        posts.map((post) => <Post key={post.id} post={post} />)
      )}
    </section>
  );
};

export default Feed;
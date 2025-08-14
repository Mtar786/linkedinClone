import React, { useState } from 'react';
import Header from '../components/Header';
import Post from '../components/Post';
import { useAuth } from '../context/AuthContext';
import { usePosts } from '../context/PostContext';
import '../styles/profile.css';

/**
 * Profile page displays the currently authenticated user's details and
 * allows them to update their headline, bio and avatar URL. It
 * also lists all posts authored by the user. This simple
 * implementation stores profile data in localStorage; a real
 * application would persist these changes to a database.
 */
const Profile = () => {
  const { user, updateProfile } = useAuth();
  const { getPostsByUser } = usePosts();
  const [formData, setFormData] = useState({
    headline: user?.headline || '',
    bio: user?.bio || '',
    avatar: user?.avatar || '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setMessage('Profile updated successfully');
    setTimeout(() => setMessage(''), 3000);
  };

  if (!user) return null;

  const posts = getPostsByUser(user.email);

  return (
    <div>
      <Header />
      <main className="container mt-4">
        <div className="profile-grid">
          <div className="card p-4">
            <h2 className="mb-2">Your Profile</h2>
            <form onSubmit={handleSubmit} className="flex flex-col">
              <label className="text-sm mb-1">Headline</label>
              <input
                type="text"
                name="headline"
                value={formData.headline}
                onChange={handleChange}
                className="input mb-2"
                placeholder="e.g. Software Engineer"
              />
              <label className="text-sm mb-1">Bio</label>
              <textarea
                name="bio"
                rows={3}
                value={formData.bio}
                onChange={handleChange}
                className="input mb-2"
                placeholder="Tell us about yourself"
              />
              <label className="text-sm mb-1">Avatar URL</label>
              <input
                type="url"
                name="avatar"
                value={formData.avatar}
                onChange={handleChange}
                className="input mb-2"
                placeholder="Link to an image file"
              />
              <button type="submit" className="btn-primary mt-2">Update Profile</button>
              {message && <p className="text-sm text-gray mt-1">{message}</p>}
            </form>
          </div>
          <div className="posts-section">
            <h2 className="mb-2">Your Posts</h2>
            {posts.length === 0 ? (
              <p className="text-gray">You haven't posted anything yet.</p>
            ) : (
              posts.map((post) => <Post key={post.id} post={post} />)
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
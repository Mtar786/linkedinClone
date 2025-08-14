import React from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/sidebar.css';

/**
 * Sidebar component displays the current user's basic profile
 * information and some placeholder widgets. In a complete
 * implementation you might list profile viewers, trending topics,
 * or connection suggestions. This component illustrates how the
 * sidebar can be structured.
 */
const Sidebar = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <aside className="sidebar">
      <div className="card profile-card">
        <div className="avatar-wrapper">
          {user.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={user.avatar} alt="avatar" className="avatar" />
          ) : (
            <div className="avatar-placeholder">{user.name[0].toUpperCase()}</div>
          )}
        </div>
        <h2 className="name">{user.name}</h2>
        {user.headline && <p className="headline text-gray">{user.headline}</p>}
        {user.bio && <p className="bio text-gray">{user.bio}</p>}
      </div>
      <div className="card widget-card mt-4">
        <h3 className="text-lg mb-2">Suggestions</h3>
        <ul className="suggestions-list">
          <li>Check out the latest posts</li>
          <li>Update your profile</li>
          <li>Connect with colleagues</li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
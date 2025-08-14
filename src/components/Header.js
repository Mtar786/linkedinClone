import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import '../styles/header.css';

/**
 * Header component containing the main navigation bar. It shows
 * navigation links to the home page and the profile page when a user
 * is logged in, as well as a sign out button. When no user is
 * authenticated, the header remains minimal.
 */
const Header = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = () => {
    signOut();
    navigate('/login');
  };

  return (
    <header className="header shadow">
      <div className="container flex items-center justify-between">
        <Link to={user ? '/' : '/login'} className="logo">
          <strong>LinkedIn Clone</strong>
        </Link>
        {user && (
          <nav className="nav flex items-center">
            <Link to="/" className="nav-item">Home</Link>
            <Link to="/profile" className="nav-item">Profile</Link>
            <button type="button" onClick={handleSignOut} className="nav-item button-link">
              Sign out
            </button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
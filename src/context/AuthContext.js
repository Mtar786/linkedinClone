import React, { createContext, useContext, useState, useEffect } from 'react';

/**
 * AuthContext manages the authentication state for the LinkedIn clone.
 * Users can sign up, sign in and sign out. For demo purposes, users
 * are persisted to localStorage. In a production application, this
 * would be replaced by calls to a backend or an authentication
 * provider such as Firebase or Auth0. The context exposes the
 * currently authenticated user and helpers for authentication flows.
 */
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Load the authenticated user from localStorage on initial mount.
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('currentUser');
    return stored ? JSON.parse(stored) : null;
  });

  // Persist the current user in localStorage whenever it changes.
  useEffect(() => {
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [user]);

  /**
   * Sign up a new user.
   *
   * Creates a user object and stores it in a "users" array in localStorage.
   * The function returns an error string if a user with the same email
   * already exists. Otherwise it signs the user in immediately.
   */
  const signUp = ({ name, email, password }) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const existing = users.find((u) => u.email === email);
    if (existing) {
      return 'A user with this email already exists.';
    }
    const newUser = {
      name,
      email,
      password,
      headline: '',
      bio: '',
      avatar: '',
    };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    setUser({ ...newUser, password: undefined });
    return null;
  };

  /**
   * Sign in an existing user.
   *
   * Looks up the email in the stored users list. If the user exists and the
   * password matches, the user is signed in. Otherwise an error string
   * is returned.
   */
  const signIn = ({ email, password }) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const existing = users.find((u) => u.email === email);
    if (!existing) {
      return 'No account found with that email.';
    }
    if (existing.password !== password) {
      return 'Incorrect password.';
    }
    // Do not store password in the user context
    const { password: pw, ...safeUser } = existing;
    setUser(safeUser);
    return null;
  };

  /**
   * Sign out the current user by clearing state and localStorage.
   */
  const signOut = () => {
    setUser(null);
  };

  /**
   * Update the current user profile. Merges the provided partial
   * attributes into the stored user record and updates both the
   * users list and the current user.
   */
  const updateProfile = (updates) => {
    if (!user) return;
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const index = users.findIndex((u) => u.email === user.email);
    if (index !== -1) {
      users[index] = { ...users[index], ...updates };
      localStorage.setItem('users', JSON.stringify(users));
      const updated = { ...users[index] };
      // Remove password from context
      const { password: pw, ...safeUser } = updated;
      setUser(safeUser);
    }
  };

  return (
    <AuthContext.Provider value={{ user, signUp, signIn, signOut, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
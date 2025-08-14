import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';

/**
 * Signup page for creating a new account. The form collects the
 * user's name, email and password. On successful registration the
 * user is automatically signed in and redirected to the home page.
 */
const Signup = () => {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirm) {
      setError('Passwords do not match.');
      return;
    }
    const errMsg = signUp({ name: formData.name, email: formData.email, password: formData.password });
    if (errMsg) {
      setError(errMsg);
    } else {
      setError('');
      navigate('/');
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card card">
        <h1 className="auth-title mb-2">Sign Up</h1>
        <form onSubmit={handleSubmit} className="flex flex-col">
          <label className="text-sm mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="input mb-2"
            required
          />
          <label className="text-sm mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="input mb-2"
            required
          />
          <label className="text-sm mb-1">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="input mb-2"
            required
          />
          <label className="text-sm mb-1">Confirm Password</label>
          <input
            type="password"
            name="confirm"
            value={formData.confirm}
            onChange={handleChange}
            className="input mb-2"
            required
          />
          {error && <p className="text-sm text-red mb-2">{error}</p>}
          <button type="submit" className="btn-primary mt-1">Create Account</button>
        </form>
        <p className="text-sm mt-2 text-gray">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
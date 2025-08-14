import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';

/**
 * Login page for existing users. Provides a simple email/password
 * form. On successful login, the user is redirected to the home
 * page. Errors are displayed below the form.
 */
const Login = () => {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errMsg = signIn(formData);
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
        <h1 className="auth-title mb-2">Sign In</h1>
        <form onSubmit={handleSubmit} className="flex flex-col">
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
          {error && <p className="text-sm text-red mb-2">{error}</p>}
          <button type="submit" className="btn-primary mt-1">Sign In</button>
        </form>
        <p className="text-sm mt-2 text-gray">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
import React, { useState } from 'react';
import { Mail, Lock, User, Sparkles, Smile } from 'lucide-react';

export default function Auth({ onLogin, users, onRegister }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const tempErrors = {};
    if (!email) tempErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) tempErrors.email = 'Email is invalid';

    if (!isLogin) {
      if (!username) tempErrors.username = 'Username is required';
      else if (username.length < 3) tempErrors.username = 'Username must be at least 3 characters';
      else if (users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
        tempErrors.username = 'Username is already taken';
      }

      if (!fullName) tempErrors.fullName = 'Full Name is required';
    }

    if (!password) tempErrors.password = 'Password is required';
    else if (password.length < 6) tempErrors.password = 'Password must be at least 6 characters';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (isLogin) {
      // Find user by email (or default test account)
      const foundUser = users.find(
        (u) => u.username === email || u.username === email.replace('@', '_')
      );
      
      // Fallback: If not found but they entered "sophia_vibe" or "sophia@vibegrid.com"
      const userToLogin = foundUser || {
        username: email.includes('@') ? email.split('@')[0] : email,
        fullName: email.includes('@') ? email.split('@')[0].toUpperCase() : email,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
        bio: 'Hey there! I am using VibeGrid ✨',
        followers: 120,
        following: 95,
        postsCount: 0
      };

      onLogin(userToLogin);
    } else {
      // Create new user account
      const newUser = {
        username: username.toLowerCase().trim(),
        fullName: fullName.trim(),
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80', // Default modern avatar
        bio: `Hey there! My name is ${fullName}. Welcome to my feed! 🚀`,
        followers: 0,
        following: 0,
        postsCount: 0
      };
      
      onRegister(newUser);
      onLogin(newUser);
    }
  };

  const handleUseDemo = () => {
    // Log in automatically with Sophia Martinez (default test user)
    const demoUser = users.find(u => u.username === 'sophia_vibe') || users[0];
    onLogin(demoUser);
  };

  return (
    <div className="auth-container">
      <div className="auth-blob auth-blob-1"></div>
      <div className="auth-blob auth-blob-2"></div>

      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">
            <div className="logo-icon">
              <Sparkles size={20} />
            </div>
            <span className="auth-logo-text">VibeGrid</span>
          </div>
          <p className="auth-subtitle">
            {isLogin ? 'Connect, Share, and Inspire. Welcome back!' : 'Join our vibrant creative community today.'}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {/* Email / Username Input */}
          <div className="form-group">
            <label className="form-label">{isLogin ? 'Username or Email' : 'Email Address'}</label>
            <div className="input-wrapper">
              <Mail className="input-icon" size={18} />
              <input
                type="text"
                placeholder={isLogin ? 'e.g. sophia_vibe' : 'e.g. sophia@vibegrid.com'}
                className={`form-input ${errors.email ? 'error' : ''}`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          {/* Full Name Input - Only for SignUp */}
          {!isLogin && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className="input-wrapper">
                <Smile className="input-icon" size={18} />
                <input
                  type="text"
                  placeholder="e.g. Sophia Martinez"
                  className={`form-input ${errors.fullName ? 'error' : ''}`}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>
              {errors.fullName && <span className="error-message">{errors.fullName}</span>}
            </div>
          )}

          {/* Username Input - Only for SignUp */}
          {!isLogin && (
            <div className="form-group">
              <label className="form-label">Username</label>
              <div className="input-wrapper">
                <User className="input-icon" size={18} />
                <input
                  type="text"
                  placeholder="e.g. sophia_vibe"
                  className={`form-input ${errors.username ? 'error' : ''}`}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              {errors.username && <span className="error-message">{errors.username}</span>}
            </div>
          )}

          {/* Password Input */}
          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="input-wrapper">
              <Lock className="input-icon" size={18} />
              <input
                type="password"
                placeholder="••••••••"
                className={`form-input ${errors.password ? 'error' : ''}`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {errors.password && <span className="error-message">{errors.password}</span>}
          </div>

          {/* Submit Button */}
          <button type="submit" className="auth-submit-btn">
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        {/* Demo Account Access for quick evaluation */}
        {isLogin && (
          <div className="demo-account-info">
            <p>💡 <strong>Quick Testing:</strong> Feel free to use the button below to instantly log in using our demo creator profile <strong>sophia_vibe</strong>.</p>
            <button
              onClick={handleUseDemo}
              style={{
                marginTop: '8px',
                color: 'var(--accent-color)',
                fontWeight: '700',
                fontSize: '12px',
                textDecoration: 'underline'
              }}
            >
              Log in with Demo Account
            </button>
          </div>
        )}

        {/* Toggle Form Type */}
        <div className="auth-toggle">
          <span>{isLogin ? "Don't have an account?" : "Already have an account?"}</span>
          <button
            type="button"
            className="auth-toggle-btn"
            onClick={() => {
              setIsLogin(!isLogin);
              setErrors({});
            }}
          >
            {isLogin ? 'Sign Up' : 'Log In'}
          </button>
        </div>
      </div>
    </div>
  );
}

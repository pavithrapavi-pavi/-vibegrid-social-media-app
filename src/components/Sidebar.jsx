import React from 'react';
import { Home, Search, Bell, PlusSquare, User, Sun, Moon, LogOut, Sparkles } from 'lucide-react';

export default function Sidebar({
  activeView,
  setActiveView,
  currentUser,
  onLogout,
  theme,
  toggleTheme,
  notificationsCount,
  onCreatePostClick
}) {
  return (
    <>
      {/* Desktop Left Sidebar */}
      <aside className="sidebar">
        <div>
          <div className="logo-container">
            <div className="logo-icon">
              <Sparkles size={20} />
            </div>
            <span className="logo-text">VibeGrid</span>
          </div>

          <nav className="nav-links">
            <div className="nav-item">
              <button
                onClick={() => setActiveView('feed')}
                className={`nav-link ${activeView === 'feed' ? 'active' : ''}`}
              >
                <Home size={22} />
                <span className="nav-text">Home</span>
              </button>
            </div>

            <div className="nav-item">
              <button
                onClick={() => setActiveView('search')}
                className={`nav-link ${activeView === 'search' ? 'active' : ''}`}
              >
                <Search size={22} />
                <span className="nav-text">Search</span>
              </button>
            </div>

            <div className="nav-item">
              <button
                onClick={() => setActiveView('notifications')}
                className={`nav-link ${activeView === 'notifications' ? 'active' : ''}`}
              >
                <Bell size={22} />
                <span className="nav-text">Notifications</span>
                {notificationsCount > 0 && (
                  <span className="nav-badge">{notificationsCount}</span>
                )}
              </button>
            </div>

            <div className="nav-item">
              <button
                onClick={onCreatePostClick}
                className="nav-link"
              >
                <PlusSquare size={22} />
                <span className="nav-text">Create Post</span>
              </button>
            </div>

            <div className="nav-item">
              <button
                onClick={() => setActiveView('profile')}
                className={`nav-link ${activeView === 'profile' ? 'active' : ''}`}
              >
                <User size={22} />
                <span className="nav-text">Profile</span>
              </button>
            </div>
          </nav>
        </div>

        <div className="sidebar-footer">
          {/* Theme Toggle */}
          <button onClick={toggleTheme} className="theme-toggle-btn-sidebar">
            {theme === 'dark' ? <Sun size={22} /> : <Moon size={22} />}
            <span className="theme-btn-text">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </button>

          {/* User Mini Profile */}
          <div className="profile-card-mini" onClick={() => setActiveView('profile')}>
            <img src={currentUser.avatar} alt={currentUser.fullName} />
            <div className="mini-profile-info">
              <span className="mini-name">{currentUser.fullName}</span>
              <span className="mini-username">@{currentUser.username}</span>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={onLogout}
            className="nav-link"
            style={{ color: 'var(--text-muted)', marginTop: '8px' }}
          >
            <LogOut size={20} />
            <span className="nav-text">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="mobile-header">
        <div className="logo-container" style={{ border: 'none', padding: 0 }} onClick={() => setActiveView('feed')}>
          <div className="logo-icon" style={{ width: '32px', height: '32px' }}>
            <Sparkles size={16} />
          </div>
          <span className="logo-text" style={{ fontSize: '18px' }}>VibeGrid</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button onClick={toggleTheme} className="action-btn" style={{ padding: '8px' }}>
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button 
            onClick={() => setActiveView('notifications')} 
            className="action-btn" 
            style={{ padding: '8px', position: 'relative' }}
          >
            <Bell size={20} />
            {notificationsCount > 0 && (
              <span 
                className="nav-badge" 
                style={{ 
                  position: 'absolute', 
                  top: '-2px', 
                  right: '-2px', 
                  fontSize: '9px',
                  padding: '1px 4px'
                }}
              >
                {notificationsCount}
              </span>
            )}
          </button>

          <button onClick={onLogout} className="action-btn" style={{ padding: '8px', color: 'var(--text-secondary)' }}>
            <LogOut size={18} />
          </button>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="mobile-nav">
        <ul className="mobile-nav-links">
          <li>
            <button
              onClick={() => setActiveView('feed')}
              className={`action-btn ${activeView === 'feed' ? 'liked' : ''}`}
              style={{ color: activeView === 'feed' ? 'var(--accent-color)' : 'var(--text-secondary)' }}
            >
              <Home size={22} />
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveView('search')}
              className={`action-btn ${activeView === 'search' ? 'liked' : ''}`}
              style={{ color: activeView === 'search' ? 'var(--accent-color)' : 'var(--text-secondary)' }}
            >
              <Search size={22} />
            </button>
          </li>
          <li>
            <button
              onClick={onCreatePostClick}
              className="action-btn"
              style={{ color: 'var(--text-secondary)' }}
            >
              <PlusSquare size={22} />
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveView('profile')}
              className={`action-btn ${activeView === 'profile' ? 'liked' : ''}`}
              style={{ color: activeView === 'profile' ? 'var(--accent-color)' : 'var(--text-secondary)' }}
            >
              <User size={22} />
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
}

import React, { useState } from 'react';
import { Search, User, Compass, Hash } from 'lucide-react';

const HOT_TAGS = ['nature', 'tokyo', 'cozy', 'minimalism', 'photography', 'hiking', 'design'];

export default function SearchView({ users, posts, onNavigateToUser, onNavigateToPost }) {
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState('');

  const handleTagClick = (tag) => {
    if (activeTag === tag) {
      setActiveTag('');
      setQuery('');
    } else {
      setActiveTag(tag);
      setQuery(`#${tag}`);
    }
  };

  const cleanQuery = query.toLowerCase().trim();

  // Search logic
  const filteredUsers = cleanQuery 
    ? users.filter(
        (u) =>
          u.username.toLowerCase().includes(cleanQuery.replace('@', '')) ||
          u.fullName.toLowerCase().includes(cleanQuery)
      )
    : [];

  const filteredPosts = cleanQuery
    ? posts.filter((p) => p.caption.toLowerCase().includes(cleanQuery))
    : [];

  return (
    <div className="search-view">
      <div className="search-header-container">
        <h1 className="search-h1">Explore</h1>
        
        {/* Search Input */}
        <div className="search-input-box">
          <Search size={18} className="search-icon-class" />
          <input
            type="text"
            placeholder="Search creators, hashtags, or posts..."
            className="search-input-field"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveTag('');
            }}
          />
        </div>
      </div>

      {/* Suggested Hot Hashtags */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)' }}>
          Trending Tags
        </span>
        <div className="search-tags-tray">
          {HOT_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => handleTagClick(tag)}
              className={`tag-bubble ${activeTag === tag ? 'active' : ''}`}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {/* Results View */}
      {cleanQuery ? (
        <div className="search-results-list">
          {/* Matching Users */}
          {filteredUsers.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <span className="search-section-title">Creators ({filteredUsers.length})</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {filteredUsers.map((u) => (
                  <div
                    key={u.username}
                    className="suggestion-item"
                    onClick={() => onNavigateToUser(u.username)}
                    style={{ 
                      padding: '8px 12px', 
                      borderRadius: 'var(--radius-md)', 
                      background: 'var(--bg-primary)',
                      cursor: 'pointer' 
                    }}
                  >
                    <div className="suggestion-user-info">
                      <img src={u.avatar} alt={u.fullName} className="suggestion-avatar" />
                      <div className="suggestion-details">
                        <span className="suggestion-username">@{u.username}</span>
                        <span className="suggestion-subtitle">{u.fullName}</span>
                      </div>
                    </div>
                    <User size={16} style={{ color: 'var(--text-muted)' }} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Matching Posts */}
          {filteredPosts.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
              <span className="search-section-title">Posts ({filteredPosts.length})</span>
              <div 
                style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(3, 1fr)', 
                  gap: '8px' 
                }}
              >
                {filteredPosts.map((p) => (
                  <div
                    key={p.id}
                    className="grid-post-item"
                    onClick={() => onNavigateToPost(p.id)}
                  >
                    <img src={p.image} alt="Found post" className="grid-post-img" />
                    <div className="grid-post-overlay">
                      <span className="grid-stat-display" style={{ fontSize: '11px' }}>
                        ❤️ {p.likes}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {filteredUsers.length === 0 && filteredPosts.length === 0 && (
            <div className="empty-results">
              No creators or posts matched "{query}"
            </div>
          )}
        </div>
      ) : (
        /* Explore Grid: default display when search is empty */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <span className="search-section-title">Explore Gallery</span>
          <div 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(3, 1fr)', 
              gap: '12px', 
              marginTop: '8px' 
            }}
          >
            {posts.map((p) => (
              <div
                key={p.id}
                className="grid-post-item"
                onClick={() => onNavigateToPost(p.id)}
              >
                <img src={p.image} alt="Gallery post" className="grid-post-img" />
                <div className="grid-post-overlay">
                  <span className="grid-stat-display">
                    ❤️ {p.likes}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

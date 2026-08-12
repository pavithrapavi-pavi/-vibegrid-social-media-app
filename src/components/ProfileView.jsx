import React, { useState } from 'react';
import { Grid, Heart, MessageCircle, Edit2, UserPlus, UserCheck } from 'lucide-react';
import PostCard from './PostCard';

export default function ProfileView({
  viewedUsername,
  currentUser,
  users,
  posts,
  onUpdateBio,
  onFollowToggle,
  onLikeToggle,
  onAddComment,
  onNavigateToUser
}) {
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [editedBio, setEditedBio] = useState('');
  const [selectedPost, setSelectedPost] = useState(null);

  // Find user details (fallback to current user if not found)
  const targetUsername = viewedUsername || currentUser.username;
  const user = users.find((u) => u.username === targetUsername) || currentUser;
  const userPosts = posts.filter((p) => p.username === targetUsername);
  
  const isSelf = user.username === currentUser.username;
  const isFollowing = currentUser.followingList ? currentUser.followingList.includes(user.username) : false;

  const handleStartEdit = () => {
    setEditedBio(user.bio);
    setIsEditingBio(true);
  };

  const handleSaveBio = () => {
    onUpdateBio(user.username, editedBio);
    setIsEditingBio(false);
  };

  return (
    <div className="profile-view">
      {/* Profile Info Header Card */}
      <div className="profile-header-card">
        <div className="profile-avatar-container">
          <img src={user.avatar} alt={user.fullName} />
        </div>

        <div className="profile-info-container">
          <div className="profile-username-row">
            <h2 className="profile-name-h2">@{user.username}</h2>
            {isSelf ? (
              <button onClick={handleStartEdit} className="profile-edit-btn">
                <Edit2 size={14} style={{ marginRight: '6px', display: 'inline' }} />
                Edit Profile
              </button>
            ) : (
              <button 
                onClick={() => onFollowToggle(user.username)} 
                className={`profile-edit-btn ${isFollowing ? 'following' : ''}`}
                style={{ 
                  background: isFollowing ? 'var(--bg-hover)' : 'var(--accent-gradient)',
                  color: isFollowing ? 'var(--text-primary)' : 'white',
                  border: isFollowing ? '1px solid var(--border-color)' : 'none',
                  boxShadow: isFollowing ? 'none' : '0 4px 12px rgba(255, 51, 96, 0.2)'
                }}
              >
                {isFollowing ? (
                  <>
                    <UserCheck size={14} style={{ marginRight: '6px', display: 'inline' }} />
                    Following
                  </>
                ) : (
                  <>
                    <UserPlus size={14} style={{ marginRight: '6px', display: 'inline' }} />
                    Follow
                  </>
                )}
              </button>
            )}
          </div>

          <div className="profile-stats-row">
            <div className="stat-item">
              <span className="stat-val">{userPosts.length}</span> posts
            </div>
            <div className="stat-item">
              <span className="stat-val">{user.followers.toLocaleString()}</span> followers
            </div>
            <div className="stat-item">
              <span className="stat-val">{user.following.toLocaleString()}</span> following
            </div>
          </div>

          <div className="profile-bio-box">
            <span className="profile-full-name">{user.fullName}</span>
            {isEditingBio ? (
              <div>
                <textarea
                  className="bio-edit-area"
                  value={editedBio}
                  onChange={(e) => setEditedBio(e.target.value)}
                />
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={handleSaveBio} className="bio-save-btn">
                    Save Bio
                  </button>
                  <button 
                    onClick={() => setIsEditingBio(false)} 
                    className="profile-edit-btn"
                    style={{ padding: '6px 12px', fontSize: '12px' }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <p className="profile-bio-text">{user.bio}</p>
            )}
          </div>
        </div>
      </div>

      {/* Grid Tabs */}
      <div className="profile-tabs">
        <button className="profile-tab-btn active">
          <Grid size={16} />
          POSTS
        </button>
      </div>

      {/* Post Grid */}
      {userPosts.length > 0 ? (
        <div className="profile-grid">
          {userPosts.map((post) => (
            <div 
              key={post.id} 
              className="grid-post-item"
              onClick={() => setSelectedPost(post)}
            >
              <img src={post.image} alt="Grid Post" className="grid-post-img" />
              <div className="grid-post-overlay">
                <span className="grid-stat-display">
                  <Heart size={18} fill="white" />
                  {post.likes}
                </span>
                <span className="grid-stat-display">
                  <MessageCircle size={18} fill="white" />
                  {post.comments ? post.comments.length : 0}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-secondary)' }}>
          <p>No posts published yet.</p>
        </div>
      )}

      {/* Detailed Post Lightbox Modal */}
      {selectedPost && (
        <div className="modal-overlay" onClick={() => setSelectedPost(null)}>
          <div 
            className="content-wrapper full-width" 
            onClick={(e) => e.stopPropagation()}
            style={{ 
              maxWidth: '560px', 
              background: 'var(--bg-card)', 
              borderRadius: 'var(--radius-lg)', 
              overflow: 'hidden',
              border: '1px solid var(--border-color)'
            }}
          >
            <div 
              style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                padding: '12px 16px',
                borderBottom: '1px solid var(--border-color)'
              }}
            >
              <span style={{ fontWeight: '700' }}>Post Detail</span>
              <button 
                onClick={() => setSelectedPost(null)}
                style={{ fontSize: '18px', color: 'var(--text-secondary)' }}
              >
                ✕
              </button>
            </div>
            
            <PostCard
              post={selectedPost}
              currentUser={currentUser}
              onLikeToggle={(id) => {
                onLikeToggle(id);
                // Sync detailed view likes count
                setSelectedPost(prev => ({
                  ...prev,
                  isLiked: !prev.isLiked,
                  likes: prev.isLiked ? prev.likes - 1 : prev.likes + 1
                }));
              }}
              onAddComment={(id, text) => {
                onAddComment(id, text);
                // Sync detailed view comments list
                setSelectedPost(prev => ({
                  ...prev,
                  comments: [
                    ...prev.comments,
                    {
                      id: `c-added-${Date.now()}`,
                      username: currentUser.username,
                      text,
                      timestamp: 'Just now'
                    }
                  ]
                }));
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

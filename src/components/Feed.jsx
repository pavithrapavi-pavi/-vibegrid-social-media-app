import React from 'react';
import StoryTray from './StoryTray';
import PostCard from './PostCard';

export default function Feed({
  posts,
  stories,
  currentUser,
  users,
  onLikeToggle,
  onAddComment,
  onFollowToggle,
  onStoryRead,
  onNavigateToUser,
  onNavigateToPost
}) {
  // Filter out suggestions (exclude current user and people already followed)
  const isFollowing = (username) => currentUser.followingList ? currentUser.followingList.includes(username) : false;
  const suggestions = users
    .filter((u) => u.username !== currentUser.username && !isFollowing(u.username))
    .slice(0, 5);

  return (
    <div className="content-wrapper">
      {/* Left Main Feed */}
      <div className="feed-column">
        {/* Story Tray */}
        <StoryTray stories={stories} onStoryRead={onStoryRead} />

        {/* Posts Lists */}
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            currentUser={currentUser}
            onLikeToggle={onLikeToggle}
            onAddComment={onAddComment}
          />
        ))}
      </div>

      {/* Right Desktop Suggestions Sidebar */}
      <div className="suggested-sidebar">
        {/* Current User Info */}
        <div className="profile-card-large">
          <img
            src={currentUser.avatar}
            alt={currentUser.fullName}
            onClick={() => onNavigateToUser(currentUser.username)}
            style={{ cursor: 'pointer' }}
          />
          <div className="large-profile-info">
            <span
              className="large-name"
              onClick={() => onNavigateToUser(currentUser.username)}
              style={{ cursor: 'pointer' }}
            >
              {currentUser.fullName}
            </span>
            <span className="large-username">@{currentUser.username}</span>
          </div>
        </div>

        {/* Suggested Creators */}
        {suggestions.length > 0 && (
          <div className="suggestions-card">
            <div className="suggestions-header">
              <span className="suggestions-title">Suggestions for you</span>
              <button className="see-all-btn">See All</button>
            </div>

            <div className="suggestions-list">
              {suggestions.map((user) => (
                <div key={user.username} className="suggestion-item">
                  <div className="suggestion-user-info">
                    <img
                      src={user.avatar}
                      alt={user.fullName}
                      className="suggestion-avatar"
                      onClick={() => onNavigateToUser(user.username)}
                      style={{ cursor: 'pointer' }}
                    />
                    <div className="suggestion-details">
                      <span
                        className="suggestion-username"
                        onClick={() => onNavigateToUser(user.username)}
                      >
                        {user.username}
                      </span>
                      <span className="suggestion-subtitle">Popular on VibeGrid</span>
                    </div>
                  </div>
                  <button
                    onClick={() => onFollowToggle(user.username)}
                    className="follow-action-btn"
                  >
                    Follow
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* suggested-footer */}
        <footer style={{ fontSize: '11px', color: 'var(--text-muted)', padding: '0 10px', lineHeight: '1.6' }}>
          <p>About • Help • Press • API • Jobs • Privacy • Terms • Locations • Language</p>
          <p style={{ marginTop: '12px' }}>© 2026 VIBEGRID FROM PAVITHRA</p>
        </footer>
      </div>
    </div>
  );
}

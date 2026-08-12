import React, { useState } from 'react';
import { Heart, MessageCircle, Send, MoreHorizontal, MapPin, Copy, Link2, Facebook, Twitter, ShieldAlert } from 'lucide-react';

export default function PostCard({ post, currentUser, onLikeToggle, onAddComment }) {
  const [commentText, setCommentText] = useState('');
  const [showHeartPop, setShowHeartPop] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleDoubleTap = () => {
    setShowHeartPop(true);
    if (!post.isLiked) {
      onLikeToggle(post.id);
    }
    setTimeout(() => {
      setShowHeartPop(false);
    }, 800);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(post.id, commentText);
    setCommentText('');
  };

  const handleCopyLink = () => {
    setCopiedLink(true);
    navigator.clipboard.writeText(`https://vibegrid.com/p/${post.id}`).catch(() => {});
    setTimeout(() => {
      setCopiedLink(false);
    }, 2000);
  };

  return (
    <article className="post-card">
      {/* Header */}
      <div className="post-header">
        <div className="post-author">
          <img
            src={post.userAvatar}
            alt={post.username}
            className="post-author-avatar"
          />
          <div className="post-author-details">
            <span className="post-author-name">{post.username}</span>
            {post.location && (
              <span className="post-location">
                <MapPin size={10} style={{ marginRight: '2px', verticalAlign: 'middle' }} />
                {post.location}
              </span>
            )}
          </div>
        </div>
        <button className="post-options-btn">
          <MoreHorizontal size={18} />
        </button>
      </div>

      {/* Image Container with Double Tap gesture */}
      <div className="post-image-wrapper" onDoubleClick={handleDoubleTap}>
        <img
          src={post.image}
          alt="Post Content"
          className="post-image"
        />
        {/* Animated Pop Heart */}
        <div className={`double-tap-heart ${showHeartPop ? 'animate' : ''}`}>
          <Heart size={64} fill="#ff3366" />
        </div>
      </div>

      {/* Actions Panel */}
      <div className="post-actions">
        <div className="action-group">
          <button
            onClick={() => onLikeToggle(post.id)}
            className={`action-btn ${post.isLiked ? 'liked' : ''}`}
          >
            <Heart size={24} />
          </button>
          <button className="action-btn">
            <MessageCircle size={24} />
          </button>
          <button 
            onClick={() => setIsShareOpen(true)} 
            className="action-btn"
          >
            <Send size={24} />
          </button>
        </div>
      </div>

      {/* Likes */}
      <div className="likes-counter">
        {post.likes.toLocaleString()} likes
      </div>

      {/* Caption */}
      <div className="post-caption-container">
        <span className="post-caption-author">{post.username}</span>
        <span className="post-caption-text">{post.caption}</span>
      </div>

      {/* Comments List */}
      {post.comments && post.comments.length > 0 && (
        <div className="post-comments">
          {post.comments.map((comment) => (
            <div key={comment.id} className="comment-item">
              <span className="comment-author">{comment.username}</span>
              <span className="comment-text">{comment.text}</span>
            </div>
          ))}
        </div>
      )}

      {/* Timestamp */}
      <div className="post-timestamp">
        {post.timestamp}
      </div>

      {/* Comment Form */}
      <form className="comment-form" onSubmit={handleCommentSubmit}>
        <input
          type="text"
          placeholder="Add a comment..."
          className="comment-input"
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
        />
        <button
          type="submit"
          className={`comment-submit-btn ${commentText.trim() ? 'active' : ''}`}
        >
          Post
        </button>
      </form>

      {/* Share Modal Dialog */}
      {isShareOpen && (
        <div className="modal-overlay" onClick={() => setIsShareOpen(false)}>
          <div className="share-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">Share Post</span>
              <button onClick={() => setIsShareOpen(false)} className="modal-close-btn">
                ✕
              </button>
            </div>
            
            <div className="share-platforms-row">
              <button className="share-platform-btn" onClick={handleCopyLink}>
                <div className="share-platform-icon-wrap">
                  <Link2 size={20} />
                </div>
                <span>Copy Link</span>
              </button>

              <button className="share-platform-btn" onClick={() => alert('Shared to Facebook!')}>
                <div className="share-platform-icon-wrap" style={{ color: '#1877f2' }}>
                  <Facebook size={20} />
                </div>
                <span>Facebook</span>
              </button>

              <button className="share-platform-btn" onClick={() => alert('Shared to Twitter/X!')}>
                <div className="share-platform-icon-wrap" style={{ color: '#000000' }}>
                  <Twitter size={20} />
                </div>
                <span>Twitter</span>
              </button>

              <button className="share-platform-btn" onClick={() => alert('Direct Message Sent!')}>
                <div className="share-platform-icon-wrap" style={{ color: 'var(--accent-color)' }}>
                  <Send size={20} />
                </div>
                <span>Chat</span>
              </button>
            </div>

            <div className="share-link-copy-box">
              <input 
                type="text" 
                readOnly 
                value={`https://vibegrid.com/p/${post.id}`} 
                className="share-link-input"
              />
              <button onClick={handleCopyLink} className="share-copy-btn">
                {copiedLink ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

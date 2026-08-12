import React from 'react';
import { Bell, Trash2, Heart, MessageCircle, UserCheck } from 'lucide-react';

export default function NotificationsList({
  notifications,
  onClearAll,
  onMarkAsRead,
  onNavigateToUser
}) {
  const getIcon = (type) => {
    switch (type) {
      case 'like':
        return <Heart size={14} fill="#ff3366" color="#ff3366" />;
      case 'comment':
        return <MessageCircle size={14} fill="var(--accent-color)" color="var(--accent-color)" />;
      case 'follow':
        return <UserCheck size={14} color="#00b4d8" />;
      default:
        return <Bell size={14} />;
    }
  };

  return (
    <div className="notifications-view">
      <div className="notif-header-row">
        <h1 className="notif-h1">Notifications</h1>
        {notifications.length > 0 && (
          <button onClick={onClearAll} className="clear-notif-btn">
            Clear All
          </button>
        )}
      </div>

      {notifications.length > 0 ? (
        <div className="notif-list">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`notif-item ${!notif.read ? 'unread' : ''}`}
              onClick={() => onMarkAsRead(notif.id)}
              style={{ cursor: 'pointer' }}
            >
              {/* Sender Avatar */}
              <img
                src={notif.avatar}
                alt={notif.username}
                className="notif-avatar"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigateToUser(notif.username);
                }}
              />

              {/* Message Details */}
              <div className="notif-body">
                <span
                  className="notif-user"
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigateToUser(notif.username);
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  @{notif.username}
                </span>
                <span className="notif-msg">{notif.message}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                  {getIcon(notif.type)}
                  <span className="notif-time">{notif.timestamp}</span>
                </div>
              </div>

              {/* Status Indicator / Actions */}
              {!notif.read && <div className="notif-indicator-circle" />}
            </div>
          ))}
        </div>
      ) : (
        <div 
          style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center', 
            padding: '60px 20px', 
            color: 'var(--text-secondary)',
            gap: '12px'
          }}
        >
          <div 
            style={{ 
              width: '64px', 
              height: '64px', 
              borderRadius: '50%', 
              background: 'var(--bg-primary)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              color: 'var(--text-muted)'
            }}
          >
            <Bell size={28} />
          </div>
          <p style={{ fontWeight: '600' }}>Your notifications are clear</p>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            When someone likes, comments, or follows you, it'll show up here.
          </span>
        </div>
      )}
    </div>
  );
}

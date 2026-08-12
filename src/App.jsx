import React, { useState, useEffect } from 'react';
import { INITIAL_USERS, INITIAL_POSTS, INITIAL_STORIES, INITIAL_NOTIFICATIONS } from './mockData';
import Auth from './components/Auth';
import Sidebar from './components/Sidebar';
import Feed from './components/Feed';
import ProfileView from './components/ProfileView';
import SearchView from './components/SearchView';
import NotificationsList from './components/NotificationsList';
import CreatePostModal from './components/CreatePostModal';
import PostCard from './components/PostCard';

const getLocalStorage = (key, defaultValue) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : defaultValue;
  } catch (error) {
    return defaultValue;
  }
};

export default function App() {
  // Sync states with localStorage
  const [users, setUsers] = useState(() => getLocalStorage('vibe_users', INITIAL_USERS));
  const [posts, setPosts] = useState(() => getLocalStorage('vibe_posts', INITIAL_POSTS));
  const [stories, setStories] = useState(() => getLocalStorage('vibe_stories', INITIAL_STORIES));
  const [notifications, setNotifications] = useState(() => getLocalStorage('vibe_notifications', INITIAL_NOTIFICATIONS));
  const [currentUser, setCurrentUser] = useState(() => getLocalStorage('vibe_current_user', null));
  const [theme, setTheme] = useState(() => localStorage.getItem('vibe_theme') || 'dark');
  
  // Navigation views: 'feed', 'search', 'notifications', 'profile'
  const [activeView, setActiveView] = useState('feed');
  const [viewedUsername, setViewedUsername] = useState(null);
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
  const [searchPostDetail, setSearchPostDetail] = useState(null);

  // Set HTML theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('vibe_theme', theme);
  }, [theme]);

  // Sync state writes to localStorage
  useEffect(() => {
    localStorage.setItem('vibe_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('vibe_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('vibe_stories', JSON.stringify(stories));
  }, [stories]);

  useEffect(() => {
    localStorage.setItem('vibe_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('vibe_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('vibe_current_user');
    }
  }, [currentUser]);

  // User Actions
  const handleLogin = (user) => {
    // If logging in as an existing user, load their full details from the registered user pool
    const registeredUser = users.find(u => u.username === user.username);
    const loggedInUser = registeredUser || user;

    // Ensure they have a following list
    if (!loggedInUser.followingList) {
      loggedInUser.followingList = ['alex_explore', 'luna_aurora', 'leo_lens']; // default followings
    }

    setCurrentUser(loggedInUser);
    setActiveView('feed');
  };

  const handleRegister = (newUser) => {
    // Add to registered list
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveView('feed');
    setViewedUsername(null);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Interaction: Like Post
  const handleLikeToggle = (postId) => {
    const updatedPosts = posts.map((post) => {
      if (post.id === postId) {
        const isLiked = !post.isLiked;
        const newLikesCount = isLiked ? post.likes + 1 : post.likes - 1;

        // Generate real-time notification to the post author
        if (isLiked && post.username !== currentUser.username) {
          const newNotif = {
            id: `n-like-${Date.now()}`,
            type: 'like',
            username: currentUser.username,
            avatar: currentUser.avatar,
            message: `liked your post: "${post.caption.substring(0, 30)}..."`,
            timestamp: 'Just now',
            read: false
          };
          setNotifications(prev => [newNotif, ...prev]);
        }

        return { ...post, isLiked, likes: newLikesCount };
      }
      return post;
    });

    setPosts(updatedPosts);
  };

  // Interaction: Comment on Post
  const handleAddComment = (postId, text) => {
    const updatedPosts = posts.map((post) => {
      if (post.id === postId) {
        const newComment = {
          id: `c-${Date.now()}`,
          username: currentUser.username,
          text,
          timestamp: 'Just now'
        };

        // Generate real-time notification to post author
        if (post.username !== currentUser.username) {
          const newNotif = {
            id: `n-comm-${Date.now()}`,
            type: 'comment',
            username: currentUser.username,
            avatar: currentUser.avatar,
            message: `commented: "${text.substring(0, 30)}..."`,
            timestamp: 'Just now',
            read: false
          };
          setNotifications(prev => [newNotif, ...prev]);
        }

        return {
          ...post,
          comments: [...(post.comments || []), newComment]
        };
      }
      return post;
    });

    setPosts(updatedPosts);
  };

  // Interaction: Follow/Unfollow Creator
  const handleFollowToggle = (targetUsername) => {
    const isFollowing = currentUser.followingList.includes(targetUsername);
    let updatedFollowingList = [...currentUser.followingList];

    if (isFollowing) {
      updatedFollowingList = updatedFollowingList.filter(name => name !== targetUsername);
    } else {
      updatedFollowingList.push(targetUsername);

      // Generate follow notification for target user
      const newNotif = {
        id: `n-follow-${Date.now()}`,
        type: 'follow',
        username: currentUser.username,
        avatar: currentUser.avatar,
        message: 'started following you.',
        timestamp: 'Just now',
        read: false
      };
      setNotifications(prev => [newNotif, ...prev]);
    }

    // Update currentUser state
    const updatedCurrentUser = {
      ...currentUser,
      followingList: updatedFollowingList,
      following: isFollowing ? currentUser.following - 1 : currentUser.following + 1
    };
    setCurrentUser(updatedCurrentUser);

    // Update target user stats in user pool
    const updatedUsers = users.map((u) => {
      if (u.username === targetUsername) {
        return {
          ...u,
          followers: isFollowing ? u.followers - 1 : u.followers + 1
        };
      }
      if (u.username === currentUser.username) {
        return updatedCurrentUser;
      }
      return u;
    });
    setUsers(updatedUsers);
  };

  // Update User Bio
  const handleUpdateBio = (username, newBio) => {
    const updatedUsers = users.map((u) => {
      if (u.username === username) {
        return { ...u, bio: newBio };
      }
      return u;
    });

    setUsers(updatedUsers);

    if (username === currentUser.username) {
      setCurrentUser(prev => ({ ...prev, bio: newBio }));
    }
  };

  // Story Read state
  const handleStoryRead = (username) => {
    const updatedStories = stories.map((group) => {
      if (group.username === username) {
        return { ...group, hasUnread: false };
      }
      return group;
    });
    setStories(updatedStories);
  };

  // Create Post Submit handler
  const handleCreatePostSubmit = ({ image, caption, location }) => {
    const newPostId = `post-${Date.now()}`;
    const newPost = {
      id: newPostId,
      username: currentUser.username,
      userAvatar: currentUser.avatar,
      image,
      caption,
      location,
      timestamp: 'Just now',
      likes: 0,
      isLiked: false,
      comments: []
    };

    setPosts([newPost, ...posts]);
    setIsCreatePostOpen(false);

    // Increment user postsCount
    const updatedUsers = users.map((u) => {
      if (u.username === currentUser.username) {
        return { ...u, postsCount: u.postsCount + 1 };
      }
      return u;
    });
    setUsers(updatedUsers);
    setCurrentUser(prev => ({ ...prev, postsCount: prev.postsCount + 1 }));

    // Navigate to feed to see post immediately
    setActiveView('feed');
  };

  // Notification management
  const handleClearAllNotifications = () => {
    setNotifications([]);
  };

  const handleMarkNotifAsRead = (id) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  // Custom routing helper
  const navigateToProfile = (username) => {
    setViewedUsername(username);
    setActiveView('profile');
  };

  const navigateToPost = (postId) => {
    const targetPost = posts.find(p => p.id === postId);
    if (targetPost) {
      setSearchPostDetail(targetPost);
    }
  };

  // Render view router helper
  const renderView = () => {
    switch (activeView) {
      case 'feed':
        return (
          <Feed
            posts={posts}
            stories={stories}
            currentUser={currentUser}
            users={users}
            onLikeToggle={handleLikeToggle}
            onAddComment={handleAddComment}
            onFollowToggle={handleFollowToggle}
            onStoryRead={handleStoryRead}
            onNavigateToUser={navigateToProfile}
            onNavigateToPost={navigateToPost}
          />
        );
      case 'search':
        return (
          <SearchView
            users={users}
            posts={posts}
            onNavigateToUser={navigateToProfile}
            onNavigateToPost={navigateToPost}
          />
        );
      case 'notifications':
        return (
          <NotificationsList
            notifications={notifications}
            onClearAll={handleClearAllNotifications}
            onMarkAsRead={handleMarkNotifAsRead}
            onNavigateToUser={navigateToProfile}
          />
        );
      case 'profile':
        return (
          <ProfileView
            viewedUsername={viewedUsername}
            currentUser={currentUser}
            users={users}
            posts={posts}
            onUpdateBio={handleUpdateBio}
            onFollowToggle={handleFollowToggle}
            onLikeToggle={handleLikeToggle}
            onAddComment={handleAddComment}
            onNavigateToUser={navigateToProfile}
          />
        );
      default:
        return <div>View not found</div>;
    }
  };

  // Show Auth view if no session active
  if (!currentUser) {
    return <Auth onLogin={handleLogin} users={users} onRegister={handleRegister} />;
  }

  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="app-container">
      {/* Navigation Layout */}
      <Sidebar
        activeView={activeView}
        setActiveView={(v) => {
          setActiveView(v);
          if (v === 'profile') setViewedUsername(currentUser.username); // Default to self
        }}
        currentUser={currentUser}
        onLogout={handleLogout}
        theme={theme}
        toggleTheme={toggleTheme}
        notificationsCount={unreadNotificationsCount}
        onCreatePostClick={() => setIsCreatePostOpen(true)}
      />

      {/* Main Content Pane */}
      <main className="main-content">
        {renderView()}
      </main>

      {/* Create Post Dialog Overlay */}
      {isCreatePostOpen && (
        <CreatePostModal
          onClose={() => setIsCreatePostOpen(false)}
          onSubmit={handleCreatePostSubmit}
        />
      )}

      {/* Search Explore Post Lightbox Modal */}
      {searchPostDetail && (
        <div className="modal-overlay" onClick={() => setSearchPostDetail(null)}>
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
              <span style={{ fontWeight: '700' }}>Explore Post</span>
              <button 
                onClick={() => setSearchPostDetail(null)}
                style={{ fontSize: '18px', color: 'var(--text-secondary)' }}
              >
                ✕
              </button>
            </div>
            
            <PostCard
              post={searchPostDetail}
              currentUser={currentUser}
              onLikeToggle={(id) => {
                handleLikeToggle(id);
                setSearchPostDetail(prev => ({
                  ...prev,
                  isLiked: !prev.isLiked,
                  likes: prev.isLiked ? prev.likes - 1 : prev.likes + 1
                }));
              }}
              onAddComment={(id, text) => {
                handleAddComment(id, text);
                setSearchPostDetail(prev => ({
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

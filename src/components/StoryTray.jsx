import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function StoryTray({ stories, onStoryRead }) {
  const [activeStoryGroup, setActiveStoryGroup] = useState(null);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);

  // Auto-play stories
  useEffect(() => {
    if (!activeStoryGroup) return;

    const timer = setTimeout(() => {
      handleNext();
    }, 5000); // 5 seconds per story

    return () => clearTimeout(timer);
  }, [activeStoryGroup, activeStoryIndex]);

  const handleOpenGroup = (group) => {
    setActiveStoryGroup(group);
    setActiveStoryIndex(0);
    if (onStoryRead) {
      onStoryRead(group.username);
    }
  };

  const handleClose = () => {
    setActiveStoryGroup(null);
  };

  const handleNext = () => {
    if (!activeStoryGroup) return;
    
    if (activeStoryIndex < activeStoryGroup.stories.length - 1) {
      setActiveStoryIndex(activeStoryIndex + 1);
    } else {
      // Find next user group with stories
      const currentGroupIndex = stories.findIndex(s => s.username === activeStoryGroup.username);
      if (currentGroupIndex < stories.length - 1) {
        const nextGroup = stories[currentGroupIndex + 1];
        setActiveStoryGroup(nextGroup);
        setActiveStoryIndex(0);
        if (onStoryRead) {
          onStoryRead(nextGroup.username);
        }
      } else {
        // End of all stories
        handleClose();
      }
    }
  };

  const handlePrev = () => {
    if (!activeStoryGroup) return;

    if (activeStoryIndex > 0) {
      setActiveStoryIndex(activeStoryIndex - 1);
    } else {
      // Find previous user group
      const currentGroupIndex = stories.findIndex(s => s.username === activeStoryGroup.username);
      if (currentGroupIndex > 0) {
        const prevGroup = stories[currentGroupIndex - 1];
        setActiveStoryGroup(prevGroup);
        setActiveStoryIndex(prevGroup.stories.length - 1);
        if (onStoryRead) {
          onStoryRead(prevGroup.username);
        }
      } else {
        // Start of stories, just restart the current slide
        setActiveStoryIndex(0);
      }
    }
  };

  return (
    <>
      <div className="stories-container">
        {stories.map((group, index) => (
          <div
            key={index}
            className={`story-item ${!group.hasUnread ? 'read' : ''}`}
            onClick={() => handleOpenGroup(group)}
          >
            <div className="story-avatar-wrapper">
              <img
                src={group.avatar}
                alt={`${group.username}'s story`}
                className="story-avatar"
              />
            </div>
            <span className="story-username">{group.username}</span>
          </div>
        ))}
      </div>

      {activeStoryGroup && (
        <div className="story-viewer-modal">
          <div className="story-viewer-content">
            {/* Progress Bars */}
            <div className="story-progress-bar">
              {activeStoryGroup.stories.map((story, index) => {
                let fillClass = '';
                if (index < activeStoryIndex) fillClass = 'completed';
                if (index === activeStoryIndex) fillClass = 'active';

                return (
                  <div key={index} className="story-progress-segment">
                    <div 
                      className={`story-progress-fill ${fillClass}`}
                      key={`${activeStoryGroup.username}-${activeStoryIndex}-${index}`} // Recreate component to restart animation
                    />
                  </div>
                );
              })}
            </div>

            {/* Header */}
            <div className="story-viewer-header">
              <div className="story-viewer-user">
                <img
                  src={activeStoryGroup.avatar}
                  alt={activeStoryGroup.username}
                  className="story-viewer-avatar"
                />
                <span className="story-viewer-name">{activeStoryGroup.username}</span>
              </div>
              <button onClick={handleClose} className="story-close-btn">
                <X size={24} />
              </button>
            </div>

            {/* Story Image */}
            <div className="story-image-container">
              <img
                src={activeStoryGroup.stories[activeStoryIndex].image}
                alt="Story"
                className="story-viewer-image"
              />
            </div>

            {/* Navigation Buttons */}
            <button className="story-nav-btn prev" onClick={handlePrev}>
              <ChevronLeft size={24} />
            </button>
            <button className="story-nav-btn next" onClick={handleNext}>
              <ChevronRight size={24} />
            </button>

            {/* Caption */}
            {activeStoryGroup.stories[activeStoryIndex].caption && (
              <div className="story-caption-overlay">
                <p>{activeStoryGroup.stories[activeStoryIndex].caption}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

import React, { useState, useRef } from 'react';
import { Camera, MapPin, X, Image as ImageIcon } from 'lucide-react';

const PRESET_IMAGES = [
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1472214222555-d404758b1c42?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80"
];

export default function CreatePostModal({ onClose, onSubmit }) {
  const [caption, setCaption] = useState('');
  const [location, setLocation] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const localUrl = URL.createObjectURL(file);
      setImagePreview(localUrl);
    }
  };

  const handleSelectPreset = (url) => {
    setImagePreview(url);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!imagePreview) return;
    onSubmit({
      image: imagePreview,
      caption,
      location
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="create-post-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">Create New Post</span>
          <button onClick={onClose} className="modal-close-btn">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="create-post-body">
          {/* File Picker / Preview */}
          <input
            type="file"
            accept="image/*"
            className="hidden-file-input"
            style={{ display: 'none' }}
            ref={fileInputRef}
            onChange={handleImageChange}
          />
          
          <div 
            className="image-select-zone"
            onClick={() => fileInputRef.current?.click()}
          >
            {imagePreview ? (
              <>
                <img src={imagePreview} alt="Preview" className="image-preview-fit" />
                <div className="change-photo-indicator">Change Photo</div>
              </>
            ) : (
              <>
                <Camera size={38} className="loc-input-icon" />
                <span className="img-select-label">Click to Upload Photo</span>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Supports JPG, PNG, GIF</span>
              </>
            )}
          </div>

          {/* Quick presets */}
          {!imagePreview && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)' }}>
                Or select a beautiful preset landscape:
              </span>
              <div style={{ display: 'flex', gap: '10px' }}>
                {PRESET_IMAGES.map((url, i) => (
                  <img
                    key={i}
                    src={url}
                    alt="Preset"
                    onClick={() => handleSelectPreset(url)}
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '8px',
                      objectFit: 'cover',
                      cursor: 'pointer',
                      border: '2px solid transparent',
                      transition: 'border-color 0.2s'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--accent-color)'}
                    onMouseOut={(e) => e.currentTarget.style.borderColor = 'transparent'}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Caption */}
          <textarea
            placeholder="Write a caption... (e.g. #vibes #nature)"
            className="caption-textarea"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
          />

          {/* Location */}
          <div className="location-input-row">
            <MapPin size={16} className="loc-input-icon" />
            <input
              type="text"
              placeholder="Add location (e.g. Barcelona, Spain)"
              className="loc-text-input"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!imagePreview}
            className="create-post-submit-btn"
            style={{
              opacity: imagePreview ? 1 : 0.6,
              cursor: imagePreview ? 'pointer' : 'not-allowed'
            }}
          >
            Share to Feed
          </button>
        </form>
      </div>
    </div>
  );
}

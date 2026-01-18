import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Reels = ({ sessionId }) => {
  const [reels, setReels] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [watchingReel, setWatchingReel] = useState(null);
  const [watchStartTime, setWatchStartTime] = useState(null);

  const categories = [
    { id: 'all', name: 'All Magic', icon: '🎬' },
    { id: 'art', name: 'Art Magic', icon: '🎨' },
    { id: 'science', name: 'Science Magic', icon: '🔬' },
    { id: 'stories', name: 'Story Magic', icon: '📚' },
    { id: 'puzzles', name: 'Puzzle Magic', icon: '🧩' },
    { id: 'helping', name: 'Helper Magic', icon: '💝' }
  ];

  useEffect(() => {
    loadReels();
  }, [selectedCategory]);

  const loadReels = async () => {
    try {
      const url = selectedCategory === 'all' 
        ? '/api/reels' 
        : `/api/reels/category/${selectedCategory}`;
      const response = await axios.get(url);
      setReels(response.data.reels);
    } catch (error) {
      console.error('Error loading reels:', error);
    }
  };

  const watchReel = (reel) => {
    setWatchingReel(reel);
    setWatchStartTime(Date.now());
  };

  const stopWatching = async (liked = false) => {
    if (!watchingReel || !watchStartTime) return;

    const watchTime = (Date.now() - watchStartTime) / 1000; // in seconds

    try {
      await axios.post('/api/reels/watch', {
        sessionId,
        reelId: watchingReel.id,
        watchTime,
        liked
      });
    } catch (error) {
      console.error('Error recording reel interaction:', error);
    }

    setWatchingReel(null);
    setWatchStartTime(null);
  };

  const getReelIcon = (category) => {
    const icons = {
      art: '🎨',
      science: '🔬',
      stories: '📚',
      puzzles: '🧩',
      helping: '💝'
    };
    return icons[category] || '🎬';
  };

  if (watchingReel) {
    return (
      <div className="card">
        <div className="reel-player">
          <div className="reel-header">
            <h2>{getReelIcon(watchingReel.category)} {watchingReel.title}</h2>
            <button className="btn btn-secondary" onClick={() => stopWatching(false)}>
              Back to Magic Videos 🏠
            </button>
          </div>
          
          <div className="reel-content">
            <div className="reel-video-placeholder">
              <div className="video-icon">{getReelIcon(watchingReel.category)}</div>
              <h3>{watchingReel.title}</h3>
              <p>{watchingReel.description}</p>
              <div className="video-duration">✨ Magic Duration: {watchingReel.duration} seconds</div>
              <div style={{marginTop: '20px', fontSize: '14px', opacity: 0.8}}>
                🌟 Imagine watching this amazing video! 🌟
              </div>
            </div>
            
            <div className="reel-description" style={{background: 'rgba(255,255,255,0.1)', padding: '20px', borderRadius: '15px', margin: '20px 0'}}>
              <p>{watchingReel.description}</p>
            </div>
            
            <div className="reel-actions">
              <button 
                className="btn btn-success" 
                onClick={() => stopWatching(true)}
                style={{ marginRight: '15px' }}
              >
                ⭐ This was magical!
              </button>
              <button 
                className="btn" 
                onClick={() => stopWatching(false)}
              >
                Done watching ✨
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>🎬 Magical Learning Videos</h2>
      <p>Watch these enchanted videos and discover what topics make your imagination sparkle! ✨</p>
      
      <div className="category-filter">
        <h3>Choose your magical adventure:</h3>
        <div className="category-buttons">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`btn ${selectedCategory === category.id ? 'btn-success' : 'btn-secondary'}`}
              onClick={() => setSelectedCategory(category.id)}
              style={{ margin: '5px' }}
            >
              {category.icon} {category.name}
            </button>
          ))}
        </div>
      </div>

      <div className="reels-grid">
        {reels.map((reel) => (
          <div key={reel.id} className="reel-card" onClick={() => watchReel(reel)}>
            <div className="reel-thumbnail">
              <div className="reel-icon">{getReelIcon(reel.category)}</div>
              <div className="play-button" style={{fontSize: '2rem'}}>▶️</div>
            </div>
            <div className="reel-info">
              <h4>{reel.title}</h4>
              <p>{reel.description}</p>
              <div className="reel-meta">
                <span className="duration">⏰ {reel.duration}s</span>
                <span className="category">✨ {reel.category}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {reels.length === 0 && (
        <div className="no-reels">
          <div style={{fontSize: '4rem', marginBottom: '20px'}}>🔮</div>
          <p>No magical videos found for this category. Try selecting a different magical adventure! ✨</p>
        </div>
      )}
    </div>
  );
};

export default Reels;
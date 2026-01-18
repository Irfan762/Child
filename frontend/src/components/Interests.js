import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Interests = ({ sessionId }) => {
  const [interests, setInterests] = useState([]);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadInterests();
  }, [sessionId]);

  const loadInterests = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(`/api/interests/${sessionId}`);
      setInterests(response.data.interests || []);
      setMessage(response.data.message || '');
    } catch (error) {
      console.error('Error loading interests:', error);
      setMessage('Unable to discover your magic right now. Please try again later! ✨');
    } finally {
      setIsLoading(false);
    }
  };

  const getInterestIcon = (category) => {
    const icons = {
      art: '🎨',
      science: '🔬',
      stories: '📚',
      puzzles: '🧩',
      helping: '💝'
    };
    return icons[category] || '⭐';
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 70) return '#00b894'; // Green
    if (confidence >= 50) return '#fdcb6e'; // Yellow
    if (confidence >= 30) return '#fd79a8'; // Pink
    return '#74b9ff'; // Blue
  };

  const getConfidenceText = (confidence) => {
    if (confidence >= 70) return 'Super Strong Magic';
    if (confidence >= 50) return 'Strong Magic';
    if (confidence >= 30) return 'Growing Magic';
    return 'New Magic Spark';
  };

  if (isLoading) {
    return (
      <div className="card">
        <div className="loading-interests">
          <div className="loading-spinner">🔮</div>
          <p>Discovering your magical learning powers...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>⭐ Your Magical Learning Powers</h2>
      <p>{message}</p>

      {interests.length > 0 ? (
        <div className="interests-container">
          <div className="interests-intro">
            <p>🌟 Based on our magical chats, games, and videos you've enjoyed, here are the special powers I've discovered inside you! ✨</p>
          </div>

          <div className="interests-list">
            {interests.map((interest, index) => (
              <div key={interest.category} className="interest-card">
                <div className="interest-header">
                  <div className="interest-icon">
                    {getInterestIcon(interest.category)}
                  </div>
                  <div className="interest-title">
                    <h3>{interest.category.charAt(0).toUpperCase() + interest.category.slice(1)} Magic</h3>
                    <span className="confidence-text">
                      {getConfidenceText(interest.confidence)}
                    </span>
                  </div>
                  <div className="confidence-percentage">
                    {interest.confidence}%
                  </div>
                </div>

                <div className="confidence-bar">
                  <div 
                    className="confidence-fill"
                    style={{ 
                      width: `${interest.confidence}%`,
                      backgroundColor: getConfidenceColor(interest.confidence)
                    }}
                  />
                </div>

                <div className="interest-explanation">
                  <p>{interest.explanation}</p>
                </div>

                {interest.activities && interest.activities.length > 0 && (
                  <div className="interest-activities">
                    <h4>🌟 Your magical journey:</h4>
                    <ul>
                      {interest.activities.map((activity, actIndex) => (
                        <li key={actIndex}>✨ {activity}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {interest.suggestions && interest.suggestions.length > 0 && (
                  <div className="interest-suggestions">
                    <h4>🚀 Try these magical adventures:</h4>
                    <div className="suggestions-grid">
                      {interest.suggestions.map((suggestion, sugIndex) => (
                        <div key={sugIndex} className="suggestion-item">
                          ✨ {suggestion}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="interests-footer">
            <div className="reminder-card">
              <h3>🌟 Remember, Magical Friend</h3>
              <p>This is just to help you discover the amazing magic inside you! Keep exploring, playing, and chatting to unlock even more of your special powers! ✨🦄</p>
            </div>
            
            <div className="next-steps">
              <h4>Continue your magical adventure:</h4>
              <div className="next-steps-buttons">
                <button className="btn" onClick={() => window.location.href = '/chat'}>
                  💬 Chat More Magic
                </button>
                <button className="btn btn-secondary" onClick={() => window.location.href = '/games'}>
                  🎮 Play Magic Games
                </button>
                <button className="btn btn-success" onClick={() => window.location.href = '/reels'}>
                  🎬 Watch Magic Videos
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="no-interests">
          <div className="no-interests-icon">🌱</div>
          <h3>Your Magical Adventure is Just Beginning!</h3>
          <p>I haven't discovered your special magic yet, but that's perfectly wonderful! Every great wizard starts somewhere.</p>
          <p>Keep chatting with me, playing magical games, and watching enchanted videos. The more we explore together, the more amazing powers we'll discover inside you! 🌟</p>
          
          <div className="get-started-buttons">
            <button className="btn" onClick={() => window.location.href = '/chat'}>
              💬 Start Magical Chat
            </button>
            <button className="btn btn-secondary" onClick={() => window.location.href = '/games'}>
              🎮 Play a Magic Game
            </button>
            <button className="btn btn-success" onClick={() => window.location.href = '/reels'}>
              🎬 Watch Magic Video
            </button>
          </div>
        </div>
      )}

      <div className="refresh-section">
        <button className="btn btn-secondary" onClick={loadInterests}>
          🔄 Refresh My Magic
        </button>
        <p><small>Click to see if we've discovered any new magical powers! ✨</small></p>
      </div>
    </div>
  );
};

export default Interests;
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
      setMessage('Unable to load your interests right now. Please try again later! 😊');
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
    if (confidence >= 70) return 'Strong Interest';
    if (confidence >= 50) return 'Good Interest';
    if (confidence >= 30) return 'Some Interest';
    return 'Emerging Interest';
  };

  if (isLoading) {
    return (
      <div className="card">
        <div className="loading-interests">
          <div className="loading-spinner">🌟</div>
          <p>Analyzing your learning journey...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>⭐ Your Learning Interests</h2>
      <p>{message}</p>

      {interests.length > 0 ? (
        <div className="interests-container">
          <div className="interests-intro">
            <p>Based on our chats, games, and videos you've enjoyed, here's what I've discovered about your interests! 😊</p>
          </div>

          <div className="interests-list">
            {interests.map((interest, index) => (
              <div key={interest.category} className="interest-card">
                <div className="interest-header">
                  <div className="interest-icon">
                    {getInterestIcon(interest.category)}
                  </div>
                  <div className="interest-title">
                    <h3>{interest.category.charAt(0).toUpperCase() + interest.category.slice(1)}</h3>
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
                    <h4>What you've done:</h4>
                    <ul>
                      {interest.activities.map((activity, actIndex) => (
                        <li key={actIndex}>{activity}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {interest.suggestions && interest.suggestions.length > 0 && (
                  <div className="interest-suggestions">
                    <h4>Try these activities:</h4>
                    <div className="suggestions-grid">
                      {interest.suggestions.map((suggestion, sugIndex) => (
                        <div key={sugIndex} className="suggestion-item">
                          {suggestion}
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
              <h3>🌟 Remember</h3>
              <p>This is just to help you discover what you enjoy learning. Keep exploring, playing, and chatting to learn more about yourself! 😊</p>
            </div>
            
            <div className="next-steps">
              <h4>Keep exploring:</h4>
              <div className="next-steps-buttons">
                <button className="btn" onClick={() => window.location.href = '/chat'}>
                  💬 Chat More
                </button>
                <button className="btn btn-secondary" onClick={() => window.location.href = '/games'}>
                  🎮 Play Games
                </button>
                <button className="btn btn-success" onClick={() => window.location.href = '/reels'}>
                  🎬 Watch Videos
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="no-interests">
          <div className="no-interests-icon">🌱</div>
          <h3>Your Learning Journey is Just Beginning!</h3>
          <p>I haven't discovered your interests yet, but that's okay! Keep chatting with me, playing games, and watching videos.</p>
          <p>The more we interact, the better I'll understand what makes you excited to learn! 😊</p>
          
          <div className="get-started-buttons">
            <button className="btn" onClick={() => window.location.href = '/chat'}>
              💬 Start Chatting
            </button>
            <button className="btn btn-secondary" onClick={() => window.location.href = '/games'}>
              🎮 Play a Game
            </button>
            <button className="btn btn-success" onClick={() => window.location.href = '/reels'}>
              🎬 Watch a Video
            </button>
          </div>
        </div>
      )}

      <div className="refresh-section">
        <button className="btn btn-secondary" onClick={loadInterests}>
          🔄 Refresh My Interests
        </button>
        <p><small>Click to see if we've discovered anything new about your interests!</small></p>
      </div>
    </div>
  );
};

export default Interests;
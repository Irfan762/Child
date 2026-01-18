import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './components/Navigation';
import Chat from './components/Chat';
import Games from './components/Games';
import Reels from './components/Reels';
import Interests from './components/Interests';
import './App.css';

function App() {
  const [sessionId, setSessionId] = useState('');

  useEffect(() => {
    // Generate or get session ID
    let storedSessionId = localStorage.getItem('learningAssistantSession');
    if (!storedSessionId) {
      storedSessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('learningAssistantSession', storedSessionId);
    }
    setSessionId(storedSessionId);
  }, []);

  if (!sessionId) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">🌟</div>
        <p>Getting ready for your learning adventure...</p>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <header className="app-header">
          <h1>🌟 Learning Adventure 🌟</h1>
          <p>Discover what makes you excited to learn!</p>
        </header>
        
        <Navigation />
        
        <main className="container">
          <Routes>
            <Route path="/" element={<Navigate to="/chat" replace />} />
            <Route path="/chat" element={<Chat sessionId={sessionId} />} />
            <Route path="/games" element={<Games sessionId={sessionId} />} />
            <Route path="/reels" element={<Reels sessionId={sessionId} />} />
            <Route path="/interests" element={<Interests sessionId={sessionId} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
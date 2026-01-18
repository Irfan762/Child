import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { path: '/chat', label: '💬 Chat', icon: '💬' },
    { path: '/games', label: '🎮 Games', icon: '🎮' },
    { path: '/reels', label: '🎬 Videos', icon: '🎬' },
    { path: '/interests', label: '⭐ My Interests', icon: '⭐' }
  ];

  return (
    <nav className="nav">
      {navItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
        >
          <span className="nav-icon">{item.icon}</span>
          <span className="nav-label">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
};

export default Navigation;
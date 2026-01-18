import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const Chat = ({ sessionId }) => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef(null);

  useEffect(() => {
    // Load chat history when component mounts
    loadChatHistory();
  }, [sessionId]);

  useEffect(() => {
    // Auto-scroll to bottom when new messages are added
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const loadChatHistory = async () => {
    try {
      const response = await axios.get(`/api/chat/history/${sessionId}`);
      const history = response.data.chatHistory || [];
      
      const formattedMessages = [];
      history.forEach(chat => {
        formattedMessages.push({ text: chat.message, sender: 'user' });
        formattedMessages.push({ text: chat.response, sender: 'bot' });
      });
      
      setMessages(formattedMessages);
      
      // If no history, show welcome message
      if (history.length === 0) {
        setMessages([{
          text: "Hi there! 😊 I'm your learning buddy! What's your name?",
          sender: 'bot'
        }]);
      }
    } catch (error) {
      console.error('Error loading chat history:', error);
      setMessages([{
        text: "Hi there! 😊 I'm your learning buddy! What's your name?",
        sender: 'bot'
      }]);
    }
  };

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = inputMessage.trim();
    setInputMessage('');
    setIsLoading(true);

    // Add user message to chat
    setMessages(prev => [...prev, { text: userMessage, sender: 'user' }]);

    try {
      const response = await axios.post('/api/chat', {
        sessionId,
        message: userMessage
      });

      // Add bot response to chat
      setMessages(prev => [...prev, { text: response.data.response, sender: 'bot' }]);
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages(prev => [...prev, { 
        text: "Oops! Something went wrong. Let's try again! 😊", 
        sender: 'bot' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  const quickResponses = [
    "I like drawing! 🎨",
    "I love animals! 🐱",
    "I enjoy reading stories! 📚",
    "I like solving puzzles! 🧩",
    "I want to help others! 💝"
  ];

  return (
    <div className="card">
      <h2>💬 Chat with Your Learning Buddy</h2>
      <p>Tell me about what you enjoy doing! I'm here to listen and learn about you. 😊</p>
      
      <div className="chat-container" ref={chatContainerRef}>
        {messages.map((message, index) => (
          <div key={index} className={`message ${message.sender}`}>
            {message.text}
          </div>
        ))}
        {isLoading && (
          <div className="message bot">
            <span className="typing-indicator">Thinking... 🤔</span>
          </div>
        )}
      </div>

      <div className="chat-input">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your message here..."
          disabled={isLoading}
        />
        <button 
          className="btn" 
          onClick={sendMessage}
          disabled={isLoading || !inputMessage.trim()}
        >
          Send 📤
        </button>
      </div>

      <div className="quick-responses">
        <p><strong>Quick responses:</strong></p>
        <div className="quick-buttons">
          {quickResponses.map((response, index) => (
            <button
              key={index}
              className="btn btn-secondary"
              onClick={() => setInputMessage(response)}
              style={{ margin: '5px', fontSize: '14px', padding: '8px 12px' }}
            >
              {response}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Chat;
const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// Chatbot responses based on interest discovery
const chatResponses = {
  greeting: [
    "Hi there! 😊 I'm your learning buddy! What's your name?",
    "Hello! I'm so excited to chat with you today! What should I call you?"
  ],
  interests: {
    art: [
      "That's awesome! Do you like drawing or painting more?",
      "Cool! What's your favorite thing to draw?",
      "I love art too! Do you prefer colors or black and white?"
    ],
    science: [
      "Science is amazing! Do you like doing experiments?",
      "Wow! What's the coolest thing you've learned about nature?",
      "That's so cool! Do you like looking at stars or learning about animals more?"
    ],
    stories: [
      "Stories are the best! Do you like reading or making up your own stories?",
      "That's wonderful! What kind of stories do you enjoy most?",
      "I love stories too! Do you like adventure stories or funny ones?"
    ],
    puzzles: [
      "Puzzles are fun! Do you like jigsaw puzzles or brain teasers?",
      "That's great! What's the hardest puzzle you've ever solved?",
      "Cool! Do you prefer number puzzles or word puzzles?"
    ],
    helping: [
      "That's so kind of you! Do you like helping at home or at school?",
      "You have a big heart! What's your favorite way to help others?",
      "That's amazing! Do you like teaching friends or taking care of things?"
    ]
  }
};

// Simple interest detection keywords
const interestKeywords = {
  art: ['draw', 'paint', 'color', 'art', 'picture', 'sketch', 'creative'],
  science: ['experiment', 'nature', 'animals', 'space', 'plants', 'science', 'discover'],
  stories: ['story', 'book', 'read', 'write', 'adventure', 'character', 'tale'],
  puzzles: ['puzzle', 'solve', 'brain', 'riddle', 'game', 'challenge', 'think'],
  helping: ['help', 'kind', 'care', 'share', 'teach', 'friend', 'family']
};

// Generate chatbot response
function generateResponse(message, chatHistory) {
  const lowerMessage = message.toLowerCase();
  
  // Check for interests in the message
  let detectedInterest = null;
  for (const [interest, keywords] of Object.entries(interestKeywords)) {
    if (keywords.some(keyword => lowerMessage.includes(keyword))) {
      detectedInterest = interest;
      break;
    }
  }
  
  if (detectedInterest && chatResponses.interests[detectedInterest]) {
    const responses = chatResponses.interests[detectedInterest];
    return responses[Math.floor(Math.random() * responses.length)];
  }
  
  // Default encouraging responses
  const defaultResponses = [
    "That sounds interesting! Tell me more about what you enjoy doing.",
    "Cool! What makes you happy when you're learning new things?",
    "That's great! Do you like doing that with friends or by yourself?",
    "Awesome! What's your favorite part about that?",
    "I'd love to know more! What other things do you like to do?"
  ];
  
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// POST /api/chat - Handle chat messages
router.post('/', async (req, res) => {
  try {
    const { sessionId, message } = req.body;
    
    if (!sessionId || !message) {
      return res.status(400).json({ error: 'Session ID and message are required' });
    }
    
    // Find or create student
    let student = await Student.findOne({ sessionId });
    if (!student) {
      student = new Student({ sessionId });
    }
    
    // Generate response
    const response = generateResponse(message, student.chatHistory);
    
    // Save chat interaction
    student.chatHistory.push({
      message,
      response,
      timestamp: new Date()
    });
    
    await student.save();
    
    res.json({ response });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/chat/history/:sessionId - Get chat history
router.get('/history/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    const student = await Student.findOne({ sessionId });
    
    if (!student) {
      return res.json({ chatHistory: [] });
    }
    
    res.json({ chatHistory: student.chatHistory });
  } catch (error) {
    console.error('Chat history error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
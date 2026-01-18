const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// Magical chatbot responses for interest discovery
const chatResponses = {
  greeting: [
    "Hi there, magical friend! ✨ I'm your learning buddy! What's your name?",
    "Hello! I'm so excited to go on this magical adventure with you today! What should I call you? 🌟"
  ],
  interests: {
    art: [
      "That's absolutely magical! Do you like drawing with colors or creating with your hands? 🎨",
      "Wow! What's your favorite magical thing to create?",
      "I love art magic too! Do you prefer bright rainbow colors or gentle soft colors? ✨"
    ],
    science: [
      "Science magic is amazing! Do you like doing magical experiments? 🔬",
      "Wow! What's the most magical thing you've learned about nature? ⭐",
      "That's so cool! Do you like looking at twinkling stars or learning about amazing animals more? 🌟"
    ],
    stories: [
      "Stories are pure magic! Do you like reading magical tales or creating your own adventures? 📚",
      "That's wonderful! What kind of magical stories make your heart happy? ✨",
      "I love story magic too! Do you like brave adventure stories or funny giggling ones? 🌟"
    ],
    puzzles: [
      "Puzzle magic is so fun! Do you like picture puzzles or brain-tickling riddles? 🧩",
      "That's amazing! What's the trickiest magical puzzle you've ever solved? ⭐",
      "Cool! Do you prefer number magic or word magic puzzles? ✨"
    ],
    helping: [
      "That's so magical and kind! Do you like helping at home or spreading magic at school? 💝",
      "You have such a beautiful magical heart! What's your favorite way to help others? 🌟",
      "That's absolutely wonderful! Do you like teaching friends magical things or taking care of special treasures? ✨"
    ]
  }
};

// Magical interest detection keywords
const interestKeywords = {
  art: ['draw', 'paint', 'color', 'art', 'picture', 'sketch', 'creative', 'make', 'craft'],
  science: ['experiment', 'nature', 'animals', 'space', 'plants', 'science', 'discover', 'explore'],
  stories: ['story', 'book', 'read', 'write', 'adventure', 'character', 'tale', 'imagine'],
  puzzles: ['puzzle', 'solve', 'brain', 'riddle', 'game', 'challenge', 'think', 'math', 'number'],
  helping: ['help', 'kind', 'care', 'share', 'teach', 'friend', 'family', 'nice']
};

// Generate magical chatbot response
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
  
  // Magical encouraging responses
  const defaultResponses = [
    "That sounds absolutely magical! Tell me more about what makes your heart sparkle! ✨",
    "Cool! What makes you feel happy and excited when you're learning new magical things? 🌟",
    "That's amazing! Do you like doing that with magical friends or by yourself? ⭐",
    "Awesome! What's your most favorite magical part about that? 💫",
    "I'd love to know more magical things about you! What other adventures do you enjoy? 🦄"
  ];
  
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// POST /api/chat - Handle magical chat messages
router.post('/', async (req, res) => {
  try {
    const { sessionId, message } = req.body;
    
    if (!sessionId || !message) {
      return res.status(400).json({ error: 'Session ID and message are required' });
    }
    
    // Find or create magical student
    let student = await Student.findOne({ sessionId });
    if (!student) {
      student = new Student({ sessionId });
    }
    
    // Generate magical response
    const response = generateResponse(message, student.chatHistory);
    
    // Save magical chat interaction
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

// GET /api/chat/history/:sessionId - Get magical chat history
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
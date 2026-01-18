const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// Magical interest analysis algorithm
function analyzeInterests(student) {
  const interests = {
    art: { score: 0, activities: [] },
    science: { score: 0, activities: [] },
    stories: { score: 0, activities: [] },
    puzzles: { score: 0, activities: [] },
    helping: { score: 0, activities: [] }
  };

  // Analyze magical chat history
  student.chatHistory.forEach(chat => {
    const message = chat.message.toLowerCase();
    
    // Art magic keywords
    if (message.includes('draw') || message.includes('paint') || message.includes('color') || message.includes('art') || message.includes('create')) {
      interests.art.score += 2;
      interests.art.activities.push('Talked about art magic in chat');
    }
    
    // Science magic keywords
    if (message.includes('experiment') || message.includes('nature') || message.includes('animal') || message.includes('science') || message.includes('explore')) {
      interests.science.score += 2;
      interests.science.activities.push('Talked about science magic in chat');
    }
    
    // Stories magic keywords
    if (message.includes('story') || message.includes('book') || message.includes('read') || message.includes('write') || message.includes('imagine')) {
      interests.stories.score += 2;
      interests.stories.activities.push('Talked about story magic in chat');
    }
    
    // Puzzles magic keywords
    if (message.includes('puzzle') || message.includes('solve') || message.includes('game') || message.includes('challenge') || message.includes('math')) {
      interests.puzzles.score += 2;
      interests.puzzles.activities.push('Talked about puzzle magic in chat');
    }
    
    // Helping magic keywords
    if (message.includes('help') || message.includes('kind') || message.includes('care') || message.includes('share') || message.includes('friend')) {
      interests.helping.score += 2;
      interests.helping.activities.push('Talked about helping magic in chat');
    }
  });

  // Analyze magical game activities
  student.gameActivities.forEach(activity => {
    const category = activity.gameType;
    if (interests[category]) {
      interests[category].score += activity.completed ? 5 : 3;
      interests[category].score += Math.min(activity.timeSpent / 60, 3); // Max 3 points for time
      interests[category].activities.push(`Played magical ${category} game`);
    }
  });

  // Analyze magical reel interactions
  student.reelInteractions.forEach(interaction => {
    const category = interaction.category;
    if (interests[category]) {
      interests[category].score += interaction.liked ? 4 : 2;
      interests[category].score += Math.min(interaction.watchTime / 30, 2); // Max 2 points for watch time
      interests[category].activities.push(`Watched magical ${category} video`);
    }
  });

  // Convert to sorted array and calculate magical confidence
  const sortedInterests = Object.entries(interests)
    .map(([category, data]) => ({
      category,
      confidence: Math.min(Math.round((data.score / 20) * 100), 100), // Max 100% magical confidence
      activities: [...new Set(data.activities)] // Remove duplicates
    }))
    .filter(interest => interest.confidence > 10) // Only include interests with >10% magical confidence
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, 3); // Top 3 magical interests

  return sortedInterests;
}

// GET /api/interests/:sessionId - Get analyzed magical interests for a student
router.get('/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    const student = await Student.findOne({ sessionId });
    
    if (!student) {
      return res.json({ 
        interests: [],
        message: 'No magical data available yet. Keep chatting and playing magical games! ✨' 
      });
    }
    
    const analyzedInterests = analyzeInterests(student);
    
    // Update student record with analyzed magical interests
    student.identifiedInterests = analyzedInterests;
    await student.save();
    
    // Generate magical friendly explanations
    const explanations = {
      art: "You seem to love being creative and magical! Drawing, painting, and making colorful magical things might be really fun for you. 🎨✨",
      science: "You're curious about how magical things work! Exploring nature, doing magical experiments, and learning about amazing animals could be exciting for you. 🔬🌟",
      stories: "You have such a magical imagination! Reading enchanted books, writing magical stories, and creating amazing adventures might be perfect for you. 📚⭐",
      puzzles: "You enjoy thinking and solving magical problems! Brain games, math magic, and magical challenges could be really enjoyable for you. 🧩💫",
      helping: "You have such a kind and magical heart! Helping others, working in magical teams, and taking care of special things might make you really happy. 💝🦄"
    };
    
    const friendlyInterests = analyzedInterests.map(interest => ({
      ...interest,
      explanation: explanations[interest.category] || "This seems magically interesting to you! ✨",
      suggestions: getMagicalSuggestions(interest.category)
    }));
    
    res.json({ 
      interests: friendlyInterests,
      message: friendlyInterests.length > 0 
        ? "Here are the magical powers I've discovered inside you! 🌟✨" 
        : "Keep exploring magical adventures! I'm still discovering what makes you sparkle. 🔮"
    });
  } catch (error) {
    console.error('Interest analysis error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Helper function to get magical activity suggestions
function getMagicalSuggestions(category) {
  const suggestions = {
    art: [
      "Try drawing your favorite magical creature",
      "Mix different colors to create magical rainbows",
      "Create a magical comic strip with your own characters",
      "Make magical art with treasures you find in nature"
    ],
    science: [
      "Watch how magical plants grow from tiny seeds",
      "Observe different types of magical clouds in the sky",
      "Learn about your favorite magical animal's home",
      "Try simple magical kitchen science experiments"
    ],
    stories: [
      "Write a magical story about your amazing day",
      "Create magical characters for your own adventure",
      "Read different types of enchanted books",
      "Tell magical stories to your family or friends"
    ],
    puzzles: [
      "Try magical jigsaw puzzles with different themes",
      "Play magical number games and brain teasers",
      "Build magical things with blocks or LEGO",
      "Solve magical riddles and word games"
    ],
    helping: [
      "Help with small magical tasks at home",
      "Teach something magical you know to a friend",
      "Take care of a magical plant or pet",
      "Organize a fun magical activity for others"
    ]
  };
  
  return suggestions[category] || [];
}

module.exports = router;
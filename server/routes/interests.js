const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// Interest analysis algorithm
function analyzeInterests(student) {
  const interests = {
    art: { score: 0, activities: [] },
    science: { score: 0, activities: [] },
    stories: { score: 0, activities: [] },
    puzzles: { score: 0, activities: [] },
    helping: { score: 0, activities: [] }
  };

  // Analyze chat history
  student.chatHistory.forEach(chat => {
    const message = chat.message.toLowerCase();
    
    // Art keywords
    if (message.includes('draw') || message.includes('paint') || message.includes('color') || message.includes('art')) {
      interests.art.score += 2;
      interests.art.activities.push('Mentioned art in chat');
    }
    
    // Science keywords
    if (message.includes('experiment') || message.includes('nature') || message.includes('animal') || message.includes('science')) {
      interests.science.score += 2;
      interests.science.activities.push('Mentioned science in chat');
    }
    
    // Stories keywords
    if (message.includes('story') || message.includes('book') || message.includes('read') || message.includes('write')) {
      interests.stories.score += 2;
      interests.stories.activities.push('Mentioned stories in chat');
    }
    
    // Puzzles keywords
    if (message.includes('puzzle') || message.includes('solve') || message.includes('game') || message.includes('challenge')) {
      interests.puzzles.score += 2;
      interests.puzzles.activities.push('Mentioned puzzles in chat');
    }
    
    // Helping keywords
    if (message.includes('help') || message.includes('kind') || message.includes('care') || message.includes('share')) {
      interests.helping.score += 2;
      interests.helping.activities.push('Mentioned helping in chat');
    }
  });

  // Analyze game activities
  student.gameActivities.forEach(activity => {
    const category = activity.gameType;
    if (interests[category]) {
      interests[category].score += activity.completed ? 5 : 3;
      interests[category].score += Math.min(activity.timeSpent / 60, 3); // Max 3 points for time
      interests[category].activities.push(`Played ${category} game`);
    }
  });

  // Analyze reel interactions
  student.reelInteractions.forEach(interaction => {
    const category = interaction.category;
    if (interests[category]) {
      interests[category].score += interaction.liked ? 4 : 2;
      interests[category].score += Math.min(interaction.watchTime / 30, 2); // Max 2 points for watch time
      interests[category].activities.push(`Watched ${category} video`);
    }
  });

  // Convert to sorted array and calculate confidence
  const sortedInterests = Object.entries(interests)
    .map(([category, data]) => ({
      category,
      confidence: Math.min(Math.round((data.score / 20) * 100), 100), // Max 100% confidence
      activities: [...new Set(data.activities)] // Remove duplicates
    }))
    .filter(interest => interest.confidence > 10) // Only include interests with >10% confidence
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, 3); // Top 3 interests

  return sortedInterests;
}

// GET /api/interests/:sessionId - Get analyzed interests for a student
router.get('/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    const student = await Student.findOne({ sessionId });
    
    if (!student) {
      return res.json({ 
        interests: [],
        message: 'No data available yet. Keep chatting and playing games!' 
      });
    }
    
    const analyzedInterests = analyzeInterests(student);
    
    // Update student record with analyzed interests
    student.identifiedInterests = analyzedInterests;
    await student.save();
    
    // Generate friendly explanations
    const explanations = {
      art: "You seem to love being creative! Drawing, painting, and making colorful things might be really fun for you. 🎨",
      science: "You're curious about how things work! Exploring nature, doing experiments, and learning about animals could be exciting for you. 🔬",
      stories: "You have a great imagination! Reading books, writing stories, and creating adventures might be perfect for you. 📚",
      puzzles: "You enjoy thinking and solving problems! Brain games, math puzzles, and challenges could be really enjoyable for you. 🧩",
      helping: "You have a kind heart! Helping others, working in teams, and taking care of things might make you really happy. 💝"
    };
    
    const friendlyInterests = analyzedInterests.map(interest => ({
      ...interest,
      explanation: explanations[interest.category] || "This seems interesting to you!",
      suggestions: getSuggestions(interest.category)
    }));
    
    res.json({ 
      interests: friendlyInterests,
      message: friendlyInterests.length > 0 
        ? "Here's what I've discovered about your interests! 😊" 
        : "Keep exploring! I'm still learning about what you enjoy."
    });
  } catch (error) {
    console.error('Interest analysis error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Helper function to get activity suggestions
function getSuggestions(category) {
  const suggestions = {
    art: [
      "Try drawing your favorite animal",
      "Mix different colors to see what happens",
      "Create a comic strip with your own characters",
      "Make art with things you find in nature"
    ],
    science: [
      "Watch how plants grow from seeds",
      "Observe different types of clouds",
      "Learn about your favorite animal's habitat",
      "Try simple kitchen science experiments"
    ],
    stories: [
      "Write a short story about your day",
      "Create characters for your own adventure",
      "Read different types of books",
      "Tell stories to your family or friends"
    ],
    puzzles: [
      "Try jigsaw puzzles with different themes",
      "Play number games and brain teasers",
      "Build things with blocks or LEGO",
      "Solve riddles and word games"
    ],
    helping: [
      "Help with small tasks at home",
      "Teach something you know to a friend",
      "Take care of a plant or pet",
      "Organize a fun activity for others"
    ]
  };
  
  return suggestions[category] || [];
}

module.exports = router;
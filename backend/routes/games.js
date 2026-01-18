const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// Available magical learning games
const games = [
  {
    id: 'color-match',
    name: 'Rainbow Color Magic',
    category: 'art',
    description: 'Match magical colors and create beautiful rainbow patterns!',
    difficulty: 'easy'
  },
  {
    id: 'animal-quiz',
    name: 'Amazing Animal Friends',
    category: 'science',
    description: 'Meet incredible magical animals from around the world!',
    difficulty: 'medium'
  },
  {
    id: 'story-builder',
    name: 'Magical Story Creator',
    category: 'stories',
    description: 'Create your own enchanted adventure stories!',
    difficulty: 'medium'
  },
  {
    id: 'number-puzzle',
    name: 'Number Magic Quest',
    category: 'puzzles',
    description: 'Solve magical number puzzles and discover patterns!',
    difficulty: 'easy'
  },
  {
    id: 'helper-hero',
    name: 'Magical Helper Hero',
    category: 'helping',
    description: 'Help magical characters solve their problems with kindness!',
    difficulty: 'easy'
  }
];

// GET /api/games - Get all magical games
router.get('/', (req, res) => {
  res.json({ games });
});

// GET /api/games/:category - Get magical games by category
router.get('/category/:category', (req, res) => {
  const { category } = req.params;
  const categoryGames = games.filter(game => game.category === category);
  res.json({ games: categoryGames });
});

// POST /api/games/play - Record magical game activity
router.post('/play', async (req, res) => {
  try {
    const { sessionId, gameId, score, timeSpent, completed } = req.body;
    
    if (!sessionId || !gameId) {
      return res.status(400).json({ error: 'Session ID and game ID are required' });
    }
    
    // Find magical game details
    const game = games.find(g => g.id === gameId);
    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }
    
    // Find or create magical student
    let student = await Student.findOne({ sessionId });
    if (!student) {
      student = new Student({ sessionId });
    }
    
    // Record magical game activity
    student.gameActivities.push({
      gameType: game.category,
      score: score || 0,
      timeSpent: timeSpent || 0,
      completed: completed || false,
      timestamp: new Date()
    });
    
    await student.save();
    
    res.json({ 
      message: 'Magical game activity recorded successfully',
      game: game.name 
    });
  } catch (error) {
    console.error('Game activity error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/games/activity/:sessionId - Get student's magical game activities
router.get('/activity/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    const student = await Student.findOne({ sessionId });
    
    if (!student) {
      return res.json({ activities: [] });
    }
    
    res.json({ activities: student.gameActivities });
  } catch (error) {
    console.error('Game activity fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
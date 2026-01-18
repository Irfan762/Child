const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// Magical educational reels/videos
const reels = [
  {
    id: 'art-1',
    title: 'Easy Drawing Magic for Kids',
    category: 'art',
    thumbnail: '/images/art-drawing.jpg',
    duration: 60,
    description: 'Learn simple magical drawing techniques!'
  },
  {
    id: 'art-2',
    title: 'Rainbow Color Mixing Magic',
    category: 'art',
    thumbnail: '/images/color-mixing.jpg',
    duration: 45,
    description: 'Discover how magical colors dance together!'
  },
  {
    id: 'science-1',
    title: 'Amazing Magical Animal Facts',
    category: 'science',
    thumbnail: '/images/animals.jpg',
    duration: 90,
    description: 'Cool magical facts about your favorite animal friends!'
  },
  {
    id: 'science-2',
    title: 'Simple Magic Science Experiments',
    category: 'science',
    thumbnail: '/images/experiments.jpg',
    duration: 120,
    description: 'Fun magical experiments you can do at home!'
  },
  {
    id: 'stories-1',
    title: 'How to Tell Magical Stories',
    category: 'stories',
    thumbnail: '/images/storytelling.jpg',
    duration: 75,
    description: 'Tips for creating absolutely amazing magical stories!'
  },
  {
    id: 'stories-2',
    title: 'Famous Magical Fairy Tales',
    category: 'stories',
    thumbnail: '/images/fairytales.jpg',
    duration: 100,
    description: 'Classic magical stories from enchanted lands!'
  },
  {
    id: 'puzzles-1',
    title: 'Brain Magic Teasers for Kids',
    category: 'puzzles',
    thumbnail: '/images/brain-teasers.jpg',
    duration: 80,
    description: 'Fun magical puzzles to make your brain sparkle!'
  },
  {
    id: 'puzzles-2',
    title: 'Math Magic Made Fun',
    category: 'puzzles',
    thumbnail: '/images/math-fun.jpg',
    duration: 95,
    description: 'Discover the magical fun side of numbers!'
  },
  {
    id: 'helping-1',
    title: 'Magical Ways to Help Others',
    category: 'helping',
    thumbnail: '/images/helping.jpg',
    duration: 70,
    description: 'Learn how small magical acts make big differences!'
  },
  {
    id: 'helping-2',
    title: 'Magical Teamwork Adventures',
    category: 'helping',
    thumbnail: '/images/teamwork.jpg',
    duration: 85,
    description: 'See how working together creates pure magic!'
  }
];

// GET /api/reels - Get all magical reels
router.get('/', (req, res) => {
  res.json({ reels });
});

// GET /api/reels/:category - Get magical reels by category
router.get('/category/:category', (req, res) => {
  const { category } = req.params;
  const categoryReels = reels.filter(reel => reel.category === category);
  res.json({ reels: categoryReels });
});

// POST /api/reels/watch - Record magical reel interaction
router.post('/watch', async (req, res) => {
  try {
    const { sessionId, reelId, watchTime, liked } = req.body;
    
    if (!sessionId || !reelId) {
      return res.status(400).json({ error: 'Session ID and reel ID are required' });
    }
    
    // Find magical reel details
    const reel = reels.find(r => r.id === reelId);
    if (!reel) {
      return res.status(404).json({ error: 'Reel not found' });
    }
    
    // Find or create magical student
    let student = await Student.findOne({ sessionId });
    if (!student) {
      student = new Student({ sessionId });
    }
    
    // Record magical reel interaction
    student.reelInteractions.push({
      reelId,
      category: reel.category,
      watchTime: watchTime || 0,
      liked: liked || false,
      timestamp: new Date()
    });
    
    await student.save();
    
    res.json({ 
      message: 'Magical reel interaction recorded successfully',
      reel: reel.title 
    });
  } catch (error) {
    console.error('Reel interaction error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/reels/interactions/:sessionId - Get student's magical reel interactions
router.get('/interactions/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    const student = await Student.findOne({ sessionId });
    
    if (!student) {
      return res.json({ interactions: [] });
    }
    
    res.json({ interactions: student.reelInteractions });
  } catch (error) {
    console.error('Reel interactions fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
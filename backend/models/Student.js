const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    default: ''
  },
  age: {
    type: Number,
    min: 9,
    max: 14
  },
  chatHistory: [{
    message: String,
    response: String,
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],
  gameActivities: [{
    gameType: String,
    score: Number,
    timeSpent: Number,
    completed: Boolean,
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],
  reelInteractions: [{
    reelId: String,
    category: String,
    watchTime: Number,
    liked: Boolean,
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],
  identifiedInterests: [{
    category: String,
    confidence: Number,
    activities: [String]
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Student', studentSchema);
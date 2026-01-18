const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/learning-assistant';
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

// Routes
app.use('/api/chat', require('./routes/chat'));
app.use('/api/games', require('./routes/games'));
app.use('/api/reels', require('./routes/reels'));
app.use('/api/interests', require('./routes/interests'));

app.get('/', (req, res) => {
  res.json({ message: 'Learning Assistant API is running!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
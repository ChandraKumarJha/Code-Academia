const express = require('express');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Get user progress
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate('lessonsCompleted.lessonId').populate('quizzesCompleted.quizId');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({
      username: user.username,
      lessonsCompleted: user.lessonsCompleted.length,
      quizzesCompleted: user.quizzesCompleted.length,
      averageScore: user.quizzesCompleted.length > 0 
        ? (user.quizzesCompleted.reduce((acc, q) => acc + q.score, 0) / user.quizzesCompleted.length).toFixed(2)
        : 0,
      quizzes: user.quizzesCompleted
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
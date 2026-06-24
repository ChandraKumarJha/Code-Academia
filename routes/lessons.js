const express = require('express');
const Lesson = require('../models/Lesson');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all lessons
router.get('/', async (req, res) => {
  try {
    const lessons = await Lesson.find().sort({ order: 1 });
    res.json(lessons);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single lesson
router.get('/:id', async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' });
    }
    res.json(lesson);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create lesson (admin only)
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, content, codeExample, difficulty, order } = req.body;
    const lesson = new Lesson({ title, description, content, codeExample, difficulty, order });
    await lesson.save();
    res.json(lesson);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
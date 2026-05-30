const Comment = require('../models/Comment');
const Discussion = require('../models/Discussion');

// Get comments for a discussion
exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ discussion: req.params.id })
      .populate('user', 'username')
      .sort({ createdAt: 1 });
    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Add comment
exports.addComment = async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id);
    if (!discussion) return res.status(404).json({ message: 'Discussion not found' });
    const comment = await Comment.create({
      text: req.body.text,
      discussion: req.params.id,
      user: req.user._id,
    });
    const populated = await comment.populate('user', 'username');
    // Emit socket event for new comment
    const io = req.app.get('io');
    io.to(req.params.id).emit('new_comment', populated);
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
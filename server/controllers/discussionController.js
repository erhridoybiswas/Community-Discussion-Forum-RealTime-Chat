const Discussion = require('../models/Discussion');

// Create discussion
exports.createDiscussion = async (req, res) => {
  try {
    const { title, content } = req.body;
    const discussion = await Discussion.create({
      title,
      content,
      author: req.user._id,
    });
    // Emit socket event for new discussion (optional notification)
    const io = req.app.get('io');
    io.emit('new_discussion', discussion); // broadcast to all
    res.status(201).json(discussion);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all discussions
exports.getDiscussions = async (req, res) => {
  try {
    const discussions = await Discussion.find()
      .populate('author', 'username')
      .sort({ createdAt: -1 });
    res.json(discussions);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Get single discussion
exports.getDiscussion = async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id)
      .populate('author', 'username');
    if (!discussion) return res.status(404).json({ message: 'Discussion not found' });
    res.json(discussion);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Update discussion
exports.updateDiscussion = async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id);
    if (!discussion) return res.status(404).json({ message: 'Discussion not found' });
    if (discussion.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    const { title, content } = req.body;
    discussion.title = title || discussion.title;
    discussion.content = content || discussion.content;
    await discussion.save();
    res.json(discussion);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete discussion
exports.deleteDiscussion = async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id);
    if (!discussion) return res.status(404).json({ message: 'Discussion not found' });
    if (discussion.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    await discussion.deleteOne();
    res.json({ message: 'Discussion removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
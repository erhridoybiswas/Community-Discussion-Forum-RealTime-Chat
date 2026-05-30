const express = require('express');
const {
  createDiscussion,
  getDiscussions,
  getDiscussion,
  updateDiscussion,
  deleteDiscussion,
} = require('../controllers/discussionController');
const protect = require('../middleware/auth');
const router = express.Router();

router.route('/')
  .get(getDiscussions)
  .post(protect, createDiscussion);

router.route('/:id')
  .get(getDiscussion)
  .put(protect, updateDiscussion)
  .delete(protect, deleteDiscussion);

module.exports = router;
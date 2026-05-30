const express = require('express');
const { getComments, addComment } = require('../controllers/commentController');
const protect = require('../middleware/auth');
const router = express.Router({ mergeParams: true }); // to access :id from discussions

router.route('/')
  .get(getComments)
  .post(protect, addComment);

module.exports = router;
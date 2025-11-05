const express = require('express');
const multer = require('multer');
const { createPost, getPosts } = require('../controllers/postController');
const router = express.Router();

// Multer setup for file uploads
const upload = multer({ dest: 'uploads/' });

router.post('/', upload.single('media'), createPost);
router.get('/', getPosts);

module.exports = router;

const Post = require('../models/Post');
const User = require('../models/User');

// Create Post
exports.createPost = async (req, res) => {
    const { userId, content } = req.body;
    const media = req.file ? req.file.path : null;

    // Validate input
    if (!content) {
        return res.status(400).json({ error: 'Content is required' });
    }

    try {
        // Ensure the user exists
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Create and save post
        const post = new Post({ userId, content, media });
        await post.save();

        res.status(201).json(post);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error creating post' });
    }
};

// Get All Posts
exports.getPosts = async (req, res) => {
    try {
        const posts = await Post.find()
            .populate('userId', 'username role profilePicture') // Include additional user fields
            .sort({ createdAt: -1 }); // Sort posts by most recent

        res.json(posts);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error fetching posts' });
    }
};

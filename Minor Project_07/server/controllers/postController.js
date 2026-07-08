const Post = require("../models/Post");


// Create Post

const createPost = async (req, res) => {
  try {
    const { description } = req.body;

    const post = await Post.create({
      user: req.user.id,
      description,
    });

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Posts

const getPosts = async (req, res) => {
  try {

    const posts = await Post.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(posts);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// Like Post
const likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    // Already Liked Post
    const alreadyLiked = post.likes.includes(req.user.id);

    if (alreadyLiked) {
      post.likes.pull(req.user.id);

      await post.save();

      return res.json({
        message: "Post unliked",
      });
    }

    post.likes.push(req.user.id);

    await post.save();

    res.json({
      message: "Post liked",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Post
const deletePost = async (req,res) => {

    try{
        const post = await Post.findById(req.params.id);
        
        if (!post) {
            return res.status(404).json({
                message: "Unauthorized",
            });
        }

        await Post.findByIdAndDelete(req.params.id);
        
        res.json({
            message: "Post Deleted Successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// Update Post
const updatePost = async (req,res) => {

    try{
        const post = await Post.findById(req.params.id);
    
        if(!post) {
            return res.status(404).json({
                message: "Post not Found",
            });
        }

        if (post.user.toString() !== req.user.id) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }

        post.description = req.body.description;

        await post.save();

        res.json(post);

    } catch(error) {

        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
  createPost,
  getPosts,
  likePost,
  deletePost,
  updatePost,
};
        
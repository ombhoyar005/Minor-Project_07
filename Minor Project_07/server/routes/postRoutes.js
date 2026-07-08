const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createPost,
  getPosts,
  likePost,
  deletePost,
  updatePost,
} = require("../controllers/postController");

router.post("/", protect, createPost);

router.get("/", getPosts);

router.put("/like/:id", protect,likePost);

router.delete("/:id",protect, deletePost);

router.put("/:id",protect, updatePost);

module.exports = router;
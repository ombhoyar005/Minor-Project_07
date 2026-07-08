function PostCard({ post, onLike, onDelete }) {
  return (
    <div className="post-card">
      <h3>{post.user.name}</h3>

      <p>{post.description}</p>

      <small>
        {new Date(post.createdAt).toLocaleString()}
      </small>

      <br />

      <button onClick={() => onLike(post._id)}>
        ❤️ {post.likes ? post.likes.length : 0}
      </button>

      <button onClick={() => onDelete(post._id)}>
        Delete
      </button>
    </div>
  );
}

export default PostCard;
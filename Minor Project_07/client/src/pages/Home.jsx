import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import API from "../services/api";
import PostCard from "../components/PostCard";


function Home() {

  const [posts, setPosts] = useState([]);
  const [description, setDescription] = useState("");

  const token = localStorage.getItem("token");

  const fetchPosts = async () => {
    const res = await API.get("/posts");
    setPosts(res.data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const createPost = async () => {
    await API.post(
      "/posts",
      { description },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setDescription("");
    fetchPosts();
  };

  const likePost = async (id) => {
    await API.put(
      `/posts/like/${id}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchPosts();
  };

  const deletePost = async (id) => {
    await API.delete(`/posts/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    fetchPosts();
  };

  return (
    <>
      <Navbar />

      <h2>Social Feed</h2>

      <textarea
        placeholder="Write something..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br />

      <button onClick={createPost}>
        Post
      </button>

      <hr />

      {posts.map((post) => (
        <PostCard
          key={post._id}
          post={post}
          onLike={likePost}
          onDelete={deletePost}
        />
      ))}
    </>
  );
}

export default Home;
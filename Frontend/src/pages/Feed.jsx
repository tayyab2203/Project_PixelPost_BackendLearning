import React, { useState, useEffect } from "react";
import axios from "axios";

const Feed = () => {
  const [posts, setPosts] = useState([
    {
      _id: "1",
      imageUrl:
        "https://ik.imagekit.io/backendl3arning/uploaded_image_Y_nSZoWoP.jpg",
      caption: "Beautiful sunset!",
    },
  ]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/posts")
      .then((res) => {
        console.log(res.data);
        setPosts(res.data.posts);
      })
      .catch((err) => console.error(err));
  }, []);
  return (
    <section className="feed-section">
      {/* <button onClick={() => (window.location.href = "/create-post")}>
        Create Post{" "}
      </button> */}
      <button onClick={() => window.location.href = '/Create-post'}>create Post</button>

      {posts.length > 0 ? (
        posts.map((post) => (
          <div key={post._id} className="post-card">
            <img src={post.image} alt={post.caption} />
            <p>{post.caption}</p>
          </div>
        ))
      ) : (
        <h1>No posts available.</h1>
      )}
    </section>
  );
};

export default Feed;

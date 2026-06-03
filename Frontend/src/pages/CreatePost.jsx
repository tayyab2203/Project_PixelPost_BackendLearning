import React from 'react'

import axios from 'axios'

const CreatePost = () => {

    const handleSubmit = async (e) => {
        e.preventDefault(); // ye is liye krte hai taki form submit hone ke baad page reload na ho
        const formData = new FormData(e.target);
        
        // for production, use this backendurl
        // https://project-pixel-post-backend-learning.vercel.app/create-post

        // And for development, use this backend url
        // http://localhost:3000/create-post
        axios.post('https://project-pixel-post-backend-learning.vercel.app/create-post', formData).then(res => {
            console.log(res.data);
            alert("Post created successfully");
        }).catch(err => {
            console.error(err);
            alert("Error creating post");
        })
    }

  return (
    <section className='create-post-section'>
      <h2>Create Post</h2>
      <form onSubmit={handleSubmit}>
        <input type="file" name = "image" accept="image/*"/>
        <input type="text" name = "caption" placeholder="Enter caption" required/>
        <button type="submit">Create Post</button>
      </form>
      <button onClick={() => window.location.href = '/feed'}>View Posts</button>
    </section>
  )
}

export default CreatePost
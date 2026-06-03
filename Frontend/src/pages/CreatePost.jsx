import React from 'react'

import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const compressImage = (file, maxWidth = 1200, quality = 0.75) => {
  return new Promise((resolve, reject) => {
    const image = new Image()
    const url = URL.createObjectURL(file)

    image.onload = () => {
      const canvas = document.createElement('canvas')
      const scale = Math.min(1, maxWidth / image.width)
      canvas.width = image.width * scale
      canvas.height = image.height * scale

      const ctx = canvas.getContext('2d')
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height)

      canvas.toBlob(
        (blob) => {
          URL.revokeObjectURL(url)
          if (blob) {
            resolve(new File([blob], file.name, { type: blob.type }))
          } else {
            reject(new Error('Image compression failed'))
          }
        },
        'image/jpeg',
        quality
      )
    }

    image.onerror = (err) => {
      URL.revokeObjectURL(url)
      reject(err)
    }

    image.src = url
  })
}

const CreatePost = () => {

    const handleSubmit = async (e) => {
        e.preventDefault(); // ye is liye krte hai taki form submit hone ke baad page reload na ho

        const form = e.target
        const imageFile = form.image.files[0]
        const caption = form.caption.value
        const formData = new FormData()

        formData.append('caption', caption)

        if (imageFile) {
          try {
            const compressedFile = await compressImage(imageFile, 1200, 0.75)
            formData.append('image', compressedFile)
          } catch (compressionError) {
            console.warn('Image compression failed, uploading original file', compressionError)
            formData.append('image', imageFile)
          }
        }

        axios.post(`${API_URL}/create-post`, formData).then(res => {
            console.log(res.data);
            alert("Post created successfully");
            form.reset()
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
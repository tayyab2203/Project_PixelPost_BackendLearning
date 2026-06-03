const express = require("express");
const multer = require("multer");
const uploadFile = require("./services/storage.service");
const postModel = require("./models/post.model");

const cors = require("cors");


const app = express();
app.use(cors());
// This will allow our frontend application running on a different origin (like http://localhost:3000) to access our backend API without any CORS issues. It will add the necessary CORS headers to the responses from our backend, allowing cross-origin requests from the frontend.


// Middleware to parse JSON bodies
app.use(express.json()); //ye middleware raw data ko json me convert krta hai

const upload = multer({storage: multer.memoryStorage()}); // This will store the uploaded file in memory as a buffer

//upload.single("image") means we are expecting a single file upload with the field name "image" in the form data
app.post("/create-post", upload.single("image"), async(req, res) => {
    console.log(req.body);
    console.log(req.file); // This will contain the uploaded file information and buffer

    const result = await uploadFile(req.file.buffer); // We are passing the file buffer to the uploadFile function to upload it to ImageKit

    const post = await postModel.create({
        image: result.url, // We are storing the URL of the uploaded image in the database
        caption: req.body.caption, // We are storing the caption from the request body in the database
    })
    return res.status(201).json({
        message: "Post created successfully",
        post,
    })
})

app.get("/posts", async (req, res)=>{
    const posts = await postModel.find(); // This will fetch all the posts from the database
    return res.status(200).json({
        message: "Posts fetched successfully",
        posts,
    })
})


module.exports = app;
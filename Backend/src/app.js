const express = require("express");
const multer = require("multer");
const mongoose = require("mongoose");
const connectDB = require("./db/db");
const uploadFile = require("./services/storage.service");
const postModel = require("./models/post.model");

const cors = require("cors");


const app = express();

// Configure CORS for production
const corsOptions = {
  origin: [
    "http://localhost:3000",
    "http://localhost:5173",
    "https://project-pixel-frontend.vercel.app"
  ],
  credentials: true,
};
app.use(cors(corsOptions));
// This will allow our frontend application running on different origins to access our backend API without any CORS issues.

// Increase request size limits for file uploads
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

const upload = multer({storage: multer.memoryStorage(), limits: { fileSize: 50 * 1024 * 1024 }}); // This will store the uploaded file in memory as a buffer

//upload.single("image") means we are expecting a single file upload with the field name "image" in the form data
const ensureDbConnected = (req, res, next) => {
    if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({
            error: 'Database not connected',
            db_state: mongoose.connection.readyState,
        });
    }
    next();
};

// app.post("/create-post", upload.single("image"), ensureDbConnected, async(req, res) => {
//     console.log(req.body);
//     console.log(req.file); // This will contain the uploaded file information and buffer

//     const result = await uploadFile(req.file.buffer); // We are passing the file buffer to the uploadFile function to upload it to ImageKit

//     const post = await postModel.create({
//         image: result.url, // We are storing the URL of the uploaded image in the database
//         caption: req.body.caption, // We are storing the caption from the request body in the database
//     })
//     return res.status(201).json({
//         message: "Post created successfully",
//         post,
//     })
// })

app.post("/create-post", upload.single("image"), async (req, res) => {
    try {
        await connectDB(); // 🔥 ADD THIS

        const result = await uploadFile(req.file.buffer);

        const post = await postModel.create({
            image: result.url,
            caption: req.body.caption,
        });

        res.status(201).json({
            message: "Post created successfully",
            post,
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});
// app.get("/posts", ensureDbConnected, async (req, res)=>{
//     const posts = await postModel.find(); // This will fetch all the posts from the database
//     return res.status(200).json({
//         message: "Posts fetched successfully",
//         posts,
//     })
// })

app.get("/posts", async (req, res) => {
    try {
        await connectDB(); // 🔥 ADD THIS

        const posts = await postModel.find();

        res.status(200).json({
            message: "Posts fetched successfully",
            posts,
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

// Simple healthcheck route to verify the app is running and CORS is applied
app.get('/health', (req, res) => {
    res.status(200).json({
      status: 'ok',
      db_state: mongoose.connection.readyState,
    });
});

// Global error handler so errors return JSON (helps debugging and keeps CORS headers)
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
});


module.exports = app;
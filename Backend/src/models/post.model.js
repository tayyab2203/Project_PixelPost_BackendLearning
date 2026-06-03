const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    image: String, // This will store the path to the uploaded image like URL or file path
    caption: String,
})

const postModel = mongoose.model("Post", postSchema); // This will create a collection named "posts" in MongoDB

module.exports = postModel;

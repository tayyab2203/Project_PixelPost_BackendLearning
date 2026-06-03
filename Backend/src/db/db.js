const mongoose = require("mongoose");

async function connectDB(){
    // await mongoose.connect("mongodb+srv://name_db_user:<db_password>@cluster0.gfkel9y.mongodb.net/posts_upload_db?retryWrites=true&w=majority");
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Connected to MongoDB");
}

module.exports = connectDB;
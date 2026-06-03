const mongoose = require("mongoose");

async function connectDB(){
    const uri = process.env.MONGO_URI;
    if(!uri){
        console.error("MONGO_URI environment variable is not set.");
        throw new Error("MONGO_URI not set");
    }

    // Reuse existing connection in serverless environments to avoid creating
    // a new connection on every cold start.
    if (global._mongoose && global._mongoose.connection && global._mongoose.connection.readyState === 1) {
        console.log("Using cached MongoDB connection");
        return global._mongoose.connection;
    }

    mongoose.set('strictQuery', true);

    try {
        const conn = await mongoose.connect(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 10000,
        });
        console.log("Connected to MongoDB");
        global._mongoose = mongoose;
        return conn;
    } catch (err) {
        console.error("MongoDB connection error:", err);
        throw err;
    }
}

module.exports = connectDB;
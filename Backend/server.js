require("dotenv").config();

const app = require("./src/app");
const connectDB = require("./src/db/db");

connectDB()
  .then(() => {
    console.log("MongoDB connected, starting server");
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB:", err);
    process.exit(1);
  });
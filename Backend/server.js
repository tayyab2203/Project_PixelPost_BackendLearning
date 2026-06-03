require("dotenv").config();

const app = require("./src/app");
const connectDB = require("./src/db/db");

if (require.main === module) {
  connectDB()
    .then(() => {
      const port = process.env.PORT || 3000;
      app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
      });
    })
    .catch((err) => {
      console.error("Failed to connect to MongoDB:", err);
      process.exit(1);
    });
}

module.exports = app;
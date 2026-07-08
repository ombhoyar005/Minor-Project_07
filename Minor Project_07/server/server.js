const cors = require("cors");
const express = require("express");
const app = express();
app.use(cors());
app.use(express.json());
const connectDB = require("./config/db");
const dotenv = require("dotenv");
const protect = require("./middleware/authMiddleware");
const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");

app.use("/api/posts", postRoutes);
app.use("/api/auth",authRoutes);
app.get("/api/profile", protect, (req, res) => {
    res.json({
        message: "Welcome to your profile!",
    userId: req.user.id,
});
});
dotenv.config();

connectDB();


app.get("/", (req, res) => {
  res.send("Social Media API Running...");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
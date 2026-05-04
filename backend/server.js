const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// const userRoutes = require("./routes/usersRoutes");
// const imageRoutes = require("./routes/imageRoutes");
const authRoutes = require("./routes/authRoutes");
// app.use("/api/users", userRoutes);
// app.use("/api/images", imageRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("API Running Successfully ");
});


mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("DB Connected"))
.catch(err => console.log("DB Error:", err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on", PORT);
});
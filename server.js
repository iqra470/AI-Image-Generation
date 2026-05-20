const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const fileUpload = require("express-fileupload");

const app = express();
app.use(fileUpload()); // 🔥 important

const authRoutes = require("./routes/auth");



app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);




// routes
app.use("/api/generate", require("./routes/generate"));



mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));
// MongoDB connect
// mongoose.connect("mongodb://127.0.0.1:27017/visionDB")
//   .then(() => console.log("MongoDB Connected"))
//   .catch(err => console.log(err));

// Server start
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
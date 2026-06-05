require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected ✔"))
.catch(err => console.log("MongoDB Error ❌", err));

// Test route
app.get("/", (req, res) => {
    res.send("Task Management Backend is Running 🚀");
});

// Server start
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log("MONGO_URI:", process.env.MONGO_URI);
});

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test API
app.get("/", (req, res) => {
    res.send("Backend is working!");
});

// API to receive frontend data
app.post("/api/user", (req, res) => {

    const { name } = req.body;

    res.json({
        success: true,
        message: "Data received successfully!",
        username: name
    });

});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});


const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./models/user");

const app = express();

app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected!");

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server running on ${PORT}`);
        });
    })
    .catch((error) => {
        console.log(error);
        process.exit(1);
    });

// Home route
app.get("/", (req, res) => {
    res.send("Backend and MongoDB working!");
});

// POST API - Save user
app.post("/api/users", async (req, res) => {

    try {

        const { name, email, age } = req.body;

        const newUser = await User.create({
            name,
            email,
            age
        });

        res.status(201).json({
            message: "User saved successfully!",
            user: newUser
        });

    } catch (error) {

        res.status(400).json({
            message: "Error saving user",
            error: error.message
        });

    }

});

// GET API - Get all users
app.get("/api/users", async (req, res) => {

    try {

        const users = await User.find();

        res.json(users);

    } catch (error) {

        res.status(500).json({
            message: "Error fetching users"
        });

    }

});





const mongoose = require("mongoose");

// Create user schema
const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    age: {
        type: Number,
        required: true
    }

});

// Create model
const User = mongoose.model("User", userSchema);

module.exports = User;

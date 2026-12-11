
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Nutrify Backend is Running");
});

// User Schema
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name Is Required"],
        minlength: [3, "At least 3 characters needed"]
    },
    age: {
        type: Number,
        required: [true, "Age Is Required"],
        min: [16, "Minimum age should be 16"]
    },
    email: {
        type: String,
        unique: true,
        required: [true, "Email Is Required"]
    },
    password: {
        type: String,
        required: [true, "Password Is Required"],
        minlength: [8, "Minimum 8 characters are required"]
    }
}, {
    timestamps: true
});

const userModel = mongoose.model("users", userSchema);

// Register API
app.post("/register", async (req, res) => {
    try {
        const body = req.body;

        const user = await userModel.create(body);

        res.status(201).send({
            message: "User Registered Successfully",
            user: user
        });

    } catch (err) {
        res.status(400).send({
            message: "Registration Failed",
            error: err.message
        });
    }
});

// Get Users API
app.get("/users", async (req, res) => {
    try {
        const data = await userModel.find().select("-password");
        res.send(data);

    } catch (err) {
        res.status(500).send({
            message: "Unable to get users",
            error: err.message
        });
    }
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Atlas Database Connected");
    })
    .catch((err) => {
        console.log("Database Connection Error:", err.message);
    });

// Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is Running on port ${PORT}`);
});


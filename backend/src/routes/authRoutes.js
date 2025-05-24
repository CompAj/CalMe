import express from "express";
import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import "dotenv/config";
const router = express.Router();

const generateToken = (userId) => {
    return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "30d" });
};


router.post('/register', async (req, res) => {

    try {

        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ message: "All feilds are required" });
        };

        if (password.length < 8) {
            return res.status(400).json({ message: "Password should be at least 8 characters long" });
        };

        if (username.length < 5) {
            return res.status(400).json({ message: "Username should be at least 6 characters long" });
        };

        // Check if user already exists
        const exitsingEmail = await User.findOne({ email });
        if (exitsingEmail) return res.status(400).json({ message: "Email already exists" });

        const existingUsername = await User.findOne({ username });
        if (existingUsername) return res.status(400).json({ message: "Username already exists" });

        // Random Profile Image
        const profileImage = `https://api.dicebear.com/7.x/acataaars/svg?seed=${username}`;

        const user = new User({
            email,
            username,
            password,
            profileImage,
        })

        await user.save();

        const token = generateToken(user._id);

        res.status(201).json({
            token,
            user: {
                id: user._id,
                username: user.username,
                profileImage: user.profileImage
            }
        })

    } catch (err) {
        console.log("Error in the register route", err);
        res.status(500).json({ message: "Internal server error" });
    }
});

router.post('/login', async (req, res) => {
    res.send("greetings world");
})


export default router; 
import express, { json } from "express";
import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import "dotenv/config";
import protectRoute from "../middleware/auth.middleware.js";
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
                profileImage: user.profileImage,
                email: user.email,
            }
        })

    } catch (err) {
        console.log("Error in the register route", err);
        res.status(500).json({ message: "Internal server error" });
    }
});

router.post('/login', async (req, res) => {

    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "All feilds are required" });
        };

        // Check if user exists
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid credentials" });

        // Check if password exists
        const isPasswordCorrect = await user.comparePassword(password);
        if (!isPasswordCorrect) return res.status(400).json({ messag: "Invalid credentials" })

        // Generate token
        const token = generateToken(user._id);

        res.status(201).json({
            token,
            user: {
                id: user._id,
                username: user.username,
                profileImage: user.profileImage,
                email: user.email,
            },
        });
    } catch (error) {
        console.log("Error in login route", error);
        res.status(500).json({ message: "Internal server error" });
    };
})

router.post('/get-token', protectRoute, async (req, res) => {
    const credentials = Buffer.from(`${process.env.CLIENT_ID}:${process.env.CLIENT_PASSWORD}`).toString('base64');
    const body = new URLSearchParams({
        grant_type: 'client_credentials',
        scope: 'basic'
    });

    try {

        const response = await fetch('https://oauth.fatsecret.com/connect/token', {
            method: "POST",
            headers: {
                'Content-Type': "application/x-www-form-urlencoded",
                'Authorization': `Basic ${credentials}`
            },
            body: body.toString()
        })

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(JSON.stringify(errorData));
        }

        const data = await response.json();
        return res.json(data);

    } catch (error) {
        res.status(500).json({ message: "Internal server error", success: false })
        console.log('Error in authRoutes', error);
    }
})

export default router; 
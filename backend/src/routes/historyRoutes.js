import express from "express";
import DailyTotal from "../models/DailyTotals.js";
import protectRoute from "../middleware/auth.middleware.js";

const router = express.Router();

router.get('/dailyTotal', protectRoute, async (req, res) => {
    try {
        // Grab the current date
        const now = new Date();

        const today = new Date().toISOString().split("T")[0];


        const dailyTotal = await DailyTotal.findOne({
            date: today,
            user: req.user._id,
        });

        if (!dailyTotal) {
            const newDailyTotal = new DailyTotal({
                calories: 0,
                proteins: 0,
                carbs: 0,
                fats: 0,
                date: today,
                user: req.user._id,
            })

            await newDailyTotal.save();

            return res.status(201).json({
                success: true,
                dailyTotal: newDailyTotal
            });
        }

        return res.status(200).json({
            success: true,
            dailyTotal,
        })



    } catch (error) {
        console.log("Error in historyRoutes", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
})

export default router;



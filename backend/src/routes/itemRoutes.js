import express from "express";
import protectRoute from "../middleware/auth.middleware.js";
import Item from "../models/Item.js";
import { getIconInfo, FOOD_ICONS } from "../constants/icons.js";

const router = express.Router();

// Creates a copy of the item 
function createSnapShot(item, iconInfo) {
    return {
        _id: item.id,
        name: item.name,
        calories: item.calories,
        qty: item.qty,
        iconName: iconInfo.name,
        iconURL: iconInfo.iconUrl,
        iconID: iconInfo.iconId,
        createdAt: item.createdAt,
        updatedAt: item.updatedAt,
    }
};


router.post('/', protectRoute, async (req, res) => {

    try {
        const { name, calories, qty, iconName } = req.body;

        if (!name || calories < 0 || qty > 5000 || !iconName) {
            return res.status(400).json({ message: "All fields are required" })
        }

        const iconInfo = getIconInfo(iconName);

        const item = new Item({
            name,
            calories,
            qty,
            iconID: iconInfo.iconId,
            iconURL: iconInfo.iconUrl,
            iconName: iconInfo.iconName,
        });

        await item.save();

        const itemSnapShot = createSnapShot(item, iconInfo);

        res.status(201).json({
            success: true,
            item: itemSnapShot
        })
    } catch (error) {
        console.log("Error in itemsRoutes", error);
        return res.status(500).json({ message: "Internal server error" });
    }
});

export default router; 
import express from "express";
import protectRoute from "../middleware/auth.middleware.js";
import Item from "../models/Item.js";
import { getIconInfo, FOOD_ICONS } from "../constants/icons.js";
import ItemTemplate from "../models/templates/ItemTemplate.js";
const router = express.Router();

/**
 * Creates a new template of a new food items for searching purposes
 * Then save the food item indviusally and returns it back 
 */
router.post('/new', protectRoute, async (req, res) => {

    try {

        const {
            name,
            caloriesPer100g,
            proteinPer100g,
            fatPer100g,
            carbsPer100g,
            iconName,
            qnty,
        } = req.body;

        // Sanatize Data Here

        // If success
        const icon = getIconInfo(iconName);
        const multiplier = qnty / 100;
        const itemTemplate = new ItemTemplate({
            name,
            caloriesPer100g,
            proteinPer100g,
            fatPer100g,
            carbsPer100g,
            iconID: icon.iconId,
            iconName: icon.iconName,
            iconURL: icon.iconUrl
        });

        await itemTemplate.save();

        const item = new Item({
            name,
            calories: multiplier * caloriesPer100g,
            protien: multiplier * proteinPer100g,
            fat: multiplier * fatPer100g,
            carbs: multiplier * carbsPer100g,
            iconID: icon.iconId,
            iconName: icon.iconName,
            iconURL: icon.iconUrl
        });

        await item.save();

        return res.status(201).json({
            message: "Item template created and item saved",
            item
        });


    } catch (error) {
        console.log("Error in itemsRoutes", error);
        return res.status(500).json({ message: "Internal server error" });
    }
});


// Adds the food after search
router.post('/add/:id', protectRoute, async (req, res) => {
    try {

        const id = req.params.id;
        const { qnty } = req.body;

        // Sanatize Data Here

        const itemTemplate = await ItemTemplate.findById(id);
        if (!itemTemplate) return res.status(401).json({ message: "Item not found" });

        const multiplier = qnty / 100;
        const item = new Item({
            name: itemTemplate.name,
            calories: multiplier * itemTemplate.caloriesPer100g,
            protein: multiplier * itemTemplate.proteinPer100g,
            carbs: multiplier * itemTemplate.carbsPer100g,
            fat: multiplier * itemTemplate.fatPer100g,
            iconID: itemTemplate.iconID,
            iconURL: itemTemplate.iconURL,
            iconName: itemTemplate.iconName,
        });

        await item.save();
        res.status(201).json({
            item
        });

    } catch (error) {
        console.log("Error is itemRoutes", error);
        res.status(500).json({ messsage: "Internal server error" })
    }
})




/**
 * Search with pagination (Might move to a seperate route)
 */
// router.get('/search', protectRoute, async (req, res) => {
//     try {

//         const page = req.query.page || 1;
//         const limit = req.query.limit || 5;
//         const skip = (page - 1) * limit;

//         const items = await Item.find()
//             .sort()
//             .skip(skip)
//             .limit(limit)
//             .populate("user", "username");

//         res.status(200).json({
//             items
//         });

//     } catch (error) {
//         console.log("Error in itemRoutes", error);
//         res.status(500).json({ message: "Internal server error" });
//     }
// });

// Deletes item for templates
router.delete('/template/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const itemTemplate = await ItemTemplate.findById(id);
        if (!itemTemplate) return res.status(400).json({ message: "Invlaid ID" });

        if (itemTemplate.user.toString() !== req.user._id) return res.status(401).json("Unauthorized");

        await itemTemplate.deleteOne();

        res.json({ message: "Item template deleted successfully" });

    } catch (error) {
        console.log("Error in the itemsRoute", error);
        res.status(500).json({ message: "Internal server error" });
    }
})


// Delete Route for items
router.delete('/:id', async (req, res) => {

    try {
        const id = req.params.id;
        const item = await Item.findById(id);
        if (!item) return res.status(400).json({ message: "Invlaid ID" });

        if (item.user.toString() !== req.user._id) return res.status(401).json("Unauthorized");

        await item.deleteOne();

        res.json({ message: "Item deleted successfully" });

    } catch (error) {
        console.log("Error in the itemsRoute", error);
        res.status(500).json({ message: "Internal server error" });
    }
});


router.post('/search', async (req, res) => {
    const { search, token, pageNumber } = req.body;
    // Needs to be some validation checks here
    const body = new URLSearchParams({
        method: "foods.search",
        search_expression: search,
        format: "json",
        max_results: "10",
        page_number: `${pageNumber}`
    })

    try {
        const response = await fetch('https://platform.fatsecret.com/rest/server.api', {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                "Authorization": `Bearer ${token}`
            },

            body: body.toString()
        })

        // Need to do an error check here

        const data = await response.json();
        if (data.foods && data.foods.food) {
            const foods = data.foods.food;
            const parsedFoods = Array.isArray(foods) ? foods.map(parseFoodDescription) : [parseFoodDescription(foods)];
            data.foods.food = parsedFoods;
        }

        return res.status(200).json(data);


    } catch (error) {
        console.log("Error in itemRoutes", error);
        return res.status(500).json({ message: "Internal server error" });
    }
})


function parseFoodDescription(foodItem) {
    const description = foodItem.food_description;

    // Check if the description exists and is a string
    if (!description || typeof description !== 'string') {
        return {
            ...foodItem,
            nutritionalInfo: {}
        };
    }

    // Safely split the string by the " - " to remove the "Per 100g" part
    const cleanDescription = description.split(' - ')[1];

    if (!cleanDescription) {
        return {
            ...foodItem,
            nutritionalInfo: {}
        };
    }

    const parts = cleanDescription.split('|');
    const nutritionalInfo = {};

    parts.forEach(part => {
        const [key, valueString] = part.split(':');
        if (key && valueString) {
            const trimmedKey = key.trim().toLowerCase();
            const trimmedValue = valueString.trim();

            const value = parseFloat(trimmedValue);
            const unit = trimmedValue.replace(/[0-9.]/g, '');

            if (!isNaN(value)) {
                nutritionalInfo[trimmedKey] = {
                    value: value,
                    unit: unit
                };
            }
        }
    });

    return {
        ...foodItem,
        nutritionalInfo: nutritionalInfo
    };
}


router.post('/get_item', async (req, res) => {
    const { itemID, token } = req.body;
    const body = new URLSearchParams({
        method: 'food.get.v4',
        food_id: itemID,
        format: 'json'
    });
    try {

        const response = await fetch('https://platform.fatsecret.com/rest/food/v4', {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                "Authorization": `Bearer ${token}`
            },

            body: body.toString()
        })

        const data = await response.json();
        console.log(data);
        return res.status(200).json({ data });


    } catch (error) {
        console.log('Error in itemsRoutes', error);
        res.status(500).json({ message: "Internal server error" });
    }


})


export default router; 
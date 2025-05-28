import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },

    calories: {
        type: Number,
        min: 0,
        max: 10000,
        required: true,
    },

    qty: {
        type: Number,
        min: 1,
        max: 5000,
        required: true, 
    },

    image: {
        type: String,
        required: true,
    },

    tag: "Food",

}, { timestamps: true });

const Item = mongoose.model("Item", itemSchema);

export default Item; 
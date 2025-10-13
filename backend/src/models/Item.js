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

    protein: {
        type: Number,
        required: false,
    },

    carbs: {
        type: Number,
        required: false
    },

    fat: {
        type: Number,
        required: false
    },

    iconID: {
        type: String,
        required: true
    },

    iconURL: {
        type: String,
        required: true
    },

    iconName: {
        type: String,
        required: true
    },

    tag: {
        type: String,
        required: true,
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    }

}, { timestamps: true });

const Item = mongoose.model("Item", itemSchema);

export default Item; 
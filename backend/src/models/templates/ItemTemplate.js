import mongoose from "mongoose";


const itemTemplateSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },

    caloriesPer100g: {
        type: Number,
        required: true,
    },

    proteinPer100g: {
        type: Number,
        required: false,
    },

    carbsPer100g: {
        type: Number,
        required: false
    },

    fatPer100g: {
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

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: false,
    },

});


const ItemTemplate = mongoose.model("itemTemplate", itemTemplateSchema);

export default ItemTemplate; 
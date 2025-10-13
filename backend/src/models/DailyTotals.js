import mongoose from "mongoose";

const dailyTotalSchema = new mongoose.Schema({

    calories: {
        type: Number,
        default: 0,
    },

    proteins: {
        type: Number,
        default: 0,
    },

    fats: {
        type: Number,
        default: 0,
    },

    carbs: {
        type: Number,
        default: 0,
    },

    date: {
        type: String,
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    }
}, { timestamps: true });

const DailyTotal = mongoose.model("DailyTotal", dailyTotalSchema);

export default DailyTotal; 
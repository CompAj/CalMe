import express from "express";
import "dotenv/config";
import authRoutes from './routes/authRoutes.js';
import itemRoutes from './routes/itemRoutes.js';
import historyRoutes from './routes/historyRoutes.js'
import { connectDB } from "./lib/db.js";
import job from "./lib/cron.js";

const app = express();
const PORT = process.env.PORT || 3000;

//job.start();
app.use(express.json());
app.use('/images', express.static('public'));


app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/history", historyRoutes);

app.listen(PORT, async () => {
    console.log(`Listening on port ${PORT}`);
    connectDB();
});


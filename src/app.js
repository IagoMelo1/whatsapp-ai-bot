import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import webhookRoutes from "./routes/webhookRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/webhook", webhookRoutes);

app.get("/", (req, res) => {
    res.status(200).json({ message: "Bot backend is running." });
});

export default app;
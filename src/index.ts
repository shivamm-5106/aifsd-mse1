import express from "express";
import connectDB from "./config/db.js";
import router from "./routes/bookRoutes.js";

const app = express();

app.use(express.json());

connectDB();

app.use("/api", router);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
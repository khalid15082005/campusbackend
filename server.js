import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import navigationRoutes from "./routes/navigationRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/campus");

app.use("/api/navigation", navigationRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
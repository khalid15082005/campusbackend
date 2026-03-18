import express from "express";
import {
  saveNavigation,
  getNavigationHistory,
} from "../controllers/navigationController.js";

const router = express.Router();

router.post("/", saveNavigation);
router.get("/", getNavigationHistory);

export default router;
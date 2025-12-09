import express from "express";
import { run } from "../controllers/execController.js";

const router = express.Router();
router.post("/", run); // POST /exec { code: "..." }
export default router;
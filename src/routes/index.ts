
import adminControllers from "../controllers/adminControllers";

import { Router } from "express";

const router = Router();


router.get("/admin", adminControllers )
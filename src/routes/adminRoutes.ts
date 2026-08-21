import { Router } from "express";
import { stats, GetRevenueChartData} from "../controllers/admin/overview";

const router = Router();

// overview page
router.get("/admin/overview",  stats)
router.get("/admin/revenue-status", GetRevenueChartData )


// clubs page to be added here



export default router;
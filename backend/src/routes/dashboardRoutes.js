import { Router } from "express";

import { getDashboardMetrics } from "../controllers/dashboardController.js";
import { ensureAuthenticated } from "../middlewares/authMiddleware.js";

const dashboardRoutes = Router();

dashboardRoutes.get("/", ensureAuthenticated, getDashboardMetrics);

export default dashboardRoutes;

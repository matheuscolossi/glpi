import { Router } from "express";

import { getCurrentUser, login, register } from "../controllers/authController.js";
import { ensureAuthenticated } from "../middlewares/authMiddleware.js";
import { allowRoles } from "../middlewares/roleMiddleware.js";

const authRoutes = Router();

authRoutes.post("/login", login);
authRoutes.post("/register", ensureAuthenticated, allowRoles("ADMIN"), register);
authRoutes.get("/me", ensureAuthenticated, getCurrentUser);

export default authRoutes;

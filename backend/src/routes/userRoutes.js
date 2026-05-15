import { Router } from "express";

import { listTechnicians } from "../controllers/userController.js";
import { ensureAuthenticated } from "../middlewares/authMiddleware.js";
import { allowRoles } from "../middlewares/roleMiddleware.js";

const userRoutes = Router();

userRoutes.get("/technicians", ensureAuthenticated, allowRoles("TECHNICIAN", "ADMIN"), listTechnicians);

export default userRoutes;

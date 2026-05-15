import { Router } from "express";

import { addFollowUp, listFollowUps } from "../controllers/followUpController.js";
import { ensureAuthenticated } from "../middlewares/authMiddleware.js";

const followUpRoutes = Router();

followUpRoutes.use(ensureAuthenticated);

followUpRoutes.get("/:ticketId/follow-ups", listFollowUps);
followUpRoutes.post("/:ticketId/follow-ups", addFollowUp);

export default followUpRoutes;

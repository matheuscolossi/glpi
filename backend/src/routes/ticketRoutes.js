import { Router } from "express";

import {
  assignTicket,
  createTicket,
  getTicketById,
  listTickets,
  updateTicket
} from "../controllers/ticketController.js";
import { ensureAuthenticated } from "../middlewares/authMiddleware.js";
import { allowRoles } from "../middlewares/roleMiddleware.js";

const ticketRoutes = Router();

ticketRoutes.use(ensureAuthenticated);

ticketRoutes.get("/", listTickets);
ticketRoutes.post("/", createTicket);
ticketRoutes.get("/:ticketId", getTicketById);
ticketRoutes.patch("/:ticketId", allowRoles("TECHNICIAN", "ADMIN"), updateTicket);
ticketRoutes.patch("/:ticketId/assign", allowRoles("TECHNICIAN", "ADMIN"), assignTicket);

export default ticketRoutes;

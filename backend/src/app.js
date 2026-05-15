import cors from "cors";
import express from "express";

import authRoutes from "./routes/authRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import followUpRoutes from "./routes/followUpRoutes.js";
import ticketRoutes from "./routes/ticketRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173"
  })
);
app.use(express.json());

app.get("/health", (request, response) => {
  response.json({ status: "ok", service: "cham-api" });
});

app.use("/auth", authRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/tickets", ticketRoutes);
app.use("/tickets", followUpRoutes);
app.use("/users", userRoutes);

app.use((request, response) => {
  response.status(404).json({ message: "Rota nao encontrada." });
});

export default app;

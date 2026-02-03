import { Router } from "express";
import { authRoutes } from "./modules/auth/auth.routes";

export const routes = Router();

routes.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

routes.use("/auth", authRoutes);

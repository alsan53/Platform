import { Router } from "express";
import {
  adminSessionStatus,
  clearSessionCookie,
  createAdminSession,
} from "../middleware/adminAuth.js";

const router = Router();

router.get("/session", adminSessionStatus);
router.post("/session", (request, response) => {
  createAdminSession(request, response);
});
router.delete("/session", (_request, response) => {
  clearSessionCookie(response);
  response.status(204).end();
});

export default router;

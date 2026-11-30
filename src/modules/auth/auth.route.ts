import { Router } from "express";
import { authController } from "./auth.controller";
import validateRequest from "../../middleware/validateRequest.middleware";
import { registerValidationSchema } from "./auth.validation";

const router = Router();

router.post("/signup",
  validateRequest(registerValidationSchema),
  authController.signup);

export const authRouter = router;
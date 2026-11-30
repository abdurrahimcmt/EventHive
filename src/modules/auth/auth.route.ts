import { Router } from "express";
import { authController } from "./auth.controller";
import validateRequest from "../../middleware/validateRequest.middleware";
import { loginValidationSchema, registerValidationSchema } from "./auth.validation";

const router = Router();

router.post("/signup",
  validateRequest(registerValidationSchema),
  authController.signup);

router.post("/login",
  validateRequest(loginValidationSchema),
  authController.login);

export const authRouter = router;
import type { RequestHandler } from "express";
import AppError from "../../utils/AppError";
import { authService } from "./auth.service";
import sendResponse from "../../utils/sendResponse";

const signup: RequestHandler = async (req, res) => {

  const user = await authService.registerUser(req.body);
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "User registered",
    data: user
  });

}

const login: RequestHandler = async (req, res) => {
  const result = await authService.loginUser(req.body);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Login successful",
    data: result
  });
}

export const authController = {
  signup,
  login
}
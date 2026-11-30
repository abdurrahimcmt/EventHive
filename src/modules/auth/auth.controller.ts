import type { RequestHandler } from "express";
import AppError from "../../utils/AppError";
import { authService } from "./auth.service";
import sendResponse from "../../utils/sendResponse";

const signup: RequestHandler = async(req, res, NextFunction) => {
  try {
    const user = await authService.registerUser(req.body);
    sendResponse(res,{
      statusCode: 201,
      success: true,
      message: "User registered successfully",
      data: user
    });
  } catch (error: any) {
    throw new AppError(error.message, 500);
  }
}

export const authController = {
  signup
}
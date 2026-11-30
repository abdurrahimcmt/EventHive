import type { RequestHandler } from "express";
import AppError from "../../utils/AppError";

const signup: RequestHandler = async(req, res, NextFunction) => {
  try {
    
  } catch (error: any) {
    throw new AppError(error.message, 500);
  }
}

export const authController = {
  signup
}
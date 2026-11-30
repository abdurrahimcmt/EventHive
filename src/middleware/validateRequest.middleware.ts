import { z } from "zod";
import AppError from "../utils/AppError";
import type { NextFunction, Request, Response } from "express";

const validateRequest = (schema: z.ZodType) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.join(".") || "body",
        message: issue.message,
      }));

      return next(
        new AppError("Validation Error", 400, errors)
      );
    }

    req.body = result.data;
    next();
  };
};

export default validateRequest;

import type { NextFunction, Request, Response } from "express";
import AppError from "../utils/AppError";
import type { ZodType } from "zod";

const validateRequest = (schema: ZodType) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return next(
        new AppError(
          result.error.issues
            .map((issue) => issue.message)
            .join(", "),
          400
        )
      );
    }

    req.body = result.data;

    next();
  };
};

export default validateRequest;
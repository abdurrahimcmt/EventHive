import type { NextFunction, Request, Response } from "express";


const error = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {

  const statusCode =
    "statusCode" in err && typeof err.statusCode === "number"
      ? err.statusCode
      : 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
};

export default error;
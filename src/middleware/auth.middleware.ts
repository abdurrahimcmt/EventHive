import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import type { Role } from "../types";
import config from "../config/env";
import AppError from "../utils/AppError";
import { authRepository } from "../modules/auth/auth.repository";


const auth = (...roles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        return next(new AppError("Authorization token is missing!", 401));
      }
      // const token = authHadeer?.startsWith("Bearer ") ? authHadeer.split(" ")[1] : authHadeer
      const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : authHeader.trim();

      if (!token) {
        return next(new AppError("Invalid token", 401));
      }
      //const decode = jwt.verify(token as string, config.jwt_secret as string) as JwtPayload;
      // Verify JWT
      let decode: JwtPayload;

      try {
        const verified = jwt.verify(
          token,
          config.jwt_secret as string
        );

        if (
          typeof verified === "string" || typeof verified.id !== "number" || !verified.role) {
          return next(new AppError("Invalid token", 401));
        }

        decode = verified;
      } catch {
        return next(new AppError("Invalid or expired token", 401));
      }

      const user = await authRepository.findUserById(decode.id);
      if (!user) {
        return next(new AppError("invalid token", 401));
      }

      if (roles.length && !roles.includes(user.role)) {
        return next(new AppError("You do not have permission to access this resource", 403));
      }
      req.user = {
        id: user.id,
        role: user.role,
      };
      return next();
    } catch (error) {
      return next(error)
    }
  };
}
export default auth;
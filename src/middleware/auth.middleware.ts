import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import type { Role } from "../types";
import config from "../config/env";
import AppError from "../utils/AppError";
import { authRepository } from "../modules/auth/auth.repository";


const auth = (...roles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authHadeer = req.headers.authorization;
      if (!authHadeer) {
        next(new AppError("Authorization token is missing!", 401));
      }
      const token = authHadeer?.startsWith("Bearer ") ? authHadeer.split(" ")[1] : authHadeer
      const decode = jwt.verify(token as string, config.jwt_secret as string) as JwtPayload;
      const user = await authRepository.findUserById(decode.id);
      if (!user) {
        next(new AppError("invalid token", 401));
      }

      if (roles.length && !roles.includes(user.role)) {
        next(new AppError("callar is not an " + roles[0], 403));
      }
      req.user = decode;
      next();
    } catch (error: any) {
      next(new AppError(error.message, 401))
    }
  };
}
export default auth;
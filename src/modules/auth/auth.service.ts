import type { IUser } from "./auth.interface";
import bcript from "bcrypt";
import type { loginOutput, RegisterOutput } from "./auth.validation";
import { authRepository } from "./auth.repository";
import AppError from "../../utils/AppError";
import jwt from "jsonwebtoken";
import config from "../../config/env";

const registerUser = async (payload: RegisterOutput) => {

  const { name, email, password, role } = payload;
  const existingUser = await authRepository.findUserByEmail(email);
  if (existingUser) {
    throw new AppError("Email already registered", 409);
  }
  const hashPassword = await bcript.hash(password, 10);

  const newUser = await authRepository.registerUserIntoDb({
    ...payload,
    password: hashPassword
  });
  return newUser;
}

const loginUser = async (payload: loginOutput) => {
  const { email, password } = payload;
  const userInfo = await authRepository.findUserByEmail(email);
  if (!userInfo) {
    throw new AppError("Invalid email or password", 401);
  }
  const isValidPassword = await bcript.compare(password, userInfo.password);
  if (!isValidPassword) {
    throw new AppError("Invalid email or password", 401);
  }

  const jwtPayload = {
    id: userInfo.id,
    name: userInfo.role
  }
  console.log(jwtPayload);
  const token = jwt.sign(jwtPayload, config.jwt_secret, {
    expiresIn: "7d"
  });
  const user = {
    id: userInfo.id,
    name: userInfo.name,
    email: userInfo.email,
    role: userInfo.role
  };
  console.log(user);
  return { token, user }
}

export const authService = {
  registerUser,
  loginUser
}
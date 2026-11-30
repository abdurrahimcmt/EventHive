import type { IUser } from "./auth.interface";
import bcript from "bcrypt"
import type { RegisterOutput } from "./auth.validation";
import { authRepository } from "./auth.repository";
import AppError from "../../utils/AppError";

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
export const authService = {
  registerUser
}
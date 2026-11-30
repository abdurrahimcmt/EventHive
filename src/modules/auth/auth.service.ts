import type { IUser } from "./auth.interface";
import bcript from "bcrypt";
import type { loginOutput, RegisterOutput } from "./auth.validation";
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

const loginUser = async (payload: loginOutput) => {
  const { email, password } = payload;
  const user = await authRepository.findUserByEmail(email);
  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }
  const isValidPassword = await bcript.compare(password, user.password);
  if (!isValidPassword) {
    throw new AppError("Invalid email or password", 401);
  }

  // const jwtPayload = {
  //   id: 
  // }

}

export const authService = {
  registerUser
}
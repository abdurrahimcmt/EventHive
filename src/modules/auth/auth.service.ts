import type { IUser } from "./auth.interface";

const registerUser = async(payload: IUser) => {
  const {name, email, password, role } = payload;
 // const hashPassword = await bcrypt
}
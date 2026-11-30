import { pool } from "../../config/db";
import type { RegisterOutput } from "./auth.validation";

const registerUserIntoDb = async (userData: RegisterOutput) => {
  const { name, email, password, role } = userData;
  const result = await pool.query(
    `INSERT INTO users (name, email, password, role)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [name, email, password, role]
  );
  delete result.rows[0].password;
  return result.rows[0];
}

const findUserById = async (id: number) => {
  const result = await pool.query(
    "SELECT * FROM users WHERE id = $1",
    [id]
  );

  return result.rows[0];
};

const findUserByEmail = async (email: string) => {
  const result = await pool.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );

  return result.rows[0];
};


export const authRepository = {
  registerUserIntoDb,
  findUserById,
  findUserByEmail
};
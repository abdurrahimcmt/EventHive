import path from "path"
import dotenv from 'dotenv';
dotenv.config({
  path: path.join(process.cwd(), ".env"),
})
const config = {
  port: process.env.PORT,
  database_url: process.env.DATABASE_URL as string,
  jwt_secret: process.env.JWT_SECRET as string,
  jwt_expires_in: process.env.JWT_EXPIRES_IN as string
}

export default config;
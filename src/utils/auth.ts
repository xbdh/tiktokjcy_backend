import { betterAuth } from "better-auth";
import { apiKey } from "better-auth/plugins"
import { createPool } from "mysql2/promise";

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET,
   database: createPool({
    host: process.env.DATABASE_HOST,
    port: Number(process.env.DATABASE_PORT),
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
  }),
  plugins: [
    apiKey() 
  ], // Add any plugins you need
  //...
});
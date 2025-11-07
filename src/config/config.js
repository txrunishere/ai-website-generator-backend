import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

export const config = {
  PORT: process.env.PORT,
  apiKey: process.env.GEMINI_API_KEY,
};

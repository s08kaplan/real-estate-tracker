import "dotenv/config";
import { z } from "zod";

const schema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().default(4000),
  MONGODB_URI: z.string().min(1),
  JWT_SECRET: z.string().min(32, "JWT_SECRET must be at least 32 characters"),
  CLIENT_URL: z.string().url(),
  GOOGLE_CLIENT_ID: z.string().optional(),
  COOKIE_DOMAIN: z.string().optional(),
  UPLOAD_DIR: z.string().default("uploads"),
});

export const env = schema.parse(process.env);
export const isProd = env.NODE_ENV === "production";

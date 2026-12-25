import dotenv from "dotenv";
import * as z from "zod";

dotenv.config({
  path: "../../.env",
  quiet: true
})

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production"]).default("development"),

  SERVER_PORT: z.coerce.number().default(3001),
  WEB_PORT: z.coerce.number().default(3000),
  HOSTNAME: z.string().default("0.0.0.0"),

  BOT_TOKEN: z.string().min(1, "BOT_TOKEN is required"),
  BOT_API_ROOT: z.url().default("https://api.telegram.org"),

  BOT_MODE: z.enum(["long_polling", "webhook"]).default("long_polling"),
  BASE_URL: z.url().optional(),
  API_URL: z.url().default("http://localhost:3001/")
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("❌ Invalid environment variables:");

  for (const issue of parsed.error.issues) {
    console.error(`- ${issue.path.join(".")}: ${issue.message}`);
  }

  throw new Error("Invalid environment configuration");
}

export const env = Object.freeze(parsed.data);

export type Env = typeof env;

export default env
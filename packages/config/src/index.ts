import dotenv from "dotenv";
import * as z from "zod";

dotenv.config({
  path: "../../.env",
  quiet: true
})

const baseEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "production"]).default("development"),

  APP_TARGET: z.enum(["server", "website"]).optional(),

  SERVER_PORT: z.coerce.number().default(3001),
  WEB_PORT: z.coerce.number().default(3000),
  HOSTNAME: z.string().default("0.0.0.0"),

  BASE_URL: z.url().optional(),
  API_URL: z.url().default("http://localhost:3001/")
});

const envSchemaServer = z.object({
  BOT_MODE: z.enum(["long_polling", "webhook"]).default("long_polling"),
  BOT_TOKEN: z.string().min(1, "BOT_TOKEN is required"),

  BOT_API_ROOT: z.url().default("https://api.telegram.org"),
});

const envSchema = z.discriminatedUnion("APP_TARGET", [
  baseEnvSchema.extend({
    APP_TARGET: z.literal("website"),
  }),

  baseEnvSchema.merge(envSchemaServer).extend({
    APP_TARGET: z.literal("server").default("server"),
  }),
]);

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

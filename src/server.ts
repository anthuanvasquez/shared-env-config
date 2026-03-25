import { z } from "zod";

const serverSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test", "staging"]).default("development"),
  EXPRESS_PORT: z.string().default("4000"),
  NEXT_PORT: z.string().default("3000"),
  DATABASE_URL: z.string(),
  BETTER_AUTH_SECRET: z.string().optional(),
  BETTER_AUTH_URL: z.string().optional(),
});

export function getServerEnv() {
  return serverSchema.parse(process.env);
}
